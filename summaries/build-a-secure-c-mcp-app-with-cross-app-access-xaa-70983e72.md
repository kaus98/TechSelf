---
title: "Build a Secure C# MCP App with Cross App Access (XAA)"
article: "build-a-secure-c-mcp-app-with-cross-app-access-xaa-70983e72.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/07/16/csharp-mcp-cross-app-access/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:39:13+00:00"
---

# Summary: Build a Secure C# MCP App with Cross App Access (XAA)

## Summary
Cross App Access (XAA) solves the trust gap in modern applications where AI agents need to access multiple downstream services without re-authenticating the user. This is achieved by the Identity Provider (IdP) issuing a signed Identity Assertion, which a downstream service exchanges for a scoped Bearer token. The article demonstrates this flow by implementing a secure Model Context Protocol (MCP) client in C# using the dedicated MCP SDK, successfully fetching and analyzing resources from the xaa.dev playground.

## Key points
- XAA enables AI agents to act on behalf of a user across different resources without constant manual consent.
- The flow relies on two standard interactions: RFC 8693 (Token Exchange) and RFC 7523 (JWT Bearer Grant).
- The C# MCP SDK's `IdentityAssertionGrantProvider` abstracts the complex cryptographic handshakes.
- The OIDC flow in ASP.NET Core is configured with `UsePkce = true` and `MapInboundClaims = false` for clean token handling.
- The SDK performs a two-hop token upgrade: ID Token $\rightarrow$ ID-JAG $\rightarrow$ Access Token.
- The final step involves using `HttpClientTransport` to connect the MCP client to the server, injecting the acquired Bearer token.
- Testing is facilitated using the xaa.dev playground, which hosts the IdP, Auth Server, and MCP resource server.

## Why it matters
Software engineers and data practitioners building AI-driven applications or microservices should care because XAA provides the standardized, secure mechanism to enable seamless, multi-service interactions for AI agents. It drastically simplifies the authentication plumbing, allowing developers to focus on agent logic rather than complex token management.
