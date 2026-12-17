---
title: "Build a Secure TypeScript MCP Client with Cross App Access (XAA)"
article: "build-a-secure-typescript-mcp-client-with-cross-app-access-xaa-ab34906a.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/10/09/typescript-mcp-sdk-cross-app-access/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:39:25+00:00"
---

# Summary: Build a Secure TypeScript MCP Client with Cross App Access (XAA)

## Summary
This tutorial details building a secure TypeScript Model Context Protocol (MCP) client that leverages Cross App Access (XAA) to enable seamless access across different enterprise applications. The process involves signing in via an Identity Provider (IdP) and exchanging the identity for an Identity Assertion JWT Authorization Grant (ID-JAG), which is then used to obtain an access token for the MCP server. The outcome is a functional employee onboarding dashboard that fetches data without requiring a user consent screen, demonstrating a four-step XAA flow.

## Key points
- XAA removes the need for a user OAuth consent screen when an identity provider vouches for a user across application boundaries.
- The flow uses the MCP TypeScript SDK, which includes a `CrossAppAccessProvider` to automate the entire process.
- The four steps are: 1) User sign-in (OIDC + PKCE), 2) Token exchange to get ID-JAG (RFC 8693), 3) JWT bearer grant to get access token (RFC 7523), and 4) Calling the resource (RFC 6750).
- The ID-JAG is a crucial token that carries identity across apps, containing claims like `aud` (the authorization server), `resource` (the target API), and `client_id` (the app's identity at the resource).
- The sample app uses `xaa.dev` to host the IdP, resource authorization server, and protected MCP server.
- Two distinct sets of credentials are required: one for the IdP (Main client) and one for the resource's authorization server (Resource client).
- The final access token's `aud` must match the ID-JAG's `resource` claim for successful data fetching.

## Why it matters
Software engineers and data practitioners building microservices or multi-app ecosystems should care because XAA drastically simplifies authentication flows, allowing applications to trust identities across disparate domains without complex manual configuration or user friction.
