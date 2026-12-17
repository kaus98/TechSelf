---
title: "Zalando Engineering Blog - From Homegrown to Flink: Migrating a Stateful Ad Event Join at Scale"
article: "zalando-engineering-blog-from-homegrown-to-flink-migrating-a-stateful-ad-event-j-c64d6dc9.md"
source: "Zalando Engineering"
url: "https://engineering.zalando.com/posts/2026/07/migrating-ad-event-processing-to-flink.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:46:46+00:00"
---

# Summary: Zalando Engineering Blog - From Homegrown to Flink: Migrating a Stateful Ad Event Join at Scale

## Summary
Zalando migrated its critical, near-real-time stateful ad event join from a homegrown Java application to Apache Flink to overcome scalability and state management limitations. The migration involved moving from a basic in-memory cache to a Flink architecture utilizing RocksDB for state backend and incremental checkpointing. By implementing a custom `KeyedCoProcessFunction` instead of the standard Interval Join, the system achieved significant resource efficiency, reducing resource usage for the join operator from 30-60% CPU to 15% CPU while increasing the event match rate by 0.5%.

## Key points
- **Homegrown Solution:** Distributed Java application consuming Kinesis/Nakadi, using in-memory cache for bid events, limited by lack of clean partitioning and checkpointing.
- **Flink Implementation:** Utilizes RocksDB state backend with incremental 3-minute checkpoints for safe autoscaling recovery.
- **Two-Way State Join:** Buffers state for both bid and interaction events, improving match rate by 0.5% over the original system.
- **Interval Join Drawback:** Initial Flink attempt showed high resource usage, with 15-30% CPU dedicated to seek operations due to per-element disk seeks.
- **KeyedCoProcessFunction:** Custom logic solved the seek overhead by enabling direct point lookups in RocksDB, eliminating iterator/seek overhead.
- **Resource Improvement:** KeyedCoProcessFunction reduced join operator CPU usage from 30-60% to 15% (for the operator alone).
- **RocksDB Tuning:** Further optimization involved tuning settings like `writebuffer.count` and enabling async compaction/range delete to stabilize state size post-rescale.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how selecting the correct low-level primitive (KeyedCoProcessFunction over Interval Join) within a robust framework (Flink) is crucial for achieving optimal performance at massive scale.
