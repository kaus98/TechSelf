---
title: "What's new in Postman: MCP Events and CLI testing"
article: "what-s-new-in-postman-mcp-events-and-cli-testing-6a31247b.md"
source: "Postman Blog"
url: "https://blog.postman.com/whats-new-in-postman-mcp-events-and-cli-testing/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:39:32+00:00"
---

# Summary: What's new in Postman: MCP Events and CLI testing

## Summary
Postman has introduced comprehensive support for Model Context Protocol (MCP) Events across the Postman app, Agent Mode, and the Postman CLI, enabling real-time event streaming from MCP servers. Key features include supporting Push, Poll, and Webhook delivery modes, and allowing CLI users to list, subscribe to, and inspect events directly from the terminal. This allows users to test server event behavior end-to-end, including connecting to OAuth-protected servers without dynamic client registration.

## Key points
- MCP Events support is available across Postman app, Agent Mode, and Postman CLI (Postman app v12.39.0, CLI v1.95.0).
- In the Postman app, events are managed via a dedicated **Events** tab, supporting typed argument filters and various delivery modes.
- Delivery modes include **Push** (`events/stream`), **Poll** (`events/poll`), and **Webhook** (`events/subscribe`).
- The Postman CLI allows listing events (`postman mcp events list`) and subscribing to specific types with filtering and limiting (`postman mcp events subscribe`).
- The CLI supports inspecting servers (`postman mcp inspect`) and calling server primitives (tools, prompts, resources).
- Fabric can now connect to OAuth-protected MCP servers lacking dynamic client registration by using a pre-configured OAuth app.
- MCP requests can be run within a collection run, allowing tests and scripts to pass values between steps.
- The CLI supports authentication via `postman mcp login`, handling discovery and PKCE flows.

## Why it matters
Software engineers and data practitioners should care because these updates provide robust, versatile tooling to test and react to real-time server behaviors (like build failures or deploy completions) directly from the terminal or within the Postman UI.
