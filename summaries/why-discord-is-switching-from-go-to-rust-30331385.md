---
title: "Why Discord is switching from Go to Rust"
article: "why-discord-is-switching-from-go-to-rust-30331385.md"
source: "Discord Engineering"
url: "https://discord.com/blog/why-discord-is-switching-from-go-to-rust"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:53:56+00:00"
---

# Summary: Why Discord is switching from Go to Rust

## Summary
Discord switched its "Read States" service from Go to Rust to address persistent latency spikes caused by Go's memory model and garbage collector (GC). The service, which tracks read status for billions of states, initially suffered from spikes every two minutes due to GC scans of the large LRU cache. The Rust implementation eliminated these spikes, and even with basic optimizations, it outperformed the hand-tuned Go version across latency, CPU, and memory metrics.

## Key points
- The Read States service tracks read status for billions of User/Channel combinations and is in the hot path of Discord.
- The Go implementation suffered from latency spikes every $\sim$2 minutes due to mandatory GC runs scanning the entire LRU cache.
- Initial tuning involved adjusting GC Percent and partitioning the LRU cache, but a trade-off resulted in higher 99th latency.
- Rust's memory management immediately frees memory upon eviction, eliminating the GC-related latency spikes.
- The Rust rewrite immediately matched Go's performance without deep optimization, and subsequent tuning allowed it to beat Go on all metrics.
- Optimizations in Rust included using `BTreeMap` over `HashMap` and reducing memory copies.
- After launch, the cache capacity was raised to 8 million Read States, resulting in average times in microseconds.
- The Rust ecosystem is evolving rapidly, exemplified by CPU benefits gained by upgrading the `tokio` async runtime.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a real-world, high-scale migration where Rust provided immediate, measurable performance gains over Go, proving its viability for critical, latency-sensitive services.
