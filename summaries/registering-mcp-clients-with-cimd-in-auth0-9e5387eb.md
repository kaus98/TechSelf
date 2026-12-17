---
title: "Registering MCP Clients with CIMD in Auth0"
article: "registering-mcp-clients-with-cimd-in-auth0-9e5387eb.md"
source: "Auth0 Blog"
url: "https://auth0.com/blog/registering-mcp-clients-with-cimd-in-auth0/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:07:18+00:00"
---

# Summary: Registering MCP Clients with CIMD in Auth0

## Summary
Client ID Metadata Document (CIMD) is the recommended mechanism for MCP clients to automatically register with an authorization server like Auth0, replacing the older Dynamic Client Registration (DCR) approach. Instead of calling a `/register` endpoint, the client publishes its metadata at a URL that serves as its `client_id`, allowing the authorization server to discover it at runtime. This process is in Early Access and allows for automatic registration upon the first user authorization, overcoming DCR's reliance on a pre-existing database record.

## Key points
- CIMD involves the client publishing a JSON document at a URL which serves as the `client_id`.
- The authorization server fetches this document upon an authorization request, effectively performing registration via discovery.
- A CIMD must contain at least `client_id`, `client_name`, and `redirect_uris`.
- CIMD strictly forbids `client_secret` or other shared-secret authentication methods, favoring asymmetric cryptography (`private_key_jwt`).
- The discovery mechanism validates the document by checking that the document's `client_id` matches the URL it was fetched from.
- Registration is only persisted after a user successfully completes authorization; otherwise, the client is held temporarily.
- Two modes exist: **Dynamic registration** (automatic on first request) and **Manual registration** (admin imports the app).
- Auth0 supports enabling CIMD via Dashboard toggles or Management API/CLI calls.

## Why it matters
Software engineers and data practitioners building MCP clients should care because CIMD provides a scalable, trust-model-based method for client identity verification, which is ideal for high-volume or ephemeral clients like AI agents.
