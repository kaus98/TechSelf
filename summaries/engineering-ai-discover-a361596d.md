---
title: "Engineering AI Discover"
article: "engineering-ai-discover-a361596d.md"
source: "Netflix TechBlog"
url: "https://netflixtechblog.com/engineering-ai-discover-e244944cdc38?source=rss----2615bd06b42e---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:04:32+00:00"
---

# Summary: Engineering AI Discover

## Summary
Netflix introduced AI Discover, a new tab in its TV app that moves beyond silent ranking to steerable discovery, allowing members to select themes and narrow down viewing options. The system uses a new intelligence layer—an agent harness—to decide how to combine Large Language Models (LLMs) with existing recommendation systems for each request. This architecture addresses challenges like maintaining speed, reliability, and safety while integrating generative AI into a product designed without it. The outcome is a more interactive and governed discovery experience that balances the power of LLMs with the reliability of established Netflix systems.

## Key points
- AI Discover enables steerable discovery, allowing members to pick themes (e.g., "Quick Watches") and refine results.
- The core is the intelligence layer/agent harness, which plans and executes requests by combining LLMs and recommendation systems.
- The system is built around seven challenges, including keeping recommendations grounded in the catalog and handling slow, unpredictable LLMs.
- The architecture features a **controller** (which plans and validates the request) and an **executor** (which runs the plan).
- A "plan" is a graph of approved steps, and a "capability" is a named unit of work (e.g., retrieval, ranking, generation).
- Key decisions include planning first, then executing, and ensuring the system is model and capability agnostic for easy swapping.
- Page generation is made asynchronous to handle richer, multi-step responses without sacrificing perceived speed.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a robust, governed pattern for integrating generative AI into high-stakes, latency-sensitive production systems. It demonstrates how to move beyond simple LLM calls to full agentic orchestration while maintaining control and reliability.
