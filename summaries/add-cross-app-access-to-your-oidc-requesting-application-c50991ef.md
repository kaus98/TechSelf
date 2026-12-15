---
title: "Add Cross App Access to Your OIDC Requesting Application"
article: "add-cross-app-access-to-your-oidc-requesting-application-c50991ef.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/08/21/xaa-oidc-requesting/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:03:26+00:00"
---

# Summary: Add Cross App Access to Your OIDC Requesting Application

## Summary
Cross App Access (XAA) allows an OIDC requesting application to obtain access tokens for third-party applications using the Identity Assertion Authorization Grant (ID-JAG). The process involves three main steps: requesting the ID-JAG from the Identity Provider (IdP) using a refresh token, redeeming that ID-JAG for an access token at the resource app's authorization server, and finally using the access token to call the resource API. This mechanism places token validation burdens on both the IdP and the resource app's authorization server. The outcome is that the OIDC application can securely reach third-party resource apps using its existing federation.

## Key points
*   XAA is built upon the Identity Assertion Authorization Grant specification,
