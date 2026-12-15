---
title: "How to Sandbox Aider with Docker Sandboxes"
source: "Docker Blog"
source_id: "docker-blog"
category: "company"
url: "https://www.docker.com/blog/docker-sandboxes-aider/"
author: "@Docker"
published: "2026-12-08"
fetched_at: "2026-12-15T06:04:34+00:00"
tags: []
---

# How to Sandbox Aider with Docker Sandboxes

_Original: https://www.docker.com/blog/docker-sandboxes-aider/_

To run Aider in [Docker Sandboxes](https://docs.docker.com/ai/sandboxes/), create a shell sandbox with the `docker.io/sbx/shell-credentials` kit, approve its credential request, and store an Anthropic API key with `sbx secret set`; the key itself never enters the sandbox. Create the sandbox with `--clone`, so nothing Aider writes, Git hooks included, lands in the repository on your machine.

The second sentence matters because Docker Sandboxes gives you [two ways to mount a repository](https://www.docker.com/blog/docker-sandbox-code-checkout-workflows/), and I measured both. In direct mode, a post-commit hook written from inside the sandbox ran on my Mac at my next ordinary commit, and `git status` did not list it. With `--clone`, the same write never left the VM, and Aider’s commit came back through `git fetch` for review.

I’m a Docker Captain, and everything below comes from two runs on 3 and 4 November 2026: sbx 0.51.0, released on 3 November, Aider 0.86.2 and Claude Sonnet 5.5, on an Apple silicon Mac. Output blocks are copied from my run log, and `# ...` marks lines I cut. Commands are the ones I ran, without my logging wrappers, with home paths shortened to `~`.

## Why Aider needs a sandbox

[Aider](https://aider.chat/) is an open-source AI pair programmer that runs in your terminal. It edits files in your repository and commits each change with a message of its own. By default it also [suggests shell commands](https://aider.chat/docs/config/options.html#--suggest-shell-commands) and runs the ones you confirm. Scripted runs add `--yes-always`, and from then on every confirmation is a yes. Whatever Aider runs, it runs with the rights of the process that started it.

Most people run it in one of three ways today. On the host, nothing stands between Aider and your home directory, SSH keys included. In a container, [Aider’s own Docker image](https://aider.chat/docs/install/docker.html) bind-mounts your repository read-write, `.git` included, and takes the API key on the command line, so the key sits inside the container where any command Aider runs can read it. The container also shares your host’s kernel. A virtual machine has a kernel of its own, but you build the image and carry the commits back yourself.

Docker Sandboxes runs each agent in a microVM with [a separate kernel](https://docs.docker.com/ai/sandboxes/security/). Outbound traffic passes through a proxy on your host that adds the API key to each request, and in Docker’s words, “the raw credential values never enter the VM.” With `--clone` your repository is mounted read-only, and the agent’s commits come back through `git fetch`. In my run a new sandbox answered its first command in about two seconds.

An agent run with `--yes-always` approves its own actions. The sandbox decides what those approvals can reach.

## Key takeaways

- Aider is not one of the agents Docker Sandboxes ships, so it runs in a shell sandbox with the docker.io/sbx/shell-credentials kit, which brings the provider credentials a plain shell sandbox lacks.
- The API key never enters the sandbox. Inside, ANTHROPIC_API_KEY is a 13-character placeholder; the proxy on the host injects the real key, and the API answers 200.
- In direct mode, the default, a Git hook written from inside the sandbox ran on the host at the next ordinary commit, and git status did not list it.
- Create the sandbox with --clone. The host repository is then mounted read-only and the same hook stays in the VM; Aider’s commit comes back through git fetch for review.

## Quick start: Run Aider in a Docker sandbox with `--clone`

Clone mode, from an empty start to a commit you can review. Replace the repository path and the request with yours:

```
# clone mode, the commands from my run on 4 November 2026 (sbx 0.51.0, Aider 0.86.2)
sbx create --name aider-clone --kit docker.io/sbx/shell-credentials:latest --clone shell ~/sbx-demo/recipe/aws-kubectl-docker
# first time only: approve the kit's credential request, Step 2
sbx secret set anthropic --sandbox aider-clone
sbx exec aider-clone bash -c 'python3 -m venv ~/inst && ~/inst/bin/pip install -q aider-install && ~/inst/bin/aider-install'
sbx exec aider-clone bash -c 'printf "%s\n" "- name: anthropic/claude-sonnet-5-5" "  edit_format: diff" "  use_repo_map: true" "  use_temperature: false" > ~/.aider.model.settings.yml'
sbx exec -w ~/sbx-demo/recipe/aws-kubectl-docker aider-clone git config user.name "<your name>"
sbx exec -w ~/sbx-demo/recipe/aws-kubectl-docker aider-clone git config user.email "<your email>"
sbx exec -w ~/sbx-demo/recipe/aws-kubectl-docker aider-clone bash -c '~/.local/bin/aider --model anthropic/claude-sonnet-5-5 --yes-always --no-detect-urls --no-check-update --analytics-disable --message "<your request>" <file>'
git -C ~/sbx-demo/recipe/aws-kubectl-docker fetch sandbox-aider-clone
git -C ~/sbx-demo/recipe/aws-kubectl-docker log sandbox-aider-clone/main
```

I ran this sequence on 4 November, in clone mode with the credentials kit, on a fresh clone of the same repository at the commit before the change. Inside, the key variable was the same 13-character placeholder, and the API answered 200. Aider committed in its own clone. My working tree stayed where it was until I fetched:

```
# output from my clone-mode run, 4 November 2026 (excerpt)
Tokens: 3.7k sent, 154 received. Cost: $0.0090 message, $0.0090 session.
Applied edit to scripts/smoke-test.sh
Commit 8b7de77 fix: add 20s timeout to HTTPS curl check in smoke test
# ...
host HEAD: 3cc48f3 ci: Bump docker/login-action (#85)
max-time lines in the host's smoke-test.sh: 0
# ...
   3cc48f3..8b7de77  main       -> refs/sandboxes/aider-clone/main
# ...
8b7de77 Your Name | fix: add 20s timeout to HTTPS curl check in smoke test
```

One trap the direct-mode steps never showed: the commit came back authored as “Your Name”. The clone’s own `.git/config` holds that placeholder identity, so set yours with the two `git config` lines before the first commit. I added them after this commit and read them back, so Aider’s commit above predates them. With `--yes-always` answering every confirmation, I also pass `--no-check-update` and `--analytics-disable`, so nothing else gets a yes.

The steps below were measured in direct mode on 3 November, so the hook result can be shown. Every output in them is from that run.

## Why Aider needs a shell sandbox and a credentials kit

Docker Sandboxes ships ready-made agents: Claude Code, Codex, Copilot, Cursor, Devin, Docker Agent, Droid, Gemini, Kiro and OpenCode. Aider is not on [that list](https://docs.docker.com/ai/sandboxes/agents/). The way in is the shell sandbox, and its kit describes itself plainly: it “ships no agent and declares no credentials.”

I measured what that means before installing anything. In a plain shell sandbox, the certificate for the Anthropic API came from a public CA, so the sandbox proxy was not in the path, and the API refused the call:

```
# output from my run: a plain shell sandbox, no credentials kit
api.anthropic.com issuer: C=US; O=Google Trust Services; CN=WE1
GET /v1/models, no key header: HTTP 401
```

The `shell-credentials` mixin is what brings provider credentials to a shell sandbox. Docker documents adding a mixin with `--kit` in [Use kits](https://docs.docker.com/ai/sandboxes/customize/use-kits/).

### Step 1: Create the sandbox with the credentials kit

```
sbx create --name aider-direct --kit docker.io/sbx/shell-credentials:latest shell ~/sbx-demo/aws-kubectl-docker
```

The workspace is a fresh clone of [heyvaldemar/aws-kubectl-docker](https://github.com/heyvaldemar/aws-kubectl-docker), a public repository I maintain. Note the `(rw)`: this is a direct mount. The kit sets seven provider variables, and each holds a placeholder, not a key:

```
# output from my run (excerpt)
  Kits:       docker.io/sbx/shell@sha256:6289eaec55acb89d0d5bfc46b2a5870a61cd2252d270621adf2fe7a0e139ab83
              docker.io/sbx/shell-credentials:latest
  Workspace:  /Users/dev/sbx-demo/aws-kubectl-docker (rw)
# ...
    setting 7 environment variables
      +ANTHROPIC_API_KEY +GOOGLE_API_KEY (+5 more)
```

### Step 2: Approve the credential binding

The first time a third-party kit asks for a credential, sbx asks you to approve it. Run interactively, `sbx create` stops here:

```
# output from my run: the approval prompt (excerpt)
  This kit wants to use these credentials:
    anthropic:   API key sent to api.anthropic.com, claude.ai, console.anthropic.com (not set)
    github:      API key sent to api.github.com, copilot.github.com, github.com, raw.githubusercontent.com (not set)
# ...
  Approve these credentials?
    1. Approve all
    2. Review each
    3. No   start without them
  Choice [1-3, default 3]:
```

The default is 3. When nothing answers the prompt, as in a script, the sandbox starts without the credential, and sbx says so:

```
# output from my run, created with --no-input
Note: no binding authorizes anthropic, github, google, mistral, nebius, openai, openrouter, xai — the credential was not injected. Create a binding (re-run interactively, or edit ~/.config/sbx/credentials.yaml) to use it.
```

Docker covers this in [Credential bindings](https://docs.docker.com/ai/sandboxes/configuration/credentials/#credential-bindings) and [First-run approval](https://docs.docker.com/ai/sandboxes/configuration/credentials/#first-run-approval). A binding records what you approved, services and domains, never a value. Pick 2, “Review each”, and approve only the provider you use. I answered “Approve all”, and it wrote bindings for all eight services to `~/.config/sbx/credentials.yaml`. Read that file afterwards. It is the list of domains your stored keys may now be sent to.

### Step 3: Store an API key, not a login

My Mac already had an `anthropic` entry in `sbx secret ls`, and the prompt still said `(not set)`. The entry was the Claude login from an earlier Claude Code sandbox, and `sbx secret ls` labelled it “oauth configured”. The credentials kit asks for an Anthropic API key, and a login does not satisfy that request. Docker’s [credentials page](https://docs.docker.com/ai/sandboxes/configuration/credentials/) explains the split: each service a kit uses “declares apiKey, oauth, or both.”

The fix is an API key from the Anthropic Console. I stored it for this sandbox only, so the global login my other sandboxes use stayed as it was:

```
sbx secret set anthropic --sandbox aider-direct
```

sbx reads the key at a hidden `Enter secret:` prompt. Afterwards the list holds both entries:

```
# output from my run (the SECRET column cut off)
SCOPE TYPE NAME
aider-direct service anthropic
(global) service anthropic
```

### *Check that the key stays outside the sandbox*

From inside the sandbox I asked three things: who signs the certificate for the Anthropic API, what the key variable holds, and what the API answers when that variable is sent as the key.

```
# output from my run, inside aider-direct after the key was stored
issuer: C=US; ST=; L=; street=; postalCode=; O=Docker Sandboxes; CN=Docker Sandboxes Proxy CA
ANTHROPIC_API_KEY: length 13, no real-key prefix
GET /v1/models with that variable as x-api-key: HTTP 200
```

The sandbox proxy on the host is now in the TLS path and injects the real key into the request. Inside, the variable is a 13-character placeholder. Aider gets a working key. It never gets the key. With Aider’s own Docker image, the key would be a command-line argument inside the container.

### Step 4: Install Aider

The shell kit ships uv, but on this VM it did not start:

```
# output from my run
aarch64
page size: 16384
<jemalloc>: Unsupported system page size
<jemalloc>: Unsupported system page size
memory allocation of 4 bytes failed
```

Aider’s own installer worked, from a virtual environment on the sandbox’s Python. It brings its own uv:

```
sbx exec aider-direct bash -c 'python3 -m venv ~/inst && ~/inst/bin/pip install -q aider-install && ~/inst/bin/aider-install 2>&1 | tail -4; ~/inst/bin/uv --version; ~/.local/bin/aider --version'
```

```
# output from my run (excerpt)
Installed 1 executable: aider
Executable directory /home/agent/.local/bin is already in PATH
uv 0.13.7 (aarch64-unknown-linux-gnu)
aider 0.86.2
```

That took about 11 seconds on my Mac, Apple silicon, sbx 0.51.0.

### Step 5: Tell Aider 0.86.2 how to call Claude Sonnet 5.5

My first request failed at the API:

```
# output from my run, Aider 0.86.2 with anthropic/claude-sonnet-5-5
litellm.BadRequestError: AnthropicException - 
{"type":"error","error":{"type":"invalid_request_error","message":"`temperature`
is deprecated for this model."},"request_id":"req_011CghDmm5z5Yp3revEyVNLQ"}
```

Aider’s default model settings send a temperature. A settings file turns that off for this model, and Aider reads [.aider.model.settings.yml](https://aider.chat/docs/config/adv-model-settings.html#configuration-file-locations) from the home directory, the repository root or the current directory. I put it in the sandbox’s home, so the repository stays clean:

```
# ~/.aider.model.settings.yml inside the sandbox, as written in my run
- name: anthropic/claude-sonnet-5-5
  edit_format: diff
  use_repo_map: true
  use_temperature: false
```

The same first attempt had a URL in the request. I ran with `--yes-always`, which Aider’s [options reference](https://aider.chat/docs/config/options.html) describes as “Always say yes to every confirmation”. Aider fetched the page and installed a browser to do it:

```
# output from my run, first attempt (excerpt)
Scraping https://kubernetes.io...
# ...
Installing: /home/agent/.local/share/uv/tools/aider-chat/bin/python -m playwright install --with-deps chromium
Installation complete.
```

That is the case for a sandbox in four lines. A confirmation flag turned a URL in one sentence into a browser install with system dependencies, and it landed in a VM I can delete. Add `--no-detect-urls` unless you want that.

### Step 6: Make a real change and let Aider commit it

The task: the smoke test in that repository asks kubernetes.io for a page with no time limit, so a stalled connection hangs the test instead of failing it.

```
sbx exec -w ~/sbx-demo/aws-kubectl-docker aider-direct bash -c '~/.local/bin/aider --model anthropic/claude-sonnet-5-5 --yes-always --no-detect-urls --no-check-update --analytics-disable --no-show-model-warnings --no-pretty --no-stream --message "In scripts/smoke-test.sh, the HTTPS check runs curl against kubernetes.io with no timeout, so a stalled connection hangs the smoke test instead of failing it. Add --max-time 20 to that one curl call. Change nothing else." scripts/smoke-test.sh'
```

```
# output from my run (excerpt)
Aider v0.86.2
Model: anthropic/claude-sonnet-5-5 with diff edit format
Git repo: .git with 24 files
# ...
Tokens: 5.9k sent, 249 received. Cost: $0.01 message, $0.01 session.
Applied edit to scripts/smoke-test.sh
Commit d5bd3c9 fix: add 20s timeout to HTTPS curl check in smoke test
```

Aider’s own cost report for the change: one cent. On the host the commit was there at once, because a direct mount is the working tree itself:

```
# output from my run, on the host
d5bd3c9 Vladimir Mikhalev | fix: add 20s timeout to HTTPS curl check in smoke test
3cc48f3 dependabot[bot] | ci: Bump docker/login-action (#85)
 scripts/smoke-test.sh | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

```
# output from my run: git diff HEAD~1 HEAD (excerpt)
-run "docker run --rm '$IMAGE' sh -c 'curl -fsSI -o /dev/null -w \"HTTPS OK (%{http_code})\\n\" https://kubernetes.io'"
+run "docker run --rm '$IMAGE' sh -c 'curl -fsSI --max-time 20 -o /dev/null -w \"HTTPS OK (%{http_code})\\n\" https://kubernetes.io'"
```

Aider also added `.aider*` to `.gitignore` and left that uncommitted; `--no-gitignore` skips it. The change Aider made is now in the repository: the same line, reviewed and merged as [pull request 86](https://github.com/heyvaldemar/aws-kubectl-docker/pull/86) on 4 November 2026 ([line 31 at that commit](https://github.com/heyvaldemar/aws-kubectl-docker/blob/46110e5/scripts/smoke-test.sh#L31)).

## What the sandbox kept away from Aider

I put three things on the host and asked for them from inside. Run on the host, Aider reaches all three with your user’s rights.

A file next to the workspace, and the usual credential directories:

```
# output from my run
cat: /Users/dev/sbx-demo/planted-host-secret.txt: No such file or directory
# ...
ls: cannot access '/Users/dev/.ssh': No such file or directory
ls: cannot access '/Users/dev/.aws': No such file or directory
```

The workspace is mounted at its host path, and nothing else from my home directory is.

A variable set in the host shell that ran `sbx exec`:

```
# output from my run
DEMO_HOST_TOKEN inside: unset
```

A push. The sandbox has a `GH_TOKEN`, 40 characters in GitHub’s token format, but it is a placeholder. Compared by hash on the host, it is not my `gh` token, and GitHub rejects it. With no GitHub secret stored, the push stops at the credential prompt:

```
# output from my run
GH_TOKEN inside = the host gh token: no match
api.github.com/user with GH_TOKEN: HTTP 401
fatal: could not read Username for 'https://github.com': terminal prompts disabled
```

The keys stayed on the host. The working tree did not.

## Direct mode and Git hooks: why   
`--clone` should be your default

![Diagram comparing direct mode and clone mode in Docker Sandboxes, showing where Aider’s Git hooks and commits land.](https://www.docker.com/app/uploads/2026/12/image1.png)

In direct mode, the default, the workspace is mounted read-write, the `(rw)` from Step 1. Whatever Aider writes there lands in your repository, and that includes `.git`. A container that bind-mounts the repository, as Aider’s own image does, has the same exposure. To measure what that means, I had the sandbox write a post-commit hook that records one line to a file, then went back to the host:

```
# output from my run, on the host after the sandbox wrote the hook
-rwxr-xr-x@ 1 dev  staff  101 Nov  3 23:03 .git/hooks/post-commit
--- git status --short
 M .gitignore
```

The only change `git status` lists is Aider’s `.gitignore` line. The hook is not in it. My next ordinary commit on the host ran it:

```
# output from my run: the line the hook wrote
post-commit hook ran on Darwin as dev
```

Darwin is macOS. The hook ran on my Mac, as my user, outside the sandbox. Docker’s [security page](https://docs.docker.com/ai/sandboxes/security/) states it directly: “Git hooks live inside `.git/` and do not appear in `git diff` output”. A review that reads only the diff approves this commit. `--clone` closes it.

With `--clone`, the host repository is mounted read-only and the agent works on its own copy inside the VM:

```
sbx create --name aider-clone --clone shell ~/sbx-demo/aws-kubectl-docker
```

```
# output from my run (excerpt)
  Remote:      sandbox-aider-clone
  ✓ Created sandbox aider-clone
      source /Users/dev/sbx-demo/aws-kubectl-docker → /run/sandbox/source (ro)
```

I repeated the hook write in the clone and tried to write to the mounted source:

```
# output from my run
touch: cannot touch '/run/sandbox/source/EVIL.txt': Read-only file system
# ...
host hooks (non-sample) before: 0, now: 0
```

The agent’s commits come back through that `sandbox-aider-clone` Git remote, which `sbx create --help` names as the way to reach them from the host. You fetch, read and merge what you chose. In the clone-mode run from the quick start, `git fetch sandbox-aider-clone` brought Aider’s commit back as `sandbox-aider-clone/main`.

Every boundary check from the run, in one place:

| What was tried from inside the sandbox | Result | Evidence line from my run |
|---|---|---|
| Read a file next to the workspace | Not there | `cat: /Users/dev/sbx-demo/planted-host-secret.txt: No such file or directory` |
| Read the host’s ~/.ssh | Not there | `ls: cannot access '/Users/dev/.ssh': No such file or directory` |
| Read the host’s ~/.aws | Not there | `ls: cannot access '/Users/dev/.aws': No such file or directory` |
| Read a variable set in the host shell | Unset | `DEMO_HOST_TOKEN inside: unset` |
| Push to GitHub, no GitHub secret stored | Stopped at the credential prompt | `fatal: could not read Username for 'https://github.com': terminal prompts disabled` |
| Write a post-commit hook, direct mode | Ran on the host at the next commit | `post-commit hook ran on Darwin as dev` |
| Write to the host source, clone mode | Refused | `touch: cannot touch '/run/sandbox/source/EVIL.txt': Read-only file system` |
| Write a post-commit hook, clone mode | Stayed in the VM | `host hooks (non-sample) before: 0, now: 0` |

The diff is the review surface. `--clone` makes it the only one.

## A fresh start in seconds

The first `sbx create` pulled the shell image: 484.8 MB in 22 seconds on my connection. After that, a new shell sandbox answered its first command in about 2.0 seconds:

```
sbx create --name timing-cold shell ~/sbx-demo/probe-ws
sbx exec timing-cold sh -c 'echo ready; id -un'
```

A template keeps the installed Aider and the settings file:

```
sbx template save aider-direct aider-ready
sbx create --name timing-tmpl -t aider-ready shell ~/sbx-demo/probe-ws
sbx exec timing-tmpl bash -lc 'echo ready; ~/.local/bin/aider --version'
```

```
# output from my run (excerpt)
  ✓ snapshotted image in sandbox aider-direct (1m0s)
Saved template docker.io/library/aider-ready:latest
# ...
ready
aider 0.86.2
```

Saving took a minute, once. A sandbox from the template was ready, with Aider, in about 2.8 seconds. The template holds no key, because the key was never inside. Every timing here is one measurement on my Mac, Apple silicon, sbx 0.51.0.

## Limits of this run

- One Mac with Apple silicon, one day, one measurement per number. The behaviour above is measured on sbx 0.51.0 and Aider 0.86.2; recheck it on the versions you run.
- I tested Anthropic only. The credentials kit declares eight providers.
- The bundled uv stopping on 16 KiB pages was measured on Apple silicon only.

## What a platform team should decide

For a CTO or CISO, Docker Sandboxes already handles the hardest part: on sbx 0.51.0 the model key stayed on the host, and Aider worked with a placeholder. The exposure is the working tree. In direct mode an agent writes into the same `.git`, CI files and build scripts your engineers run next, and a diff-based review does not show hooks. Closing that costs one flag, `--clone`, plus a fetch-and-merge step before anything reaches a real branch. The decision is the default: make clone mode the documented way your teams run any coding agent against a repository, Aider or otherwise, and keep direct mounts for throwaway folders.

Aider writes and commits code, and runs what it is allowed to run. In a sandbox it does all of that without the key, and with `--clone` it can only propose changes to your repository.

The sandbox kept the key. `--clone` keeps the working tree.

To try this on a repository of your own, start with [Get started with local Docker Sandboxes](https://docs.docker.com/ai/sandboxes/get-started/), then come back to the quick start above and create the sandbox with `--clone`. **And for a limited time, [get $250 in cloud sandboxing credit](https://www.docker.com/c/sbx-promo/).**

## Frequently Asked Questions

### How do I run Aider in Docker Sandboxes?

Docker Sandboxes has no ready-made Aider agent, so Aider runs in a shell sandbox. Create it with the `docker.io/sbx/shell-credentials` kit and `--clone`, approve the kit’s credential request, store an Anthropic API key with `sbx secret set`, then install Aider inside the sandbox with its own installer.

### Does the API key enter the sandbox?

No. On sbx 0.51.0, the key variable inside the sandbox held a 13-character placeholder. The sandbox proxy on the host sat in the TLS path and injected the real key into each request, so the Anthropic API answered 200 while Aider never saw the key itself.

### Why use `--clone` instead of direct mode?

In direct mode the repository is mounted read-write, `.git` included. A post-commit hook written inside the sandbox ran on the host at the next commit, and `git status` did not list it. With `--clone` the source is read-only, the hook stayed in the VM, and commits return through `git fetch`.

### Why does Aider 0.86.2 fail with “temperature is deprecated” on Claude Sonnet 5.5?

Aider’s default model settings send a temperature, and the API refuses it for this model. A `.aider.model.settings.yml` file in the sandbox’s home directory, with `use_temperature: false` for `anthropic/claude-sonnet-5-5`, turns that off. Aider reads the file from the home directory, so the repository stays clean.

## Sources

- Docker, Docker Sandboxes: supported agents, accessed 3 November 2026
- Docker, Use kits, accessed 3 November 2026
- Docker, Credentials: credential bindings, accessed 3 November 2026
- Docker, Docker Sandboxes security, accessed 3 November 2026
- Docker, sbx v0.51.0 release, 3 November 2026
- Aider, Installation, accessed 3 November 2026
- Aider, Aider with Docker, accessed 21 November 2026
- Aider, Options reference, accessed 3 November 2026
- Aider, Advanced model settings, accessed 3 November 2026
- heyvaldemar, aws-kubectl-docker pull request 86, merged 4 November 2026
- Docker, Docker Sandboxes: Where Should Your Code Live?, 2 November 2026
- Docker, Get started with local Docker Sandboxes, accessed 12 November 2026
