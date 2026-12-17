---
title: "From Batch to Streaming: Reusing a Migration Methodology at Meta Scale"
article: "from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale-127a09bc.md"
source: "Meta Engineering"
url: "https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:11:19+00:00"
---

# Summary: From Batch to Streaming: Reusing a Migration Methodology at Meta Scale

## Summary
Meta successfully reused its migration methodology from a batch data ingestion system to a real-time ads ranking data pipeline, adapting it for the unique challenges of streaming workloads. Key components reused included a clear migration lifecycle (shadow, reverse shadow, cleanup) and automation tools, while new designs were needed for continuous data comparison and clean cutover. The outcome was the successful migration of hundreds of live pipelines to a local storage-based system, ensuring zero disruption to the ads ranking functionality.

## Key points
- The original methodology involved giving every job a clear migration lifecycle, defining objective success criteria, and testing jobs side-by-side.
- The migration moved state from a remote database (ZippyDB) to local disk storage using RocksDB for high locality in real-time pipelines on XStream.
- Five key differences from batch migrations include the lack of a finish line, slight result discrepancies between pipelines, pipeline warm-up time, complex health checks, and diverse pipeline types.
- The three phases are Shadow (copy runs alongside original), Reverse Shadow (roles swap), and Cleanup (original is retired).
- The "Clean Cutover" design uses a fixed cutover time (based on event time) to ensure every result is owned by exactly one pipeline or both (for safety).
- Capacity planning was done in batches, grouping pipelines by type and required history (from one week to one month).
- Automation relies on a command-line tool for stage changes and a dashboard for a shared view of pipeline health.

## Why it matters
Software engineers and data practitioners, especially those dealing with high-throughput, stateful streaming systems, should care because this demonstrates a proven, reusable framework for complex migrations. It provides concrete patterns for handling the inherent difficulties of continuous data comparison and seamless handover in real-time environments.
