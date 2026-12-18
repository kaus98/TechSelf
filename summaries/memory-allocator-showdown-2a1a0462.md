---
title: "Memory allocator showdown"
article: "memory-allocator-showdown-2a1a0462.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/memory-allocator-showdown/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:30:31+00:00"
---

# Summary: Memory allocator showdown

## Summary
OCaml's new *best-fit* memory allocator shows a clear performance advantage over the default *next-fit* allocator when comparing time and memory usage. While best-fit can run slightly slower in raw time benchmarks (e.g., 0m36.115s vs 0m34.282s for 50000 runs), it significantly reduces memory fragmentation, leading to lower memory consumption. By analyzing the trade-off curve across varying `space_overhead` settings, best-fit consistently outperforms next-fit across both time and space optimization goals.

## Key points
- OCaml version 4.10 introduced the *best-fit* allocator alongside the existing *next-fit* allocator.
- A direct benchmark showed best-fit running slightly slower (0m36.115s) than next-fit (0m34.282s) for 50000 iterations.
- Best-fit reduces fragmentation by packing allocations more tightly, leading to lower memory usage.
- Performance in a GC'd language is described by a curve of (space, time) pairs, adjustable via the `space_overhead` parameter.
- The full curve analysis shows best-fit beats next-fit regardless of whether time or space is prioritized.
- RSS (Resident Set Size) measurement, rather than `top_heap_size`, is preferred for measuring memory use because it captures actual physical RAM.
- Next-fit tends to use all allocated memory, whereas best-fit fits allocations into holes, resulting in lower RSS.
- The performance curve is modeled as $H = 1/(t-a) \cdot b + c$, where $a$ is minimum time, $c$ is minimum space, and $b$ defines the curve shape.

## Why it matters
Software engineers and data practitioners using OCaml should care because switching to best-fit generally makes their applications faster and smaller. The detailed analysis provides a rigorous framework for understanding and optimizing the time/space trade-off in garbage-collected systems.
