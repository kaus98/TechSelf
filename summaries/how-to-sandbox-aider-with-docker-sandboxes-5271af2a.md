---
title: "How to Sandbox Aider with Docker Sandboxes"
article: "how-to-sandbox-aider-with-docker-sandboxes-5271af2a.md"
source: "Docker Blog"
url: "https://www.docker.com/blog/docker-sandboxes-aider/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:30:19+00:00"
---

# Summary: How to Sandbox Aider with Docker Sandboxes

## Summary
To run Aider within a Docker Sandbox, one must create a shell sandbox using the `docker.io/sbx/shell-credentials` kit, approve the credential request, and store the Anthropic API key using `sbx secret set`. Using the `--clone` flag is crucial, as it mounts the repository read-only and ensures Aider's commits return via `git fetch`. This setup allows Aider to function while the actual API key remains outside the sandbox environment, with the host proxy injecting it into requests. This method provides a secure, isolated environment for Aider to operate within a repository.

## Key points
- Aider runs in a shell sandbox, utilizing the `docker.io/sbx/shell-credentials` kit to provide necessary provider credentials.
- The API key is stored via `sbx secret set` and never enters the sandbox; the host proxy injects the real key, leaving a 13-character placeholder inside.
- Direct mode allows writes to the host repository, but `--clone` mounts the repository read-only, and Aider's commits are returned via `git fetch`.
- In direct mode, a Git hook written inside the sandbox runs on the host upon the next ordinary commit.
- The `shell-credentials` kit sets seven provider variables, including `ANTHROPIC_API_KEY`, which are initially placeholders.
- The process requires approving the kit's credential request, which is done interactively or via binding configuration.
- Aider can be installed inside the sandbox using `sbx exec` commands, such as installing into a virtual environment.
- The setup was tested on an Apple silicon Mac using sbx 0.51.0 and Aider 0.86.2.

## Why it matters
Software engineers and data practitioners should care because this method provides a secure, reproducible way to run AI agents like Aider, ensuring that sensitive credentials are never exposed inside the execution environment.
