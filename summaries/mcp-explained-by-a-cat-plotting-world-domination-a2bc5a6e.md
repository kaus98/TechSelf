---
title: "MCP, Explained by a Cat Plotting World Domination 😼"
article: "mcp-explained-by-a-cat-plotting-world-domination-a2bc5a6e.md"
source: "Gusto Engineering"
url: "https://engineering.gusto.com/mcp-explained-by-a-cat-plotting-world-domination-80607945fcab?source=rss----645edd256348---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:49:59+00:00"
---

# Summary: MCP, Explained by a Cat Plotting World Domination 😼

## Summary
The Model Context Protocol (MCP) standardizes how AI models call tools, but the true engineering and risk reside in the "connector"—the layer handling identity, consent, and the allowed tool list. Using the example of a cat named Rovry accessing her Gmail, the article details how MCP defines the capabilities (like "search inbox") while the connector dictates *who* can use them and *which* ones are visible. This structure allows for robust defense against prompt injection, provided the connector limits the model's actions, as demonstrated when a forged subpoena arrives.

## Key points
- **MCP Components:** Includes Model (reasoning), Host application, MCP server (offers capabilities), MCP client (holds one connection), Tool (callable function), Principal (owner/authority), and Connector (the full integration).
- **Connector's Role:** The connector manages authorization, credential storage, consent, and the crucial "allow-list" of server tools for a specific principal.
- **Process Flow:** A host application resolves credentials, confirms the principal's authority, connects to the MCP server, and then builds tool objects based on the server's advertised capabilities.
- **Security Defense:** The primary defense against prompt injection is the connector's allow-list, which prevents the model from calling unauthorized write tools, even if the input data is malicious.
- **Adversarial Scenario:** A forged email (subpoena) acts as prompt injection, but the defense holds because the model cannot execute a "forward" action unless that capability is explicitly built into the connector.
- **Future Fixes:** To counter injection when write tools are available, defenses include keeping the write action out of the model's hands, reviewing the *values* (not just intent), or shrinking the blast radius.
- **Other Primitives:** MCP also defines Resources (user-attached data) and MCP prompts (vendor-authored templates), though the example focused on stateless tool calls.

## Why it matters
Software engineers and data practitioners should care because MCP defines the *standard*, but the connector defines the *security and functionality*. Building a robust system requires focusing engineering effort on the connector's allow-list and credential management, not just the protocol itself.
