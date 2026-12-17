---
title: "Governing AI Agents with Cross-App Access"
article: "governing-ai-agents-with-cross-app-access-44698a8b.md"
source: "Zendesk Engineering"
url: "https://zendesk.engineering/governing-ai-agents-with-cross-app-access-2eca0a161631?source=rss----a88376ea904a---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:16:36+00:00"
---

# Summary: Governing AI Agents with Cross-App Access

## Summary
Cross-App Access allows administrators to centrally manage which users and applications can connect to a service like Zendesk via their identity providers, streamlining access for large organizations. This mechanism utilizes the Identity Assertion JWT Authorization Grant (ID-JAG), a combination of OAuth token exchange and JWT bearer grant, to assert user and client identities. The outcome is that approved integrations allow users to connect directly without repeated consent prompts, enabling centralized governance over access control.

## Key points
- Cross-App Access replaces the standard OAuth consent flow, which is difficult to manage across many users and applications.
- It leverages the Identity Assertion JWT Authorization Grant (ID-JAG), a signed JWT of type `oauth-id-jag+jwt`.
- Key claims in the ID-JAG include `iss` (issuer), `aud` (audience, specific to the Zendesk account), `sub` (user identifier), `email`, `client_id`, and `scope`.
- The flow involves the requesting application acquiring the ID-JAG JWT via token exchange and presenting it to the resource application (e.g., Zendesk).
- The identity provider authenticates the client before issuing the ID-JAG, and the resource server validates the JWT signature using public keys from the `jwks_uri`.
- Clients must be registered as confidential clients and authenticate to use Cross-App Access.
- The ID-JAG profile recommends that the authorization server not issue refresh tokens to keep the identity provider in the loop for grant renewal.
- The process allows resource applications to retain control over access policies after the initial assertion.

## Why it matters
Software engineers and data practitioners building integrations for large enterprises should care because it provides a robust, centralized mechanism for managing application permissions without relying on repetitive user consent prompts.
