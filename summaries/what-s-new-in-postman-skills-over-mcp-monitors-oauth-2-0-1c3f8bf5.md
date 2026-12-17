---
title: "What's new in Postman: Skills over MCP, monitors, OAuth 2.0"
article: "what-s-new-in-postman-skills-over-mcp-monitors-oauth-2-0-1c3f8bf5.md"
source: "Postman Blog"
url: "https://blog.postman.com/whats-new-in-postman-skills-over-mcp-monitors-oauth-2-0/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:39:43+00:00"
---

# Summary: What's new in Postman: Skills over MCP, monitors, OAuth 2.0

## Summary
Postman has released three key updates: Skills over MCP, Single Request Monitors, and automatic OAuth 2.0 token fetching for various runners. Skills over MCP allows Postman to browse, fetch, and verify server-published skills across the app, Agent Mode, and CLI. Single Request Monitors enable easy scheduling and custom checks (like status code and response time) directly from request history. These updates enhance API monitoring and interaction capabilities, making Postman more robust for modern development workflows.

## Key points
- **Skills over MCP:** Enables browsing, fetching, and verifying server skills via the MCP protocol in the Postman app, Agent Mode, and CLI.
- **Skill Verification:** Fetched skills are checked against the server's manifest, showing a "Matches manifest" result.
- **Agent Mode Integration:** Users can load skills via plain language prompts in Agent Mode (e.g., "Load the code review skill...").
- **Postman CLI Commands:** Key CLI commands include `postman mcp skills list`, `postman mcp skills get`, and `postman mcp skills verify`.
- **Single Request Monitors:** Monitors can be set up directly from the History sidebar, defaulting to a 200 status code and <400ms response time check.
- **OAuth 2.0 Token Fetching:** Monitors, scheduled runs, and the Postman CLI now fetch OAuth 2.0 tokens automatically for client credentials/password grants.
- **Token Persistence:** Runs reuse tokens and fetch a new one 60 seconds before expiry, supporting long-running collections.
- **Availability:** Updates are available on Free, Solo, Team, and Enterprise plans (with specific CLI requirements for certain features).

## Why it matters
Software engineers and data practitioners should care because these features streamline API interaction, allowing them to easily leverage server capabilities (Skills) and ensure API health through automated monitoring (Monitors) without manual token management.
