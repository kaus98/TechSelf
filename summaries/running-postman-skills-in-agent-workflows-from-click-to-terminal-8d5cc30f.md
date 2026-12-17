---
title: "Running Postman skills in agent workflows: from click to terminal"
article: "running-postman-skills-in-agent-workflows-from-click-to-terminal-8d5cc30f.md"
source: "Postman Blog"
url: "https://blog.postman.com/running-postman-skills-in-agent-workflows-from-click-to-terminal/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:09:52+00:00"
---

# Summary: Running Postman skills in agent workflows: from click to terminal

## Summary
This article details how to adapt Postman tools to effectively support coding agents by ensuring they can run reliably in a terminal environment and provide parsable output. Key components include the Postman CLI, the Postman MCP Server, and the Postman plugin, which together allow agents to perform complex API engineering tasks like generating mocks and collections. The outcome is a predictable, structured workflow where agents can execute tasks without human intervention, as demonstrated by setting up a local workspace from an `openapi.yaml` contract.

## Key points
- **Agent Requirements:** Tools must run end-to-end without human intervention, return structured output (JSON/exit codes), load context lazily, and maintain consistent behavior across environments.
- **API Engineering Scope:** Covers tasks like maintaining contracts, building collections/tests, mocking, running CI checks, and generating documentation/SDKs.
- **Layer 1: Postman CLI:** Provides core functionality; using `--json` allows agents to parse structured data instead of prose, and exit codes dictate the next action (e.g., code `2` suggests re-running with `--spec`).
- **Layer 2: Postman MCP Server:** Acts as a fallback, supporting tasks the CLI cannot complete, adhering to the plugin's rule of prioritizing the CLI.
- **Layer 3: Postman Plugin:** Bundles skills (e.g., `api-mocking`), a session-start hook, and manifests to tell the agent *how* and *when* to use the CLI/MCP.
- **Skill Routing:** The `api-engineer` entry-point skill routes the agent to specific, necessary skills (like `api-mocking`), enabling progressive disclosure of context.
- **Demonstration:** The plugin successfully guided an agent to create a local workspace, collection, and mock from an `openapi.yaml` contract in a simulated healthcare service repository.

## Why it matters
Software engineers and data practitioners using AI agents should care because this architecture ensures that agent workflows are robust, predictable, and capable of handling the entire lifecycle of API development without manual intervention or environment drift.
