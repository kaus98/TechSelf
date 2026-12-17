---
title: "Scaling Exact COUNT(DISTINCT) for High-Cardinality Non-Rollup Metrics in Distributed Data Pipelines"
article: "scaling-exact-count-distinct-for-high-cardinality-non-rollup-metrics-in-distribu-7a607aa0.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/scaling-exact-count/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:10:44+00:00"
---

# Summary: Scaling Exact COUNT(DISTINCT) for High-Cardinality Non-Rollup Metrics in Distributed Data Pipelines

## Summary
Uber needed an exact count for high-cardinality, non-rollup metrics, such as quarterly active users, which at scale required tracking over 3.6 billion unique identifiers. The standard RoaringBitmap approach failed deterministically due to JVM memory limits when serialized into a single array (around 2 GB). The solution involved a chunked aggregation buffer strategy, partitioning the bitmap across a map keyed on the top 16 bits of the hashed identifier. This strategy increased the safe cardinality threshold from ~179 million to ~11.7 trillion, reducing two-year backfill time by 65% and eliminating OOM failures.

## Key points
- **Problem:** Computing exact `COUNT(DISTINCT)` for non-rollup metrics (e.g., MAU) at high cardinality (3.6 billion UUIDs quarterly).
- **Constraint:** JVM limits single array size to $\text{Integer.MAX\_VALUE}$ ($\approx 2 \text{ GB}$).
- **Solution:** Chunked aggregation buffer strategy: using a `Map<Integer, Roaring64Bitmap>` to partition the bitmap.
- **Hashing:** Utilizes `xxHash64` to map UUIDs to 64-bit integers, routing them based on the top 16 bits (`chunkId = (int)(hash >>> 48)`).
- **Scalability:** 16-bit partitioning yields 65,536 chunks, averaging 55,000 values per chunk, effectively eliminating the 2 GB constraint.
- **Execution:** Eliminates shared state between jobs (unlike Bitmap-32), allowing concurrent backfill execution.
- **Final Output:** The `terminate()` function aggregates cardinalities directly, returning a constant 8-byte long, avoiding final serialization OOM risk.
- **Migration:** Implemented a self-describing magic number (0xDEADBEEF) router for seamless integration with legacy Bitmap-32 and monolithic Bitmap-64 pipelines.

## Why it matters
Software engineers and data practitioners running JVM-based pipelines on frameworks like Apache Hive™ or Spark*™* that compute exact distinct counts at scale should care because this solution provides a generalizable pattern to overcome the hard 2 GB memory barrier.
