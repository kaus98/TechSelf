---
title: "Benchmarking Coding Agents on Real API Integration Tasks"
article: "benchmarking-coding-agents-on-real-api-integration-tasks-77df3e2c.md"
source: "Postman Blog"
url: "https://blog.postman.com/benchmarking-coding-agents-on-real-api-integration-tasks/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:33:55+00:00"
---

# Summary: Benchmarking Coding Agents on Real API Integration Tasks

## Summary
This benchmark evaluates coding agents' ability to write working integrations against real APIs, measuring both accuracy and cost across 472 APIs. Across all APIs, the Orbit setup achieved 0.817 accuracy at a cost of $0.11 per task, slightly beating the Web search setup's 0.807 accuracy at $0.37. The key finding is that while Web search excels on popular APIs (0.881 accuracy), Orbit maintains a significant cost advantage, especially on long-tail APIs where it is also more accurate.

## Key points
- The benchmark tested coding agents against 472 APIs from 441 publishers, categorized into 202 popular and 270 long-tail APIs.
- The evaluation compares two setups: Orbit (using structured retrieval) vs. Web search (using built-in web tools).
- Accuracy is measured by an LLM judge (Claude Opus 5) against a fixed 5-part rubric (20 points each).
- Orbit maintained a consistent cost of $0.11 per task, while Web search cost rose to $0.45 on long-tail APIs.
- On the full dataset, Orbit was cheaper by about 3.5x, with accuracy being statistically tied.
- On long-tail APIs, Orbit was significantly better (0.802 vs 0.752) and about 4x cheaper.
- On popular APIs, Web search was more accurate (0.881 vs 0.838) but still 2.5x more expensive.
- Tasks were averaged over 4 runs, with time limits (10 minutes) counting as a score of 0.

## Why it matters
Software engineers and data practitioners should care because this data provides a practical comparison of agent performance, showing that structured indexing (Orbit) offers superior cost efficiency, particularly when dealing with less common or specialized APIs.
