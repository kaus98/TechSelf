---
title: "You can't leak an OIDC token your Worker never sees: OIDC bindings for Workers"
article: "you-can-t-leak-an-oidc-token-your-worker-never-sees-oidc-bindings-for-workers-47a3318b.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/oidc-workers-bindings/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:54:36+00:00"
---

# Summary: You can't leak an OIDC token your Worker never sees: OIDC bindings for Workers

## Summary
Cloudflare Workers introduce two new bindings, `federated_credentials` and `oidc_tokens`, to solve the problem of keeping secrets out of the Worker's memory, even when calling external services. `federated_credentials` provides a secure `fetch()` API with built-in support for providers like AWS, Google Cloud, Anthropic, and OpenAI, eliminating the need for static keys. This prevents credential leaks that occur when tokens are held in application memory, ensuring that the Worker never sees the raw OIDC token or the provider's temporary credential.

## Key points
- **`federated_credentials` binding:** Extends capability bindings across cloud boundaries, exposing a scoped `fetch()` API.
- **`oidc_tokens` binding:** Returns a raw signed OIDC JWT via a `getToken()` method for custom providers or internal APIs.
- **Security Guarantee:** The Worker never sees the OIDC token or the short-lived provider credential; Cloudflare handles signing, exchange, and caching.
- **`federated_credentials` Flow:** Cloudflare validates destinations, signs a fresh 5-minute OIDC JWT on cache miss, and strips/manages headers during the request.
- **Request Hardening:** The binding sets redirect: "manual," strips Authorization/provider headers, and removes tokens from the query string to prevent replay attacks.
- **AWS Integration:** Workers can automatically sign requests using AWS SigV4 when using the `federated_credentials` binding.
- **Provider Support:** Initial support includes AWS, Google Cloud, Anthropic, and OpenAI.
- **Risk Mitigation:** This approach eliminates risks associated with accidental logging, SSRF replay, and supply chain exfiltration of secrets.

## Why it matters
Software engineers and data practitioners building AI agents or microservices should care because these bindings allow them to achieve zero-trust credential management directly within the Worker runtime, drastically reducing the attack surface compared to traditional egress proxies or standard OIDC implementations.
