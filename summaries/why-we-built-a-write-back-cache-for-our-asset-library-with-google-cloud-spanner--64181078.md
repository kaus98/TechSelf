---
title: "Why We Built a Write Back Cache for Our Asset Library with Google Cloud Spanner — Squarespace Engineering Blog"
article: "why-we-built-a-write-back-cache-for-our-asset-library-with-google-cloud-spanner--64181078.md"
source: "Squarespace Engineering"
url: "https://engineering.squarespace.com/blog/2024/why-we-built-a-write-back-cache-for-our-asset-library-with-google-cloud-spanner"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:43:45+00:00"
---

# Summary: Why We Built a Write Back Cache for Our Asset Library with Google Cloud Spanner — Squarespace Engineering Blog

## Summary
Squarespace implemented a write back cache for its Asset Library service, Alexandria, which is backed by Google Cloud Storage (GCS) to improve write performance and stability. Initially, synchronous writes to GCS caused issues like rate limiting and a long tail of latencies, which were addressed by coalescing logic. By introducing a write back cache using Google Cloud Spanner, writes are immediately confirmed to the user, and updates are flushed to GCS asynchronously, resulting in a significant reduction in average latency (to about 30%) and p99 latency (to about 10%).

## Key points
- Alexandria manages media asset records stored across GCS objects: segment files, a header file, and a trash can.
- Initial read performance was optimized by loading libraries into an in-memory cache from GCS on demand.
- Original write operations required synchronous updates to GCS objects, leading to performance bottlenecks.
- GCS imposed a one write per second rate limit per object, necessitating complex coalescing logic.
- The write back cache uses Google Cloud Spanner for fast, non-rate-limited, and highly available storage with external consistency.
- The new workflow writes updates to Spanner immediately and flushes them to GCS asynchronously, removing GCS writes from the critical path.
- The change eliminated the need for complex write-coalescing logic, improving code readability and maintainability.
- Canary testing showed the new fleet achieved an average latency of ~30% and p99 latency of ~10% compared to the old fleet.

## Why it matters
Software engineers and data practitioners working with high-throughput, latency-sensitive systems should care because this pattern effectively decouples write operations from slow persistent storage, drastically improving user experience and system reliability.
