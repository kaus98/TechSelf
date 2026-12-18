---
title: "Auth0 adds PAR and JWE ID Token Support to Enterprise Connections"
article: "auth0-adds-par-and-jwe-id-token-support-to-enterprise-connections-2d811c15.md"
source: "Auth0 Blog"
url: "https://auth0.com/blog/enterprise-connections-support-par-jwe-tokens-early-access/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:00:39+00:00"
---

# Summary: Auth0 adds PAR and JWE ID Token Support to Enterprise Connections

## Summary
Auth0 has updated its OpenID Connect enterprise connection to Singpass to fully support FAPI 2.0 requirements, moving beyond previous workarounds. Key additions include support for Pushed Authorization Requests (PAR) and encrypted (JWE) ID tokens, alongside existing support for ES256 signing and back-channel `nonce`. This standardization allows Auth0 to federate to Singpass as a standard OIDC connection, ensuring high-value identity security.

## Key points
- Auth0 now supports PAR and JWE ID tokens for enterprise connections to Singpass.
- Singpass operates as a FAPI 2.0 OpenID Provider (OP), requiring specific security profiles.
- PAR moves authorization requests off the browser by POSTing parameters to the IdP's endpoint.
- JWE ID tokens encrypt claims using the client's public key, resulting in a nested JWT.
- The connection supports ES256 private key JWT authentication, back-channel `nonce`, and DPoP.
- Configuration involves setting `enable_pushed_authorization_requests: true` and `id_token_encrypted_response_alg: "ECDH-ES+A128KW"`.
- The `sub` claim has changed in FAPI 2.0 to a UUID, with identity attributes moved to the `sub_attributes` claim.
- The setup requires registering an app in the Singpass Developer Portal and configuring the Auth0 connection accordingly.

## Why it matters
Software engineers and data practitioners integrating with Singpass or other FAPI 2.0 compliant IdPs should care because this implementation standardizes the integration, allowing for robust, modern identity security features out-of-the-box.
