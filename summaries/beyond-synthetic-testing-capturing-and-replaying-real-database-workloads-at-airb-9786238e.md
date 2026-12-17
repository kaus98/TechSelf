---
title: "Beyond synthetic testing: Capturing and replaying real database workloads at Airbnb"
article: "beyond-synthetic-testing-capturing-and-replaying-real-database-workloads-at-airb-9786238e.md"
source: "Airbnb Engineering (Medium)"
url: "https://medium.com/airbnb-engineering/beyond-synthetic-testing-capturing-and-replaying-real-database-workloads-at-airbnb-cea7ee9b1ab2?source=rss----53c7c27702d5---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:34:35+00:00"
---

# Summary: Beyond synthetic testing: Capturing and replaying real database workloads at Airbnb

## Summary
Airbnb built a comprehensive database traffic capture and replay system to address challenges in operating large-scale MySQL-compatible databases. The system captures production traffic, processes it into replayable datasets, and allows it to be replayed against target databases for various tests. This enables load testing to right-size clusters, verifies query compatibility across upgrades, and facilitates detailed performance debugging by replaying complete, context-rich workloads.

## Key points
- The system captures traffic by leveraging ProxySQL, an open-source proxy sitting between applications and databases.
- It consists of three components: Log Mover (collects logs from ProxySQL), Log Processor (transforms logs), and Log Replayer (executes tests).
- The Log Processor parses, groups, and orders binary query logs, then buckets them by five-minute timestamps.
- A crucial transformation is query rewriting, which explicitly includes `last_insert_id` in `INSERT` statements to ensure consistent behavior across different database versions.
- The Log Replayer offers two modes: "Replay only" (for load testing/capacity planning) and "Replay and compare" (for compatibility testing).
- The Replay Task Scheduler ensures concurrency and pacing by assigning a shared "expected start time" to batches of tasks.
- Replay Task Workers execute queries in order, spacing them according to original timestamps and a configurable speed factor.

## Why it matters
Software engineers and data practitioners working with large-scale relational databases should care because this system provides the necessary infrastructure to move beyond synthetic testing and validate production behavior accurately before deploying changes.
