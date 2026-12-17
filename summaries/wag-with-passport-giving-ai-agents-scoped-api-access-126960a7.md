---
title: "WAG with Passport: Giving AI Agents Scoped API Access"
article: "wag-with-passport-giving-ai-agents-scoped-api-access-126960a7.md"
source: "Postman Blog"
url: "https://blog.postman.com/wag-with-passport-giving-ai-agents-scoped-api-access/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:37:14+00:00"
---

# Summary: WAG with Passport: Giving AI Agents Scoped API Access

## Summary
Workload Authorization Grant (WAG) is an open standard allowing AI agents to possess their own identity, moving away from borrowing a user's key or shared credentials. WAG solves issues like over-permissioning and poor traceability, but it requires services to natively support it. Passport enhances WAG by acting as a proxy to enforce policies and inject real credentials, enabling scoped access to any API, even those not natively supporting WAG. This combination allows agents to have a unique identity and precise permissions across diverse services.

## Key points
- WAG is an IETF draft co-authored by Anthropic, OpenAI, Okta, Ping Identity, and Defakto, with Claude supporting it in beta.
- WAG allows agents to present a short-lived token identifying themselves, eliminating the need to store API keys or borrow a person's login.
- WAG solves problems where agents lack unique identity, leading to over-permissioning, poor logging attribution, and scaling issues.
- Passport bridges gaps in WAG by enforcing policies per agent and injecting real credentials into the call flow.
- Passport allows WAG to work on APIs that do not natively support it by acting as a proxy.
- With Passport, the agent's identity is established via WAG, and its access is scoped by Passport's policy (e.g., `GET /v1/charges` only).
- Passport tokens are short-lived and scoped, unlike the bearer tokens WAG provides on its own.
- Future enhancements via Passport include implementing Proof of Possession (DPoP) and acting on behalf of a specific user (ID-JAG/token exchange).

## Why it matters
Software engineers and data practitioners building AI agents should care because this architecture provides the necessary foundation for scalable, auditable, and secure agent workflows. It moves agent authentication from a shared credential model to a unique, policy-driven identity model.
