---
title: "Fragments: December 15"
article: "fragments-december-15-bedfa820.md"
source: "Martin Fowler"
url: "https://martinfowler.com/fragments/2026-12-15.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:09:12+00:00"
---

# Summary: Fragments: December 15

## Summary
The Thoughtworks Future of Software Development Retreat highlighted key observations on agentic engineering, noting that while ROI examples exist (like Bayer's pre-clinical trials), agents are still maturing beyond simple data extraction to complex task execution. Key challenges involve agent accuracy, provenance tracking, and the increasing complexity of integration, which can account for 60% of cycle time. The outcome suggests a move toward smaller, composable services over monolithic systems, while acknowledging the need to balance building versus buying software to retain organizational knowledge.

## Key points
- Agents are being used to gather information from unstructured data, with a pattern of using computational techniques first, then layering inferential tools.
- A marketing campaign optimization example showed agents investigating options and setting up activities across multiple web environments.
- Chatbots are becoming more effective but less responsive, partly due to the dozen or more guardrail calls required per query.
- Agents provide flexible data access but lack the accuracy of computational tools, often failing to provide data provenance.
- Integration is critical, with one participant finding 60% of cycle time due to integration issues, leading to the phrase "integration is where design happens."
- Data contracts are useful, but concerns remain about missing implicit expectations, which AI tools can help test.
- The general view favors many small, composable services (like Unix pipelines) over simplifying to fewer, larger applications.
- Security is a major concern, with zero-trust architecture and proactive security thinking showing better resilience against LLM-fueled cyber-attacks.

## Why it matters
Software engineers and data practitioners should care because these trends dictate architectural decisions—whether to build, buy, or integrate—and how to structure systems to manage the inherent inaccuracies and integration complexities of agentic AI.
