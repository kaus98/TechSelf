---
title: "Make Secure App-to-App Connections Using Cross App Access"
article: "make-secure-app-to-app-connections-using-cross-app-access-72d40eb6.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/02/10/xaa-client/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:47:26+00:00"
---

# Summary: Make Secure App-to-App Connections Using Cross App Access

## Summary
Cross App Access (XAA) is an OAuth extension that addresses security and compliance issues in enterprise app-to-app connectivity by using the Enterprise Identity Provider (IdP) as a central broker. Unlike standard OAuth, which relies on individual user consent, XAA allows IT admins to centrally manage and approve these connections, reducing friction for users. The process involves exchanging an initial ID token for a trustworthy intermediary token (ID-JAG), which is then exchanged by the resource app's authorization server for a final access token, enabling secure, granular access.

## Key points
- XAA is an OAuth extension based on the Identity Assertion Authorization Grant.
- It provides three main benefits: IT Governance (central admin management), Reduced friction (fewer consent prompts), and Granular security (access limited to specific users/tasks).
- The process is a two-step token exchange: ID Token $\rightarrow$ ID-JAG Token $\rightarrow$ Access Token.
- The implementation example uses NestJS, TypeScript, and the `openid-client` library.
- The initial exchange calls the IdP using the `token-exchange` grant type, requesting `urn:ietf:params:oauth:token-type:id-jag`.
- The example demonstrates setting parameters like `audience`, `resource`, `subject_token`, and `subject_token_type`.
- The testing site, xaa.dev, allows users to bring their own client apps for end-to-end testing without local infrastructure setup.

## Why it matters
Software engineers and data practitioners building enterprise integrations should care about XAA because it moves beyond simple API keys or standard OAuth limitations, providing the necessary centralized control and reduced friction required by large corporate IT environments.
