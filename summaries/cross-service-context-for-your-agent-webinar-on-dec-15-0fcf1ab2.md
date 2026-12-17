---
title: "Cross-Service Context for Your Agent: Webinar on Dec 15"
article: "cross-service-context-for-your-agent-webinar-on-dec-15-0fcf1ab2.md"
source: "Postman Blog"
url: "https://blog.postman.com/cross-service-context-for-your-agent-webinar-on-dec-15/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:52:12+00:00"
---

# Summary: Cross-Service Context for Your Agent: Webinar on Dec 15

## Summary
A webinar on December 15th will demo the Postman Context Graph, which maps an API ecosystem to help agents understand cross-service dependencies before changes cause incidents. Benchmarking showed the Context Graph significantly improves agent accuracy, especially when the answer lies between repositories. For instance, on runtime calls, the graph helped Opus find 36.5% of known services compared to 11.1% without it. The outcome is an agent capable of answering complex questions like "What breaks if we change the billing API?" with evidence.

## Key points
- The Context Graph ingests data from Postman workspaces, GitHub repositories (OpenAPI, AsyncAPI), and New Relic telemetry.
- It builds typed entities (APIs, endpoints, deployments, etc.) and connects them using six relationship types (e.g., depends on, calls).
- The graph refreshes nightly and can be accessed via `postman init` (CLI), an MCP client, or direct HTTP API calls.
- Benchmarks across 468 repositories showed the graph improved accuracy in 18 of 21 prompt-model pairs.
- On runtime calls, Opus found 36.5% of known services with the graph versus 11.1% without it.
- The graph is most valuable when the answer exists "between repositories, services, and systems," not just within a single checkout.
- The live demo will answer four key questions: Who consumes it? Which team owns it? Where is it deployed? Is it getting traffic?

## Why it matters
Software engineers and data practitioners should care because the Context Graph solves the "access problem" of agents, allowing them to confidently manage changes across complex, multi-repository production systems.
