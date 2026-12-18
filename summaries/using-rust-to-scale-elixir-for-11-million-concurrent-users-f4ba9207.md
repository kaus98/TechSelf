---
title: "Using Rust to Scale Elixir for 11 Million Concurrent Users"
article: "using-rust-to-scale-elixir-for-11-million-concurrent-users-f4ba9207.md"
source: "Discord Engineering"
url: "https://discord.com/blog/using-rust-to-scale-elixir-for-11-million-concurrent-users"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:48:10+00:00"
---

# Summary: Using Rust to Scale Elixir for 11 Million Concurrent Users

## Summary
Discord improved its real-time Member List infrastructure by designing a high-performance data structure to handle updates for visible portions of large lists. After evaluating native Elixir structures (MapSet, List, ordsets), the team developed a custom Skip List-like structure, and subsequently implemented it in Rust via a NIF. This Rust-backed SortedSet achieved exceptional performance, with worst-case insertion times dropping to 3.68$\mu$s for sets up to 1,000,000 items, leading to overall performance improvements across all Discord guilds.

## Key points
- The goal was to handle hundreds of thousands of entries in a sorted, mutable data structure for the Member List.
- Initial candidates included Elixir's `MapSet` (lacked ordering guarantees) and custom `List` wrappers (slow insertion, especially at the end).
- Erlang's `ordsets` were tested, showing a worst-case insertion time of 27,000$\mu$s at 250,000 items.
- The first custom structure was a list of small `ordsets` (Skip List concept), reducing end-insertion time to 5,000$\mu$s.
- The second iteration introduced dynamic Cell splitting to mitigate cascading operations, achieving a worst-case insertion time of 4$\mu$s at 250,000 items.
- The final solution involved implementing this structure in Rust and exposing it as a NIF using the `Rustler` project.
- Benchmarks showed Rust-backed insertions ranging from 0.61$\mu$s (best case) to 3.68$\mu$s (worst case) for 1,000,000 items.
- The final Rust-backed `SortedSet` powers every Discord guild, improving performance without increasing memory pressure.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a powerful pattern of pairing high-level, concurrent functional languages (Elixir) with low-level, high-performance systems languages (Rust) via NIFs to solve demanding scaling problems.
