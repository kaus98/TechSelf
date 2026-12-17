---
title: "Introducing Search for Agents"
article: "introducing-search-for-agents-04a02898.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/search-for-agents/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:39:45+00:00"
---

# Summary: Introducing Search for Agents

## Summary
Cloudflare introduces "Search for Agents," a feature that automates the setup and availability of AI Search for a user's website directly at the network level. By enabling it via a dashboard toggle, Cloudflare automatically creates an AI Search instance, begins indexing the content, and makes the search discoverable from the domain. This allows AI agents to easily find and utilize the site's content via a dedicated search endpoint, which also natively supports the new HTTP QUERY method.

## Key points
- Search for Agents automates the creation and configuration of an AI Search instance for a zone.
- The feature is enabled via a toggle in the Cloudflare dashboard or API.
- It leverages AI Search to automatically crawl and index website content.
- Search endpoints are automatically advertised on every page via metadata (`agent:instructions`, `agent:endpoint`, etc.).
- It supports both keyword queries and natural language questions sent to the endpoint.
- It natively supports the IETF Proposed Standard HTTP QUERY method, accepting plain text or JSON bodies.
- The search endpoint returns retrieved content in Markdown format, not a generated answer.
- Key configuration options include enabling reranking and adjusting cache settings.

## Why it matters
Software engineers and data practitioners building AI agents or applications that interact with websites should care because this feature drastically simplifies the integration process, allowing agents to discover and use site-specific search capabilities with minimal setup overhead.
