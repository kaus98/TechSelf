---
title: "Zalando Engineering Blog - Agentic Platform: Open-Sourcing the Agentic Identity Broker"
article: "zalando-engineering-blog-agentic-platform-open-sourcing-the-agentic-identity-bro-c31e1b6e.md"
source: "Zalando Engineering"
url: "https://engineering.zalando.com/posts/2026/09/agentic-platform-open-sourcing-agentic-identity-broker.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:46:02+00:00"
---

# Summary: Zalando Engineering Blog - Agentic Platform: Open-Sourcing the Agentic Identity Broker

## Summary
Zalando is open-sourcing the Agentic Identity Broker, an MIT-licensed component designed to allow AI agents to act on behalf of users across various third-party systems without possessing the users' provider tokens. The system solves core problems in agentic identity by managing delegation chains and enabling access decisions based on both user and agent permissions. This architecture centralizes token exchange and authorization, allowing agents to interact with tools while remaining shielded from direct OAuth 2.0 complexities.

## Key points
- The Agentic Identity Broker manages delegation chains and holds third-party sessions, reusing existing identity provider investments.
- It centers on three objects: *Permission sets* (human-readable scope groups), *Grants* (revocable delegations), and *User sessions* (encrypted provider tokens).
- The architecture supports both interactive and semi-autonomous flows, including impersonation via privileged bridge applications (e.g., Google Chat).
- The broker facilitates token exchange, where the agent sends a user-agent token to the gateway, which exchanges it for a provider token.
- Authorization is enhanced by integrating Open Policy Agent (OPA) into agentgateway via ExtProc for fine-grained tool-call policies.
- The system allows for central tool approvals via the broker's consent interface, independent of where the agent runs.
- The broker deliberately avoids exposing raw OAuth 2.0 scopes as the unit of consent, favoring named business capabilities.

## Why it matters
Software engineers and data practitioners building agentic systems should care because this open-source broker provides a robust, standardized solution for managing complex delegated access across disparate services. It significantly reduces the integration burden on agents and MCP servers by centralizing token acquisition and authorization logic.
