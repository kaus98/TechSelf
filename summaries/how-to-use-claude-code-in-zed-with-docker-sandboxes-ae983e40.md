---
title: "How to use Claude Code in Zed with Docker Sandboxes"
article: "how-to-use-claude-code-in-zed-with-docker-sandboxes-ae983e40.md"
source: "Docker Blog"
url: "https://www.docker.com/blog/docker-sandboxes-claude-code-in-zed/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:30:47+00:00"
---

# Summary: How to use Claude Code in Zed with Docker Sandboxes

## Summary
Docker Sandboxes allow Claude Code agents within Zed to run in isolated microVMs, giving agents their own Docker daemon. The setup involves creating a sandbox using the `sbx/claude-acp` kit, configuring network policies, and adding it as a custom agent in Zed. This results in the agent building and running containers entirely within the sandbox, preventing interference with the host environment.

## Key points
- Claude Code can be run from Zed inside a Docker Sandbox by using `sbx exec -i <sandbox> claude-agent-acp` as a custom agent.
- Each sandbox receives its own Docker daemon inside a microVM, ensuring built images and containers do not touch the host machine.
- Network access is denied by default, requiring explicit policy allowances for hosts like `claude.ai` and `registry-1.docker.io`.
- The setup requires one `sbx create`, two policy rules, one sign-in, and specific Zed settings configuration.
- The sandbox mounts the local project folder to the same path inside the microVM, allowing the agent to edit real files.
- Communication between Zed and the agent occurs via the Agent Client Protocol (ACP) over stdin/stdout.
- The agent runs commands in "Bypass permissions mode" inside the sandbox, allowing automated execution without constant approval.

## Why it matters
Software engineers and data practitioners using Zed should care because this setup allows them to delegate complex tasks to Claude Code with confidence, knowing the agent's actions are safely isolated from their host system and credentials.
