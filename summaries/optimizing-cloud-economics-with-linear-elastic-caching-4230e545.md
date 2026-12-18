---
title: "Optimizing cloud economics with linear elastic caching"
article: "optimizing-cloud-economics-with-linear-elastic-caching-4230e545.md"
source: "Google Research Blog"
url: "https://research.google/blog/optimizing-cloud-economics-with-linear-elastic-caching/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:32:29+00:00"
---

# Summary: Optimizing cloud economics with linear elastic caching

## Summary
Linear elastic caching minimizes total cache cost by treating memory as a utility whose cost is linear in size and duration, framing page eviction as a ski rental problem. The approach dynamically adjusts cache size using lightweight machine learning to optimize the trade-off between memory footprint and cache misses. In production workloads on Spanner, this resulted in a 15.5% reduction in memory usage and a 5% reduction in Total Cost of Ownership (TCO), while only increasing cache misses by 5.5%.

## Key points
- The core idea is to move from fixed-sized caching to dynamic, cost-aware sizing.
- The problem is modeled after the ski rental problem: choosing between continuous "renting" (memory cost) or incurring a "buy" cost (cache miss penalty).
- The system determines the Time-To-Live (TTL) of a page using a ski rental algorithm, which is supplemented by a traditional eviction policy (like LRU) when capacity is reached.
- For production workloads (Spanner), a shallow decision tree predicts the optimal TTL based on data size, miss cost, and operation type.
- In Spanner tests, memory usage was reduced by 15.5% and TCO by ~5% compared to fixed-size caches.
- Public trace evaluations showed elastic policies consistently outperformed fixed-size caches across diverse workloads.
- The approach is particularly beneficial as the cost of memory increases relative to the cost of a cache miss.

## Why it matters
Software engineers and data practitioners working with high-performance cloud services should care because this method allows them to build systems that are both high-performing and economically efficient by avoiding static peak-load provisioning.
