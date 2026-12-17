---
title: "Enable Your SAML Requesting App for Cross App Access"
article: "enable-your-saml-requesting-app-for-cross-app-access-bb83b593.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/07/17/xaa-saml-requester/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:04:09+00:00"
---

# Summary: Enable Your SAML Requesting App for Cross App Access

## Summary
This guide details how to enable Cross App Access (XAA) for applications federated using Security Assertion Markup Language (SAML) without migrating to OpenID Connect (OIDC). The process involves three key token exchanges: requesting an Identity Assertion Authorization Grant (ID-JAG) from the Identity Provider (IdP), and then redeeming that ID-JAG at the third-party resource application's authorization server to obtain the final access token. Successfully implementing this allows agents to authorize requests against your API while maintaining existing SAML federation.

## Key points
- XAA is used to connect SAML-federated applications with third-party apps using the Identity Assertion Authorization Grant (ID-JAG).
- The flow requires three steps after the initial SAML SSO: requesting a refresh token, requesting the ID-JAG token, and finally requesting the OAuth access token.
- The refresh token exchange uses the OAuth 2.0 Token Exchange mechanism (RFC 8693) and requires a private key JWT as a credential.
- The ID-JAG request also uses the token exchange mechanism, specifying the resource app's audience, resource URL, and scopes.
- The final access token is redeemed at the resource app's authorization server using the ID-JAG as the assertion, following RFC 7523.
- Token expiration is handled by requesting a new ID-JAG using the refresh token, or by re-authenticating via SSO if the refresh token is invalid.
- Configuration involves setting up two custom SAML apps in Okta: the "Requesting App" and the "Resource App for Testing."
- The Resource App integration must have XAA enabled under Machine Assignments, specifying the Issuer URL and Scopes.

## Why it matters
Software engineers and data practitioners using SAML federation should care because this method allows them to integrate with modern third-party APIs using XAA without the overhead of a full protocol migration to OIDC.
