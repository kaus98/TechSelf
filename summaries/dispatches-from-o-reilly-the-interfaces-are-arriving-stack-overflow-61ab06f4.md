---
title: "Dispatches from O'Reilly: The interfaces are arriving - Stack Overflow"
article: "dispatches-from-o-reilly-the-interfaces-are-arriving-stack-overflow-61ab06f4.md"
source: "Stack Overflow Engineering"
url: "https://stackoverflow.blog/2026/12/11/dispatches-from-o-reilly-the-interfaces-are-arriving/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:58:38+00:00"
---

# Summary: Dispatches from O'Reilly: The interfaces are arriving - Stack Overflow

## Summary
The industry is rapidly standardizing the interfaces between AI models and their supporting tools and agents, moving beyond isolated capability gains. Key protocols include the Model Context Protocol (MCP), which standardizes tool/context interaction via JSON-RPC, and the Agent2Agent (A2A) protocol, which enables inter-agent communication. Adoption is strong, with MCP boasting over 97 million monthly SDK downloads, and this standardization allows for significant reuse, security enforcement, and testability across diverse AI applications.

## Key points
- **Model Context Protocol (MCP):** Standardizes how AI applications connect to tools, context, and prompts using JSON-RPC messages.
- **Agent2Agent (A2A) Protocol:** Addresses agent-to-agent communication across vendors, reaching v1.0 in April 2026 with over 150 supporting organizations.
- **Ecosystem Growth:** MCP adoption includes major hosts like ChatGPT, Claude, Gemini, and VS Code, supported by the Agentic AI Foundation.
- **Reuse & Infrastructure:** Standard interfaces allow a single server implementation to serve multiple clients (e.g., IDEs, chat apps).
- **Security:** MCP incorporates an authorization specification based on IETF work (including OAuth 2.1 and PKCE) to create a common security boundary.
- **Discovery:** The MCP Registry acts as a catalog (like npm/PyPI) for discovering standardized public servers.
- **Testing:** MCP allows for contract testing by declaring JSON Schemas for inputs and outputs, separating protocol validation from model evaluation.
- **Emerging Standards:** Other related efforts include AGENTS.md and OpenTelemetry generative AI semantic conventions.

## Why it matters
Software engineers and data practitioners should care because these standardized interfaces mean that AI integrations can be treated as durable, reusable assets rather than custom, brittle glue code. By building on these protocols, teams can focus on application logic while relying on a shared, governed infrastructure layer.
