---
title: "Not Just I/O: Using Async/Await for Computational Scheduling"
article: "not-just-i-o-using-async-await-for-computational-scheduling-b5d0140c.md"
source: "InfoQ"
url: "https://www.infoq.com/presentations/async-rust-polars/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:55:45+00:00"
---

# Summary: Not Just I/O: Using Async/Await for Computational Scheduling

## Summary
Orson Peters details how Polars utilizes async/await not just for I/O, but critically for CPU-intensive workloads by employing custom user-space scheduling primitives. The system isolates CPU and I/O into distinct executors and uses morsel-driven parallelism with LIFO task queues to boost cache locality. This approach allows for predictable, high-throughput data processing, demonstrating the power of using async/await for computation.

## Key points
- Polars isolates CPU and I/O into two distinct executors.
- Custom user-space scheduling primitives are implemented.
- Morsel-driven parallelism with LIFO task queues maximizes cache locality.
- Async/await in Rust relies on the `Future` trait, the `Waker` type, and `async fn` syntax.
- The `Future` trait's `poll` method returns readiness status (ready, pending) and accepts a `Waker`.
- The `async fn` syntax compiles down to a state machine that abstracts away complex state management.
- Executors typically provide a `spawn` function that returns a `JoinHandle` (which is itself a `Future`).
- Key primitives include channels (one-shot, etc.), WaitGroups, and JoinSets for concurrent control.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how async/await can be leveraged for heavy computation, moving beyond its common association with network latency hiding. It provides a blueprint for building highly performant, concurrent systems.
