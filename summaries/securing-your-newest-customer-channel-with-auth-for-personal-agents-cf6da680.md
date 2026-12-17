---
title: "Securing Your Newest Customer Channel with Auth for Personal Agents"
article: "securing-your-newest-customer-channel-with-auth-for-personal-agents-cf6da680.md"
source: "Auth0 Blog"
url: "https://auth0.com/blog/auth-for-personal-agents-beta-release/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:12:43+00:00"
---

# Summary: Securing Your Newest Customer Channel with Auth for Personal Agents

## Summary
Auth0 is introducing support for the Personal Agent Protocol (Poppy) to secure interactions with personal agents, enabling brands to safely allow agents to act on behalf of customers across various industries. Poppy allows agents to identify themselves, verify the customer behind them, and operate with granular, revocable permissions without handling user passwords. This solution addresses the friction and security issues caused by agents impersonating users, allowing brands to confidently embrace this growing revenue channel.

## Key points
- **Poppy:** An open protocol built on OAuth and JWTs for agent-company interaction, introduced by Sierra and Meta.
- **Core Poppy Concepts:** Agent identification via Client ID Metadata Document (CIMD), customer sign-in on the company's page (agent never sees passwords), scoped and revocable permissions, and pseudonymous operation by default.
- **Auth for Personal Agents:** Auth0 provides the identity and trust layer for Poppy, enabling secure agent actions.
- **Functionality:** Supports both API access and web browsing, allowing agents to navigate existing web apps.
- **Security Features:** Utilizes DPoP-bound tokens and embeds agent identity within tokens, allowing APIs to distinguish agent actions from human activity.
- **Implementation Flow:** Involves agent discovery (via `poppy.json`), anonymous session access, redirect-based sign-in/consent, and token verification.
- **Developer Tools:** A Poppy developer playground is available for testing discovery, sign-in, and usage against sample sites.

## Why it matters
Brands in retail, travel, hospitality, and financial services should care because this allows them to capture revenue from the rapidly growing personal agent traffic securely. Builders should care because Auth0 handles the complex protocol endpoints and SDK work, minimizing the effort required to support agent-driven interactions.
