---
title: "Scaling and benchmarking a critical message bus using a new indexing strategy"
article: "scaling-and-benchmarking-a-critical-message-bus-using-a-new-indexing-strategy-39b1c476.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/scaling-and-benchmarking-a-critical-message-bus/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:10:31+00:00"
---

# Summary: Scaling and benchmarking a critical message bus using a new indexing strategy

## Summary
The article details optimizations applied to Aria, an internal messaging framework processing terabytes of data daily, focusing on improving message subset retrieval for clients. The optimizations involved introducing topic partition indexing for faster tip recovery and implementing an adaptive splitting algorithm for efficient initial recovery. These changes resulted in a 30% decrease in CPU usage during production workloads, significantly improving how clients can read specific message subsets.

## Key points
- Aria processes multiple terabytes of data daily and uses a hierarchical topic namespace for message organization.
- Tip recovery involves retrieving recent messages from an in-memory ring buffer, which was previously bottlenecked by linear stream filtering.
- The new indexing strategy creates an index for each topic partition (topics sharing a two-segment prefix), enabling efficient retrieval via n-way merge of indexes using a min-heap.
- An index for each topic partition is stored using a shared pool of blocks (1024 entries per block) to dynamically manage memory usage, avoiding worst-case sizing.
- Initial recovery (reading historical messages) was slow, with one incident taking over 13 minutes due to inefficient data reading/filtering.
- The adaptive splitting algorithm intelligently divides messages into subtree stores based on topic message volume, rather than a fixed heuristic.
- The final algorithm combines a greedy clustering approach with binary search to balance store size and topic isolation.

## Why it matters
Software engineers and data practitioners working with high-throughput messaging systems should care because these techniques provide proven methods for scaling read performance, reducing CPU overhead, and ensuring fast historical data retrieval.
