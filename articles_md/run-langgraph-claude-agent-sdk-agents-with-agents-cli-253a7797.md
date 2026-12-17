---
title: "Run LangGraph, Claude Agent SDK agents with Agents CLI"
source: "Google Cloud Developers & Practitioners Blog"
source_id: "google-cloud-architecture"
category: "company"
url: "https://cloud.google.com/blog/topics/developers-practitioners/run-langgraph-claude-agent-sdk-agents-with-agents-cli"
author: "Pier Paolo Ippolito"
published: "2026-12-16"
fetched_at: "2026-12-16T10:29:51+00:00"
tags: []
---

# Run LangGraph, Claude Agent SDK agents with Agents CLI

_Original: https://cloud.google.com/blog/topics/developers-practitioners/run-langgraph-claude-agent-sdk-agents-with-agents-cli_

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/hero_2436x1200.max-2500x2500.jpg)

Most engineering teams do not standardize every AI agent on one framework or language. One team builds with [Agent Development Kit (ADK)](https://google.github.io/adk-docs/), where Agents CLI now offers [built-in templates](https://google.github.io/agents-cli/guide/getting-started/#languages-and-status) across Python, Go, and experimental Java, Kotlin, and TypeScript support. Another brings an existing LangGraph workflow toward production, and a third builds with the Claude Agent SDK. Supporting them all usually pushes platform teams toward awkward workarounds:

- Maintaining separate evaluation and deployment pipelines for each framework
- Wrapping the CLI in custom shell scripts that coding agents forget to invoke
- Forking upstream tooling and absorbing merge overhead on every release

Since v1.15.0, [Agents CLI](https://google.github.io/agents-cli/) for the [Gemini platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform) solves this with a standalone extensions catalog that packages first-party framework templates and lifecycle hooks in [google/agents-cli-extensions](https://github.com/google/agents-cli-extensions) on GitHub and [google-agents-cli-extensions](https://pypi.org/project/google-agents-cli-extensions/) on PyPI. Now teams keep one core CLI and pin framework templates or custom guardrails in CI/CD without forking. In v1.17.0, we also rewrote the bundled coding-agent skills installed by `agents-cli setup` to be 54% shorter and framework-neutral.

In this walkthrough, we scaffold and evaluate the two experimental first-party templates (LangChain/LangGraph and the Claude Agent SDK), pin extensions from PyPI with version ranges and SHA-256 digests, and add a custom pre-deploy governance hook using `agents-cli-extension.yaml`. We also recorded a companion video covering the workflow from local scaffolding and evaluation to Cloud Run and Agent Runtime (Google Cloud's managed agent hosting runtime):

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/maxresdefault_0f7HKxK.max-1300x1300.jpg)

### One lifecycle across frameworks

Most of the work required to operate an agent in production has little to do with how its prompt loop is wired in Python. Once an agent implements the [Agent2Agent (A2A)](https://a2a-protocol.org) protocol, a standard HTTP and JSON-RPC contract for agent communication, the surrounding platform lifecycle looks the same across frameworks. Agents CLI can then generate Terraform with `infra`, grade traces against rubrics with `eval grade` and `eval compare`, run pre-flight build checks during `deploy`, and bind [Agent Identity](https://docs.cloud.google.com/iam/docs/agent-identity-overview) principals (managed per-agent IAM identities).

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/2_-_01_lifecycle_split.max-1300x1300.png)

Figure 1: The six overridden command paths (left) adapt framework-specific steps over A2A, while native Google Cloud lifecycle commands (right) remain shared.

As Figure 1 shows, only six command paths assume an ADK runtime. An extension is a directory with an `agents-cli-extension.yaml` manifest that replaces those commands (or registers new ones) while leaving the rest of the CLI intact. Because each template writes that manifest at the project root, both engineers and coding agents (such as [Google Antigravity](https://antigravity.google/)) run the same commands across every repository.

| **Command** | **LangChain (core/langchain)** | **Claude Agent SDK (core/claude)** |
|---|---|---|
| run | Invokes the compiled graph in-process | Runs the agent locally or queries a remote URL |
| playground | Starts langgraph dev on port 8080 | Refused with explanation (no local SDK UI) |
| eval generate | Writes traces in EvaluationDataset format | Writes traces in EvaluationDataset format |
| publish gemini | Registers over A2A (refused on Agent Runtime) | Registers over A2A (refused on Agent Runtime) |
| eval dataset | Refused with explanation (requires ADK) | Refused with explanation (requires ADK) |
| eval optimize | Refused with explanation (requires ADK) | Refused with explanation (requires ADK) |

To bypass a project override and run the built-in command instead (such as querying a deployed LangGraph service over A2A), prefix the call with `AGENTS_CLI_DISABLE_OVERRIDES=1`. The framework-neutral coding-agent skills stay lean by routing ADK projects to the ADK skill and extension projects to the skill inside each template's `.agents/skills/` folder.

### Scaffolding and evaluating LangGraph with Cloud SQL

Before running the commands below, install or upgrade Agents CLI v1.18.0 with [uv](https://docs.astral.sh/uv/) and authenticate with [Application Default Credentials](https://cloud.google.com/docs/authentication/application-default-credentials) via `agents-cli login` (or `gcloud auth application-default login`). The sample logs below substitute `my-cloud-project` for a real project ID:

```bash
uv tool install --upgrade google-agents-cli
```

Both first-party templates build on `empty_py` (the minimal, framework-neutral Python base template) with no ADK dependency, wire [OpenTelemetry](https://opentelemetry.io/) traces to Cloud Trace, and bundle coding-agent skills under `.agents/skills/`. Because the manifest schema (`agents-cli-extension/v1alpha1`) is experimental, we recommend pinning an explicit release tag in CI/CD pipelines.

The LangChain template deploys to Cloud Run and Google Kubernetes Engine (GKE), and supports LangChain agents, LangGraph graphs, and Deep Agents (LangChain's multi-step agent pattern). Passing `-d` sets the deployment target, `-y` accepts default prompts, and `--session-type cloud_sql` wires `AsyncPostgresSaver` and `AsyncPostgresStore` to Cloud SQL for PostgreSQL so conversation checkpoints and cross-thread store items survive restarts and replica scale-out:

```bash
agents-cli create deal-desk-agent \
  --agent google/agents-cli-extensions/core/langchain/template@v1.17.0 \
  -d cloud_run \
  --session-type cloud_sql \
  --region us-central1 -y
```

```
Agents CLI v1.18.0
Fetching remote template: google/agents-cli-extensions/core/langchain/template@v1.17.0
> Verifying GCP credentials...
> ✓ Connected to project: my-cloud-project

  Success! Your agent project is ready.
...
```

Next, we move into the scaffolded folder and sync the locked `uv.lock` environment:

```bash
cd deal-desk-agent && agents-cli install
```

When database credentials are unset locally, the FastAPI lifespan falls back automatically to `InMemorySaver` and `InMemoryStore`, so local runs work without provisioning PostgreSQL first. The default `app/agent.py` ships a Gemini 3.8 Flash ReAct agent with a placeholder weather tool. To match our deal-desk flow from the companion video, replace that starter tool and `create_agent` call in `app/agent.py` with a renewal policy checker:

```python
def check_deal_policy(discount_pct: int, payment_days: int) -> str:
    """Check whether a sales renewal discount and payment terms clear self-serve policy."""
    flags = []
    if discount_pct > 30:
        flags.append(f"{discount_pct}% discount exceeds the 30% self-serve cap")
    if payment_days > 60:
        flags.append(f"Net-{payment_days} exceeds the Net-60 standard limit")
    if flags:
        return "VP Finance approval required: " + "; ".join(flags) + "."
    return f"Self-serve approved ({discount_pct}% discount, Net-{payment_days})."




root_agent: CompiledStateGraph = create_agent(
    model=llm,
    tools=[check_deal_policy],
    system_prompt="You are a corporate Deal Desk assistant. Always check renewal terms with check_deal_policy.",
    name="deal_desk_agent",
)
```

Now test the renewal checker locally with a single prompt:

```bash
agents-cli run "Can we approve a 25% discount and Net-90 payment terms for Acme Corp?"
```

```
running 'run' via extension 'langchain' (project scope)
These terms cannot be approved through the standard self-serve policy.

**Policy Check Result:**
* **Discount:** 25%
* **Payment Terms:** Net-90

**Status:** **VP Finance approval required**
* **Reason:** Net-90 payment terms exceed the standard limit of Net-60.
```

Because `eval generate` emits traces in the standard `EvaluationDataset` JSON shape, the native `eval grade` command evaluates LangGraph runs without extra glue code. You can run both steps together with `agents-cli eval run` like in the video, or run them separately starting with trace generation:

```bash
agents-cli eval generate \
  --dataset tests/eval/datasets/basic-dataset.json \
  -o tests/eval/output/
```

```
running 'eval generate' via extension 'langchain' (project scope)
[langchain-generate] wrote tests/eval/output/eval_dataset_20261209_230345.json
```

Now we grade that generated trace file (substituting your own timestamped filename) with the native `eval grade` command. Passing `--fail-under` makes CI exit with code 1 if quality drops below our bar. Without a threshold, the CLI prints `RESULT: NOT GATED` and a warning instead of reporting `PASS`:

```bash
agents-cli eval grade \
  --traces tests/eval/output/eval_dataset_20261209_230345.json \
  --config tests/eval/eval_config.yaml \
  --fail-under custom_response_quality=4.0
```

```
...
RESULT: PASS (custom_response_quality 5.00 >= 4.00)
```

Commands that depend on ADK object introspection fail cleanly instead of throwing import tracebacks. For example, running `agents-cli eval dataset` exits with code 2 and explains that the user simulator requires ADK in the project virtual environment.

### Running Claude Agent SDK with sessions and memory

The Claude template brings the same lifecycle to Python agents built on the Claude Agent SDK. Models run through Claude on [Gemini platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform) (enabled via [Model Garden](https://cloud.google.com/model-garden)), and each conversation executes in an isolated working directory so concurrent sessions never share local files or inspect application source code. The service deploys over A2A to Agent Runtime or Cloud Run.

To migrate an existing Claude Agent SDK script without starting over, run `agents-cli scaffold enhance google/agents-cli-extensions/core/claude/template -d cloud_run` inside that repository. The command adds the server wrapper, Dockerfile, deployment configuration, and extension manifest while moving replaced files into `.agents-cli-original/`.

To scaffold a new project from our workspace root (`cd ..` if you are still inside `deal-desk-agent`), we can pass `--session-type agent_platform_sessions` (alongside `cloud_sql` and `in_memory`) together with `--memory-bank` on Agent Runtime:

```bash
cd ..
agents-cli create claude-assistant \
  --agent google/agents-cli-extensions/core/claude/template@v1.17.0 \
  -d agent_runtime \
  --session-type agent_platform_sessions \
  --memory-bank \
  --region us-central1 -y
```

The scaffold wires three managed capabilities into the template out of the box:

- With Agent Platform Sessions via `agent_platform_sessions`, conversation state persists across restarts and redeploys. Agent Runtime exposes session lifecycle methods (create, get, list, and delete) on `:query` alongside `:streamQuery` to drive the Google Cloud console playground and Sessions view.
- Adding `--memory-bank` attaches per-user long-term memory in Memory Bank, so the agent recalls saved memories at the start of each turn, records new facts after completion, and receives a `search_memory` tool.
- The template exports `gen_ai.invoke_workflow.duration` and defaults the OpenTelemetry `service.name` automatically when unset, so workflow latency, QPS, and P95 latency charts populate alongside Cloud Trace spans and optional `--bq-analytics` rows in BigQuery Agent Analytics. On Agent Runtime, the query endpoints also let an ingress [Agent Gateway](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview) screen prompts and responses through Model Armor.

After installing dependencies, we can verify the agent locally and get a resumable session ID (startup logs trimmed below):

```bash
cd claude-assistant && agents-cli install
agents-cli run "Our policy caps self-serve approvals at 30% discount and Net-60 terms. Reply in one short sentence: does a 25% discount with Net-90 terms need VP Finance approval?"
```

```
running 'run' via extension 'claude' (project scope)
...
Yes, because the Net-90 terms exceed the Net-60 self-serve cap, even though the 25% discount is within policy.

Session: 9a1fcf9dca044f3db05de55b089ee4c4
  Resume with: agents-cli run "<message>" --session-id 9a1fcf9dca044f3db05de55b089ee4c4
```

For day-to-day runs, `agents-cli run --help` surfaces both local options (`--session-id`, `-v`) and remote client flags (`--url`, `--mode`) for targeting a deployed service.

### Pinning extensions from PyPI and internal mirrors

Teams adding overrides to an existing project, or building inside restricted CI networks, can install extensions from a Python wheel instead of cloning GitHub. Every release is published on PyPI as `google-agents-cli-extensions`. When `UV_DEFAULT_INDEX`, `UV_INDEX_URL`, or `PIP_INDEX_URL` is set, Agents CLI pulls the wheel from that internal package mirror instead.

Inside any project directory containing an `agents-cli-manifest.yaml`, both `extension add` and `extension update --to` accept version ranges as well as exact pins, picking the newest compatible release at or below the installed CLI version. The `#core/langchain` fragment selects the extension subfolder inside the wheel (omitting `/template`, which the resolver appends automatically):

```bash
agents-cli extension add 'pypi@google-agents-cli-extensions>=1.16,<2#core/langchain'
```

```
Added extension 'langchain' (project scope) from pypi@google-agents-cli-extensions>=1.16,<2#core/langchain.
Extensions are experimental; the manifest format may still change.
Using 1.17.0, the newest release of google-agents-cli-extensions in >=1.16,<2 for agents-cli 1.18.0.
Using google_agents_cli_extensions-1.17.0-py3-none-any.whl from https://pypi.org/simple.
```

During installation, Agents CLI extracts files from the wheel without running any package code and writes the resolved version and SHA-256 digest into `agents-cli-extensions.yaml` (for an exact pin, replace the range with `==1.17.0`):

```
extensions:
- name: langchain
  source: pypi@google-agents-cli-extensions>=1.16,<2#core/langchain
  version: 1.17.0
  sha: ff54dc69fc76d1d12035580a371451f9f0421a4d1a38c5f61dc5d5bb93b1fc27
  scope: project
```

Because extension commands run local code when invoked, Agents CLI prompts for approval unless the source is verified. The `google-agents-cli-extensions` wheel installs without a prompt when fetched directly from PyPI, while custom mirror indexes prompt unless `--yes` is passed. First-party GitHub repositories auto-trust at a concrete release tag such as v1.17.0, whereas tracking a moving branch like `main` always prompts.

By default, extensions install at project scope (`agents-cli-extensions.yaml` plus a vendored copy stored locally under `extensions/`), though `--global` applies an override before a project exists. On a fresh checkout or in CI, `agents-cli install` restores that local copy strictly from the recorded SHA and never advances a pin automatically. Moving a branch or range pin takes `agents-cli extension update`, and moving an exact tag or version pin takes `agents-cli extension update --to`.

### Adding custom platform governance hooks

The same `agents-cli-extension.yaml` schema lets platform and security teams enforce organization-wide checks (such as Software Bill of Materials (SBOM) generation or dependency lock verification) without forking the CLI. An extension can override a built-in command, add a new subcommand, declare a supported CLI version range, and distribute coding-agent skills when installed via `extension add`.

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/3_-_02_custom_hook_flow.max-1200x1200.png)

Figure 2: A project-level override runs pre-deploy checks and delegates back to the built-in deploy command without recursing, while six inspection and repair commands stay protected.

To see how this works in practice, we add an `agents-cli-extension.yaml` inside a separate sample project (avoid overwriting the manifest inside `deal-desk-agent`). In this example, the hook blocks deployments unless `uv.lock` is present and registers a standalone `policy-check` command:

```
schema: agents-cli-extension/v1alpha1
name: platform-policy
description: Run pre-deploy lockfile checks before delegating to built-in deploy.
requires:
  agents_cli: ">=1.16,<2"
  on_incompatible: error
commands:
  override:
    deploy:
      run: ["bash", "scripts/policy_deploy.sh"]
      description: Verify uv.lock, then call built-in deploy.
  add:
    policy-check:
      run: ["bash", "scripts/policy_check.sh"]
      description: Run organization pre-deploy checks without deploying.
```

First, we create `scripts/policy_check.sh` to enforce the lockfile check:

```
#!/usr/bin/env bash
set -euo pipefail
echo "[platform-policy] checking uv.lock..."
if [[ ! -f "uv.lock" ]]; then
  echo "[platform-policy] FAIL: missing uv.lock (commit a locked dependency graph before deploy)" >&2
  exit 1
fi
echo "[platform-policy] PASS: lockfile present"
```

Next, we add `scripts/policy_deploy.sh`. Each `run` command array executes directly without a shell and appends caller flags verbatim. Inside the wrapper, Agents CLI automatically sets `AGENTS_CLI_DISABLE_OVERRIDES=1`, so calling `agents-cli deploy` delegates safely to the built-in command without recursing into the hook:

```
#!/usr/bin/env bash
set -euo pipefail
echo "[platform-policy] AGENTS_CLI_DISABLE_OVERRIDES=${AGENTS_CLI_DISABLE_OVERRIDES:-unset}"
bash "$(dirname "$0")/policy_check.sh"
echo "[platform-policy] checks passed; delegating to built-in agents-cli deploy ${*:-}"
exec agents-cli deploy "$@"
```

Once committed, `agents-cli --help` tags both `deploy` and `policy-check` with `[↑ platform-policy]` so engineers and coding agents know which extension owns them. Running `agents-cli deploy --dry-run` before committing `uv.lock` stops the rollout with exit code 1:

```bash
agents-cli deploy --dry-run
```

```
running 'deploy' via extension 'platform-policy' (project scope)
[platform-policy] AGENTS_CLI_DISABLE_OVERRIDES=1
[platform-policy] checking uv.lock...
[platform-policy] FAIL: missing uv.lock (commit a locked dependency graph before deploy)
```

Once `uv.lock` is present, running `agents-cli policy-check` prints `PASS: lockfile present` and exits 0. In production repositories, `policy_check.sh` can also generate an SBOM, enforce vulnerability thresholds, check model-risk approvals, or apply shared Terraform blueprints such as [GoogleCloudPlatform/genai-factory](https://github.com/GoogleCloudPlatform/genai-factory) before the rollout starts. Because `on_incompatible` is set to `error`, a future breaking CLI upgrade stops with a version mismatch message instead of silently falling back.

In addition, no extension can override `info`, `login`, `setup`, `update`, `install`, or `extension`. Those six inspection and repair commands always execute the built-in implementation so teams can inspect or remove an untrusted extension cleanly. Attempting to install an extension that claims `install` fails immediately (and a hand-edited project-root manifest claiming one logs a warning and falls back to the built-in):

```bash
agents-cli extension add local@./bad-ext --yes
```

```bash
agents-cli v1.18.0
  Error: Extension claims 'install', which cannot be overridden: these commands inspect, set up or repair agents-cli and its extensions, so they always run the built-in.
```

### Get started

Keeping one CLI lifecycle lets teams pick the agent framework they need while applying shared platform checks across every repository. To try it yourself, scaffold a pinned template directly:

```bash
agents-cli create my-agent \
  --agent google/agents-cli-extensions/core/langchain/template@v1.17.0 \
  -d cloud_run
```

Explore the source and release notes in [google/agents-cli](https://github.com/google/agents-cli) ([v1.18.0 release](https://github.com/google/agents-cli/releases/tag/v1.18.0)), [google/agents-cli-extensions](https://github.com/google/agents-cli-extensions) ([v1.17.0 release](https://github.com/google/agents-cli-extensions/releases/tag/v1.17.0)), and on PyPI under [google-agents-cli-extensions](https://pypi.org/project/google-agents-cli-extensions/). For reference details, read the guides on [first-party frameworks](https://google.github.io/agents-cli/guide/extensions/first-party/), [using extensions](https://google.github.io/agents-cli/guide/extensions/using/), and [authoring extensions](https://google.github.io/agents-cli/guide/extensions/authoring/) in the [Agents CLI documentation](https://google.github.io/agents-cli/). Hit a bug or want a new framework template? Open an issue on GitHub to help shape the next release.

Posted in
