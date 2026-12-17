---
title: "How I Taught an AI to Read My Logs"
article: "how-i-taught-an-ai-to-read-my-logs-8bb3c2d3.md"
source: "Expedia Group Tech Blog"
url: "https://medium.com/expedia-group-tech/how-i-taught-an-ai-to-read-my-logs-9c04f1cfa750?source=rss----38998a53046f---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:24:22+00:00"
---

# Summary: How I Taught an AI to Read My Logs

## Summary
The article details how an AI system was implemented to automate the complex process of reading and interpreting Spark execution plans, moving beyond relying solely on configuration assumptions. This AI performs two main functions: post-job cost analysis and live-job monitoring/dry runs. By automatically correlating plan details with table metadata, the system has achieved significant results, such as dropping daily compute costs by over 90% on certain pipelines and catching subtle data integrity issues. This automation transforms troubleshooting from a manual, error-prone guessing game into a repeatable, rapid diagnostic process.

## Key points
- The AI's initial concrete success came from migrating tables to Apache Iceberg V3, where daily compute costs dropped by over 90%.
- The system performs **cost-analysis** by reading post-job plans, checking stage summaries (shuffle/spill volumes) and executor summaries (peak memory).
- Key diagnostic capabilities include distinguishing between skipped vs. wasted stages, differentiating near-capacity vs. active spilling, and detecting full-scan `MERGE INTO` operations.
- The AI checks metadata via Trino MCP to identify stale tables by querying Iceberg snapshot history, rather than just assuming table health.
- A **lowcode deployment skill** reads the plan *while* the job runs, enabling live dry runs before production commits.
- This live monitoring allows for immediate recovery procedure selection based on actual job traces (e.g., corrupted metadata state).
- The core shift is the AI's willingness to read the *actual plan* instead of just trusting the *configuration*.

## Why it matters
Software engineers and data practitioners should care because this AI automates the most difficult, time-consuming aspect of data pipeline maintenance—interpreting execution plans—leading to faster debugging and significant cost savings.
