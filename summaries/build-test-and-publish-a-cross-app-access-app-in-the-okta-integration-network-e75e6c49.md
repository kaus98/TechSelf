---
title: "Build, Test, and Publish a Cross App Access App in the Okta Integration Network"
article: "build-test-and-publish-a-cross-app-access-app-in-the-okta-integration-network-e75e6c49.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/07/06/submit-oin-xaa/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:39:33+00:00"
---

# Summary: Build, Test, and Publish a Cross App Access App in the Okta Integration Network

## Summary
Cross App Access (XAA) allows an application to request data from another vendor's API on behalf of a signed-in user without static keys or repeated consent prompts. This guide details building XAA support into an application or Model Context Protocol (MCP) server, testing the token exchange, and publishing it to the Okta Integration Network (OIN). By completing these steps, an application gains support for both Single Sign-On (SSO) and XAA, enabling central IT governance for enterprises.

## Key points
- XAA enables low-friction secure connections between an app and a third-party resource server.
- The XAA process involves three roles: Requesting app, Resource app, and Identity Provider (e.g., Okta).
- Prerequisites include registering an Okta Integrator Free Plan org and determining the app's XAA role (requesting/resource) and SSO protocol (OIDC/SAML).
- Building involves following specific guides based on the combination of XAA role and SSO protocol (e.g., OIDC resource app implementation guide).
- Testing is performed using Okta's developer tools to validate the token exchange flow.
- Publishing is done via the OIN Wizard, which is free of charge.
- Initial OIN review typically takes about one business week.

## Why it matters
Software engineers and data practitioners should care because supporting XAA transforms their integration into a centrally governable offering for enterprise customers. This allows their application to seamlessly leverage SSO capabilities alongside secure, delegated API access.
