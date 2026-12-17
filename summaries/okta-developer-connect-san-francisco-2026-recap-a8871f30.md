---
title: "Okta Developer Connect San Francisco 2026 Recap"
article: "okta-developer-connect-san-francisco-2026-recap-a8871f30.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/06/09/okta-developer-connect-sf-recap/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:58:22+00:00"
---

# Summary: Okta Developer Connect San Francisco 2026 Recap

## Summary
The Okta Developer Connect San Francisco event focused on securing identity in the age of AI, highlighting the General Availability of Okta for AI Agents. Key takeaways emphasized that governing autonomous AI agents is as critical as building them, addressing where agents are, what they can connect to, and what they can do. The event reinforced that agents are outpacing governance, necessitating new patterns like Cross App Access (XAA) to manage non-human identity securely. The outcome is a clear mandate for developers to treat agents as first-class identities rather than mere features.

## Key points
- Okta for AI Agents is now in General Availability, providing solutions for agent discovery, protection (scoped tokens, MCP servers), and governance (audit logs, kill switches).
- Cross App Access (XAA) mediates access between applications based on policy, moving beyond per-user consent models within the OAuth context.
- Practical patterns for securing AI agents include authenticating the acting user, using Token Vaults, asynchronous authorization, and fine-grained authorization.
- A major theme is that agents are shipping faster than teams can govern them, leading to risks associated with static credentials and RAG permissions.
- Teams must treat agents as identities, requiring ownership, scope, review, and revocation, not just features.
- Fine-grained authorization needs to be pushed close to the data layer (database, vector store) to prevent unauthorized data surfacing in RAG pipelines.

## Why it matters
Software engineers and data practitioners should care because the industry is rapidly moving toward AI-driven applications where identity controls must be applied to non-human actors. Ignoring these principles risks deploying agents that operate without proper governance, leading to security vulnerabilities.
