---
title: "Run LangGraph, Claude Agent SDK agents with Agents CLI"
article: "run-langgraph-claude-agent-sdk-agents-with-agents-cli-253a7797.md"
source: "Google Cloud Developers & Practitioners Blog"
url: "https://cloud.google.com/blog/topics/developers-practitioners/run-langgraph-claude-agent-sdk-agents-with-agents-cli"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:09:20+00:00"
---

# Summary: Run LangGraph, Claude Agent SDK agents with Agents CLI

## Summary
Agents CLI now unifies the operational lifecycle for agents built with various frameworks, including LangChain/LangGraph and the Claude Agent SDK, through a standalone extensions catalog. This allows teams to maintain a single core CLI while pinning framework-specific templates and custom governance hooks without forking upstream tooling. The walkthrough demonstrates scaffolding and evaluating these templates, showing how native commands like `eval grade` work across frameworks, and details how to manage sessions and memory for Claude agents. The outcome is a standardized, framework-agnostic workflow for agent development, deployment, and evaluation on the Gemini platform.

## Key points
- Agents CLI supports built-in templates for Python, Go, and experimental Java, Kotlin, and TypeScript.
- A standalone extensions catalog packages first-party templates and lifecycle hooks, available on GitHub and PyPI.
- In v1.17.0, bundled coding-agent skills were rewritten to be 54% shorter and framework-neutral.
- The standardized lifecycle includes commands like `infra` (Terraform generation), `eval grade`, and `deploy`.
- The LangChain template supports deployment to Cloud Run and GKE, and can wire to Cloud SQL for PostgreSQL.
- The Claude template supports `agent_platform_sessions` for persistent state and `--memory-bank` for long-term memory.
- Extensions can be installed from PyPI wheels using version ranges or exact pins, with SHA-256 digests recorded.
- Both templates build on `empty_py`, wire OpenTelemetry traces to Cloud Trace, and utilize the `agents-cli-extension.yaml` manifest.

## Why it matters
Software engineers and data practitioners building multi-framework AI agent systems should care because this standardization eliminates the need for maintaining separate evaluation and deployment pipelines. It allows teams to leverage one core CLI for consistent operations across diverse agent implementations.
