---
title: "Running Postman skills in agent workflows: from click to terminal"
source: "Postman Blog"
source_id: "postman-blog"
category: "company"
url: "https://blog.postman.com/running-postman-skills-in-agent-workflows-from-click-to-terminal/"
author: "Anthony Viard"
published: "2026-12-15"
fetched_at: "2026-12-16T10:30:24+00:00"
tags: []
---

# Running Postman skills in agent workflows: from click to terminal

_Original: https://blog.postman.com/running-postman-skills-in-agent-workflows-from-click-to-terminal/_

![Anthony Viard](https://blog.postman.com/wp-content/uploads/2026/08/PHOTO-2026-08-14-21-24-33-150x150.jpg)

[Anthony Viard](https://blog.postman.com/author/anthony-viard/)

December 15, 2026

A developer and a coding agent don’t need the same things from a tool. A developer can use a graphical interface and read results visually, while an agent works in a terminal and only reads text output. If we want agents to do real API engineering work, we need to adapt our tools to how they operate instead of expecting them to use tools built for people. In practice, that means tools they can run without a human in the loop, parsable output, and a setup that behaves the same in every environment.

## What an agent needs from a tool

Before wiring anything up, it helps to define what a good tool for an agent looks like. The bar is higher than for a tool a human runs once in a while.

A good agent-facing tool should:

- Run end to end without a human in the loop.
- Return consistent, structured output (JSON, exit codes) that an agent can parse.
- Load context lazily. Agents have small context windows, so you don’t want to dump every possible instruction up front.
- Ground the agent in facts, through command output and files on disk the agent can read.
- Run the same way locally and in CI, so the agent’s behavior doesn’t drift between environments.

That last point matters more than it sounds. If a tool only works when a developer tweaks their shell, the agent succeeds on one machine and fails in a pipeline, and you spend your time debugging environment drift instead of API design.

## What “API engineering” covers

By API engineering, I mean the work around an API that lives next to the code implementing it, for example:

- Writing and maintaining the contract
- Building collections and tests
- Mocking endpoints
- Running checks in CI
- Managing team workspaces
- Generating docs and SDKs

Teams rarely follow that list in order, and that’s the problem. Someone skips the contract and jumps into implementation. Someone else hand-writes fixtures instead of generating a mock. An agent with the right tools and the right instructions can cover any of these steps the same way every time, which is hard to guarantee when several people work the same repo in different styles.

## Three layers: the Postman CLI, MCP, and the plugin

### Layer 1: the Postman CLI

[The Postman CLI](https://learning.postman.com/docs/postman-cli/postman-cli-overview/) already covers most of that chain. What makes it usable by an agent is that the same command answers two different readers.

Run `postman init --dry-run` in an empty repo that contains only an `openapi.yaml` file, and a developer gets a readable summary:

```bash
$ postman init --dry-run
postman init — created
Dry run: nothing was written.
The following files would be added:

  .postman/
  ├── resources.yaml
  └── skills.json
  AGENTS.md

17 skills installed - run `postman skills status` to see them.
workspace step: no terminal to ask on - pass --visibility to create non-interactively

Done in 704 ms
```

The second-to-last line shows that the Postman CLI noticed nobody was there to answer, so it didn’t ask. That’s fine for a developer scanning a terminal, but an agent would have to parse that prose, keep it in context, and hope it didn’t miss anything.

Add `--json` and the agent gets a payload instead (trimmed here to the fields that matter):

```bash
$ postman init --dry-run --json
```

```json
{
  "action": "created",
  "dryRun": true,
  "exitCode": 0,
  "postmanDir": "empty",
  "plan": {
    "creates": [".postman/resources.yaml", "postman", "postman/collections", "postman/skills", "..."],
    "registers": { "specs": ["openapi.yaml"], "collections": [], "environments": [] }
  },
  "bindings": {
    "spec": { "value": "openapi.yaml", "source": "inferred" },
    "collections": { "value": null, "source": "none" },
    "workspace": { "value": null, "source": "none" }
  },
  "warnings": [],
  "ambiguous": false
}
```

There’s no prose to interpret. The agent reads `exitCode`, checks `bindings` to see what the Postman CLI inferred and what’s still unset, and moves on. The `postman init --help` output says it directly: “Under –json, read `exitCode`, `refusal`, `usageError` and `cloud` from the payload rather than matching the messages on stderr.”

The exit code also tells the agent what to do next, not only whether something broke:

| Code | Meaning (from `postman init --help`) |
|---|---|
| `0` | set up, or adopted an existing setup |
| `1` | init could not run: bad usage, or an unexpected error |
| `2` | several specs could be authoritative – re-run with –spec , or –yes |
| `4` | refused: postman/ holds source files, or a binding names a missing file |
| `5` | local setup done, but the workspace –visibility asked for was not made |

A `2` tells the agent to re-run with `--spec <path>`, an instruction it can follow without guessing. See the [init command docs](https://learning.postman.com/docs/postman-cli/postman-cli-init) for the full reference.

### Layer 2: the Postman MCP Server

The Postman CLI is the default path. The [Postman MCP Server](https://learning.postman.com/docs/developer/postman-api/postman-mcp-server/overview/), built on the Model Context Protocol (MCP), covers the gaps. The rule is simple, and the [plugin docs](https://learning.postman.com/docs/reference/developer-resources/postman-plugin) state it: the plugin “sends your agent’s requests to the Postman CLI whenever the Postman CLI can complete them, and falls back to the Postman MCP Server only for tasks the Postman CLI doesn’t support.” The plugin’s README adds the other case: the hosted MCP server is also the fallback “for when the CLI cannot run” in the current environment.

One preferred path keeps behavior predictable. The fallback keeps the agent from getting stuck.

### Layer 3: the Postman plugin

The Postman CLI and the Postman MCP Server give the agent capabilities. The [Postman plugin](https://github.com/postmanlabs/postman-plugin) tells it when and how to use them. It bundles three things:

- A set of skills, one SKILL.md per task (workspaces, mocking, testing, monitoring, discovery, documentation, CI integration, and more), that tell the agent which command to run, with which flags, and what to check afterward.
- A session-start hook that makes the agent load the entry-point skill before it does any API work.
- One manifest per agent, all pointing at the same skills/ folder, so Claude Code, Codex, Cursor, and the others read the exact same files.

One command installs it into every compatible agent it detects on your machine:

```bash
npx @postman/postman-plugin
```

Run it again to update. `npx @postman/postman-plugin status` shows what’s installed, `remove` uninstalls it, and `--agent <id>` limits any of these to one agent ([install docs](https://learning.postman.com/docs/postman-plugin/install/detected-agents/)). If you’d rather use Claude Code’s own plugin marketplace:

```bash
claude plugin marketplace add anthropics/claude-plugins-official
claude plugin install postman@claude-plugins-official
```

The other agents have their own native install commands, listed in [Install for a specific agent](https://learning.postman.com/docs/postman-plugin/install/per-agent/).

## How skills route the agent

The plugin is built around one entry-point skill, `api-engineer`. `hooks/hooks.json` declares it as a `SessionStart` hook that fires on `startup`, `clear`, and `compact`. Whatever it prints lands in the agent’s context. Here’s the core of `hooks/session-start-context.md`, the file it prints:

```
Before responding to any non-trivial API engineering task — designing, implementing,
mocking, testing, monitoring, documenting, or deploying an API or Postman Flow — load
the `postman:api-engineer` skill and follow it. It is the default entry point and
routes to the specific postman skills from there.
```

From there, `api-engineer` routes to the task-specific skill. A typical prompt flows like this:

1. The session starts. The hook tells the agent to use api-engineer first.
2. You type: “Mock this API.”
3. The agent loads api-engineer, which routes it to api-mocking.
4. api-mocking tells it to start from the contract: postman mock generate openapi.yaml.
5. The agent runs the command, the mock lands on disk, and it reports back with next steps.

This is progressive disclosure in practice. Anthropic’s [Skills explained](https://claude.com/blog/skills-explained) post describes the mechanism: the agent scans skill names and descriptions first, and only loads a full skill when the task calls for it. The agent never needs every Postman CLI flag in context. It loads `api-mocking` when it mocks, and nothing else.

None of this routing hides inside the model, either. It’s a hook writing plain text into context, then Markdown files the agent reads like any other document. You could print the whole decision path on paper.

The same file also closes with a line I like: “User instructions (project instruction files such as AGENTS.md or CLAUDE.md, and direct requests) take precedence over this mandate.” Your repo’s rules still win.

## Start from the contract

`patients-service` is the system of record for patient demographics in [healthcare-org-app](https://github.com/healthcare-org-app), a simulated healthcare platform. It has roughly 100 small services (for example, billing, claims, lab results, and prescriptions) that call each other the way real microservices do. The Postman DevRel team ingested that platform into its [Context Graph](https://learning.postman.com/docs/use/context-graph/get-started), Postman’s map of a team’s APIs and the dependencies between them: 15 workspaces, around 125 APIs, and 1,700+ endpoints.

The repository starts almost empty. There’s a `git init` and one file, `openapi.yaml`, the contract for `patients-service`. Its `Patient` schema includes a `blood_type` field:

```yaml
Patient:
  type: object
  required: [id, mrn, status, created_at, updated_at, first_name, last_name, dob]
  properties:
    id: { type: integer, example: 1001 }
    mrn: { type: string, example: MRN-001 }
    status: { type: string, enum: [active, inactive] }
    first_name: { type: string, example: Ava }
    last_name: { type: string, example: Reyes }
    dob: { type: string, format: date, example: '1988-03-14' }
    blood_type: { type: string, example: O+ }
```

With the Postman plugin installed, I ask the agent for a local setup:

> Create a local workspace, a collection, and a mock based on the OpenAPI spec file.

The prompt doesn’t mention Postman. The agent works that out from the plugin, and loads skills in this order:

1. postman:api-engineer, the entry point.
2. postman:bootstrap, because the repository has no Postman setup yet. For a new project, the skill’s answer was postman init --json. I recorded this demo on an earlier plugin version. Since plugin 0.6.0, the postman:workspaces skill covers this setup step in place of postman:bootstrap.
3. postman:api-mocking, which generates the collection and the mock from the spec.

It ends with this summary (trimmed):

> **Workspace:** `postman init` created `.postman/resources.yaml` and the `postman/` folders, and recorded `openapi.yaml` as the spec. No cloud workspace was made, because the repo has no git `origin` remote. `workspace.id` is empty.
>
> **Collection:** “Patients Service” is in `postman/collections/Patients Service/`. It has one request, “Fetch a single patient by id”, with 200 and 404 examples.
>
> **Mock:** “Patients Service Mock” is in `postman/mocks/patients-service-mock/`, with a `config.yaml` and `default.js`. You start it with `postman mock run postman/mocks/patients-service-mock/config.yaml`; I generated it on port 4010 instead of the default 4500.
>
> Pushing the workspace to Postman cloud needs a login and your go-ahead. Tell me if you want that, or a deployed mock with a public URL.

The empty `workspace.id` in `.postman/resources.yaml` is correct. I asked for a local setup, so nothing reached Postman:

```yaml
localResources:
  specs:
    - ../openapi.yaml
workspace:
  id: ''
```

The last line of the summary comes from a rule in the `api-engineer` skill: “Don’t push to the cloud workspace (`postman workspace push`) without user consent. The recommended way to push to the cloud is a CI step on PR merge.” When you’re ready to share, you bind a workspace (`postman init --visibility team` creates and binds one), preview with `postman workspace diff`, and run `postman workspace push`.

Two files from this step matter for what comes next. `postman init` wrote the skills into `postman/skills/`, and it added an `AGENTS.md` at the repository root that says: “read `postman/skills/api-engineer/SKILL.md` and follow it.” Commit both, along with the collection and the mock. From now on, anyone who clones the repository, a CI runner included, gets the same skills without installing the plugin.

## Add a reviewer agent to the repository

The contract, the collection, and the mock now live next to the code. The next risk is someone changing the contract in a way that breaks a consumer. A local test can’t catch that: `patients-service` never reads `blood_type` back, so its own collection stays green whether the field exists or not. The answer lives outside the repository, in who else calls this endpoint.

So the repository gets a reviewer: an agent that runs in GitHub Actions on every pull request touching `openapi.yaml`. It takes two files and two secrets.

### The agent’s instructions

`agents/api-change-reviewer.md` is the prompt the agent receives. It never names a Postman command. It opens with “Nobody prompts you: there is no chat window on the other end. Decide, act, report.” and then hands the how to the skills: “Start with `AGENTS.md` at the repository root. It points to the Postman skills committed in this repo, under `postman/skills/`, and those skills know which commands to run and how. This prompt only covers what to decide.”

What it decides, in order:

1. Read the diff and judge it. A field added isn’t a field removed, and a type narrowed isn’t a rename.
2. If nothing risky changed, say so in one line and stop.
3. If something risky changed, find out who depends on it. Read the answer as evidence, not a boolean.
4. Confirm the contract still holds: regenerate the mock from the pull request’s contract and run the committed collection against it.
5. Post one comment, every time, in the same format, and leave the merge call to a human.

### The workflow

`.github/workflows/api-change-review.yml` installs the Postman CLI and Claude Code, signs in, checks the committed skills, and runs the agent (trimmed for this post):

```yaml
name: API change review

on:
  pull_request:
    paths: ["openapi.yaml"]

permissions:
  contents: read
  pull-requests: write

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Install the Postman CLI and Claude Code
        run: |
          npm install -g postman-cli@latest
          npm install -g @anthropic-ai/claude-code

      - name: Log in to Postman
        run: postman login --with-api-key "${{ secrets.POSTMAN_API_KEY }}"

      - name: Check whether the repo's skills are current
        continue-on-error: true
        run: postman skills status

      - name: Run the agent with the repo's Postman skills
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: |
          PROMPT="$(cat agents/api-change-reviewer.md)"
          claude -p "$PROMPT" --dangerously-skip-permissions --allowedTools "Bash"
```

The full version also passes the pull request number and base branch into the prompt, and pipes the agent’s output through `jq` so the job log shows each command it runs. `claude -p` runs Claude Code [non-interactively](https://code.claude.com/docs/en/headless).

`postman skills status` runs with `continue-on-error: true` on purpose. Skills committed by `postman init` don’t update themselves, so this step flags drift in the job log without blocking the review. `postman skills update` fixes it.

### The secrets

Add `POSTMAN_API_KEY` and `ANTHROPIC_API_KEY` as [encrypted GitHub Actions secrets](https://docs.github.com/en/actions/security-guides/using-secrets-in-github-actions). The Postman key decides what the Context Graph can see: it has to belong to the team that ingested `healthcare-org-app`, or the “who depends on this” question comes back empty.

Notice what the workflow doesn’t do: there’s no `npx @postman/postman-plugin` step. The agent finds the skills through the files the first step committed: the reviewer prompt points it to `AGENTS.md`, which points to the committed skills, so the same `api-engineer` entry point kicks in. That gives two ways to deliver the same skills:

|  | Postman plugin | `postman init` |
|---|---|---|
| Who gets the skills | Each developer, in their agent | Everyone who clones the repository, CI included |
| How they stay current | Re-run `npx @postman/postman-plugin`, or `claude plugin update postman` | `postman skills status`, then `postman skills update` |

## Change the contract

With the reviewer in place, I go back to my local agent and change the contract:

> Remove the `blood_type` field in my OpenAPI file in the patient schema on a new commit and push it on a new branch.

The agent edits `openapi.yaml`, commits, pushes the branch, and opens a pull request. That’s the last thing anyone does by hand. The pull request touches `openapi.yaml`, so the workflow starts.

Inside the job, the agent follows its instructions. It diffs `openapi.yaml` against the base branch and sees a removed field. That’s risky, so it asks the Context Graph who calls the endpoint, with [`postman context-graph ask "..." --wait`](https://learning.postman.com/docs/postman-cli/postman-cli-context-graph). The `--wait` flag blocks until the answer arrives, which is what an unattended job needs. Then it regenerates the mock from the pull request’s contract, runs the committed collection against it, and posts its review.

## Read the review

Here’s the comment the agent posted on [pull request #19](https://github.com/Postman-Devrel/postman-plugin-pr-review-demo/pull/19):

![The API change review comment posted by the agent on pull request #19](https://blog.postman.com/wp-content/uploads/2026/10/pr-19-api-change-review-comment.png)

The comment follows the fixed format from its instructions. The agent’s closing report in the job log explains how it got there (trimmed):

> **The change is risky.** This PR deletes the `blood_type` field from the `GET /api/patients/{id}` 200 response, a field *removal*, which is backward-incompatible for any consumer reading it.
>
> **Consumers:** The Context Graph reports **32 services** calling this endpoint, with no team-ownership data. I read that as evidence, not a verdict. The graph tracks endpoint-level calls, not field reads, so I split the 32 by plausibility: clinical services (ehr, lab-results/orders, pathology, specimen-tracking, vitals, immunizations, prescriptions, encounters, care-plan) are the plausible readers of a blood-type field; billing/identity callers (invoicing, claims-submission, eligibility, erp-bridge, etc.) plausibly hit the endpoint for demographics and likely don’t touch it. None is *confirmed* to read the field.
>
> **Contract check:** I regenerated the mock from this PR’s `openapi.yaml` (handler correctly drops `blood_type`) and ran the checked-in collection against it: 2/2 requests passed, both the documented 200 and 404 cases. The spec stays self-consistent; it doesn’t break its own promises. So the risk is entirely external, which is what the comment foregrounds.
>
> One side observation worth flagging: the *committed* `postman/mocks/patients-service/default.js` still serves `blood_type`, so it’s already stale relative to this PR’s spec.

Two things stand out. First, the agent is honest about where its evidence stops: it knows who calls the endpoint, it doesn’t know who reads that field, and it says so instead of rounding it off. Second, it noticed something nobody asked about, a committed mock that drifted from the contract. And it stops there: the merge call stays with a person.

## Why this agent workflow holds up

Go back to the five requirements from the start of this post. The agent runs without a human in the loop, in a terminal or in a GitHub Actions job, and reads JSON payloads and exit codes instead of prose. Because it loads one skill at a time, the context window stays small and the agent improvises less. Its answers rest on help output, files on disk, and the Context Graph, and it says so when the data runs out. The CI job runs the same Postman CLI and the same `SKILL.md` files as the interactive session that set up the repository, so the only difference is where the agent sits.

## Try it yourself

Install the plugin:

```bash
npx @postman/postman-plugin
```

Then drop an `openapi.yaml` into an empty repo and ask your agent: *“Create a local workspace, a collection, and a mock based on the OpenAPI spec file.”* Watch which skill it loads first.

For the CI side, fork [postman-plugin-pr-review-demo](https://github.com/Postman-Devrel/postman-plugin-pr-review-demo), the repository from this post, add `POSTMAN_API_KEY` and `ANTHROPIC_API_KEY` as secrets, remove a field from `openapi.yaml`, and open a pull request. One caveat: your own Context Graph doesn’t contain `healthcare-org-app`, so the “who depends on it” answer will come back empty or different. The rest of the review (diff, regenerated mock, collection run, comment) works the same.

## Resources

- Postman plugin on GitHub
- Use the Postman plugin for coding agents
- Install the Postman plugin
- The Postman CLI overview
- The init command
- The Postman CLI mock commands
- The Postman CLI Context Graph commands
- About Postman Context Graph
- Postman MCP Server
- The repository from this post: postman-plugin-pr-review-demo
- Claude Code: non-interactive mode, memory
- Effective context engineering for AI agents
