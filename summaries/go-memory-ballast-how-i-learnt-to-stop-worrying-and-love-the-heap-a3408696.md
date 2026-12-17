---
title: "Go memory ballast: How I learnt to stop worrying and love the heap"
article: "go-memory-ballast-how-i-learnt-to-stop-worrying-and-love-the-heap-a3408696.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2019/04/10/go-memory-ballast-how-i-learnt-to-stop-worrying-and-love-the-heap/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:15:38+00:00"
---

# Summary: Go memory ballast: How I learnt to stop worrying and love the heap

## Summary
The article details how a small change in a Go application, Visage, significantly improved performance by managing garbage collection (GC) frequency. By allocating a large 10 GiB byte array as "ballast," the GC trigger point was delayed from doubling the live heap size to reaching 20 GiB. This resulted in a $\sim$99% reduction in GC cycles, leading to a $\sim$30% reduction in CPU utilization and a $\sim$45% reduction in 99th percentile API latency during peak load.

## Key points
- Visage is a Go API frontend service handling external traffic, prone to "refresh storms" causing massive traffic spikes.
- The application was observed spending 30% of CPU cycles on GC, triggering $\sim$8–10 times per second at steady state.
- The Go GC uses a pacer, by default triggering a cycle when the heap size doubles (controlled by `GOGC`).
- Ballast is achieved by pre-allocating a large memory chunk (e.g., 10 GiB) that remains referenced (live memory).
- The ballast increases the base heap size, delaying the next GC trigger until the heap reaches $2 \times (\text{Ballast} + \text{Live Memory})$.
- Using a byte array for ballast ensures the entire object is marked in $O(1)$ time.
- The change reduced GC cycles by $\sim$99% and lowered CPU utilization by $\sim$30% per host.
- This approach was preferred over tuning `GOGC` because basing the trigger on total memory used is simpler than reasoning about live memory growth rate.

## Why it matters
Software engineers and data practitioners working with high-throughput Go services should care because this technique offers a simple, effective way to stabilize performance and reduce operational costs during unpredictable traffic spikes.
