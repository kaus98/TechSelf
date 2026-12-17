---
title: "Translations at Scale: Memory Optimization Techniques That Kept Uber's P99 Under 1ms"
article: "translations-at-scale-memory-optimization-techniques-that-kept-uber-s-p99-under--857aa780.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/translations-at-scale/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:30:38+00:00"
---

# Summary: Translations at Scale: Memory Optimization Techniques That Kept Uber's P99 Under 1ms

## Summary
Uber's translation service, which handles millions of translations per second, optimized its resource usage by tackling high object creation and memory consumption. The key optimizations involved switching from `sync.Map` to a simple map with `RwMutex` and implementing a hybrid in-memory/disk storage solution. These changes resulted in a significant reduction in CPU usage (over 30% improvement) and memory consumption, ultimately keeping the P99 latency under 1ms.

## Key points
- Initial issue: Translation service consumed over 20% of CPU due to high garbage collection (GC) from object creation in the original `sync.Map` implementation.
- Optimization 1: Switched from `sync.Map` to `map[string]string` with `RwMutex`, reducing object creation per translation from 4 objects.
- Optimization 2: Implemented a hybrid storage solution, keeping all keys in memory while storing values on disk.
- Memory reduction achieved by using 6-byte integer keys (hash codes) instead of full string keys, reducing memory to about 5% of the original size.
- Sharding was implemented using 1 byte of the hash code, creating 256 shards, each with its own `RWMutex`.
- A time-based Global LRU policy was used for in-memory eviction, supplemented by a background goroutine to reduce CPU overhead from time retrieval.
- Disk storage uses 11 bytes per entry (2 bytes for index, 3 bytes for disk offset), with CompressedOffsets allowing for 128MB per shard.
- Metrics showed memory dropping from ~2.7GB to ~750MB, with a high global hit rate (over 99.9%) and P99 latency for misses under 100 µs.

## Why it matters
Software engineers and data practitioners working on high-throughput, low-latency services should care because these techniques provide a blueprint for drastically reducing GC overhead and memory footprint in large-scale systems.
