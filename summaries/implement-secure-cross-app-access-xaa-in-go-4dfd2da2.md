---
title: "Implement Secure Cross App Access (XAA) in Go"
article: "implement-secure-cross-app-access-xaa-in-go-4dfd2da2.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/11/23/secure-go-mcp-app-cross-app-access/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:34:56+00:00"
---

# Summary: Implement Secure Cross App Access (XAA) in Go

## Summary
Cross App Access (XAA) is a standard that allows applications and AI agents to securely access other apps on a signed-in user's behalf without requiring a second sign-in or consent screen. The process involves two standard interactions: exchanging an OIDC ID token for an Identity Assertion Authorization Grant (ID-JAG) via RFC 8693, and then exchanging the ID-JAG for a scoped access token using RFC 7523. By implementing this flow in a Go web app, the AI Notes Assistant successfully fetches a user's to-do items from a protected Model Context Protocol (MCP) server, demonstrating seamless, policy-driven access.

## Key points
- XAA enables secure access for apps/AI agents on a signed-in user's behalf, managed by an organization's Identity Provider (IdP).
- The flow relies on three main stages: initial OIDC sign-in (using PKCE), Token Exchange (RFC 8693), and obtaining the scoped access token (RFC 7523).
- The Go application uses `internal/oidcauth/oidc.go` for OIDC/PKCE sign-in handling.
- The token exchanges are managed in `internal/xaa/tokenexchange.go` via `exchangeForJAG` and `requestAccessToken`.
- The MCP client in `internal/mcpnotes/client.go` uses the access token to fetch data from the protected MCP server.
- The entire process is demonstrated by the AI Notes Assistant fetching to-do items from a protected MCP server.
- The application requires configuration via `config.json` to hold client IDs, secrets, and service URLs.

## Why it matters
Software engineers and data practitioners should care because XAA provides a robust, standardized mechanism for building modern, frictionless applications where AI agents can act on behalf of users across multiple services without complex credential management.
