---
title: "Add Cross App Access to Your OIDC Resource Application"
article: "add-cross-app-access-to-your-oidc-resource-application-4e92669e.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/08/24/xaa-oidc-resource/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:03:39+00:00"
---

# Summary: Add Cross App Access to Your OIDC Resource Application

## Summary
Cross App Access (XAA) allows applications to access your API on behalf of federated users by reusing existing OpenID Connect (OIDC) Single Sign-On (SSO) trust. The process involves the agent presenting an Identity Assertion Authorization Grant (ID-JAG), a short-lived JWT issued by the customer's Identity Provider (IdP). Your resource authorization server validates this ID-JAG and resolves the user to issue its own access token, all without disrupting the customer's existing OIDC integration. This enables seamless API access for agents using the established OIDC federation.

## Key points
- XAA utilizes the Identity Assertion Authorization Grant (ID-JAG), a JWT issued by the customer's IdP.
- The flow involves the agent presenting the ID-JAG to the resource authorization server (AS) via a `POST` request to the token endpoint.
- Key ID-JAG claims include `iss` (issuer), `sub` (subject), `aud` (audience), `client_id`, `email`, and `jti`.
- User resolution must be performed using `iss` + `sub` as the primary key, with `tenant` being required for multi-tenant IdPs.
- Validation requires binding the ID-JAG's `iss` to a registered IdP connection *before* verifying the signature against the JWKS.
- The resource AS must issue an access token upon successful validation and user resolution.
- Refresh tokens should not be issued by the resource AS, as the ID-JAG serves as the mechanism for token renewal.
- Support must be advertised in the authorization server metadata via `grant_types_supported` and `authorization_grant_profiles_supported`.

## Why it matters
Software engineers and data practitioners using OIDC federation should care because XAA provides the mechanism to securely extend user authentication from the SSO layer to API access for agents, allowing applications to act on behalf of users without complex token exchange flows.
