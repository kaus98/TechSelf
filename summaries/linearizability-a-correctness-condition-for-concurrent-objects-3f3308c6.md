---
title: "Linearizability: A Correctness Condition for Concurrent Objects"
article: "linearizability-a-correctness-condition-for-concurrent-objects-3f3308c6.md"
source: "Distributed Systems & Data Papers"
url: "https://cs.brown.edu/~mph/HerlihyW90/p463-herlihy.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:45:35+00:00"
---

# Summary: Linearizability: A Correctness Condition for Concurrent Objects

## Summary
Linearizability is a correctness condition for concurrent objects that allows high concurrency while enabling programmers to reason about them using sequential domain techniques. It posits that every operation appears to take effect instantaneously at some point between its invocation and response, allowing the meaning to be defined by pre- and post-conditions. This condition is local (per object) and nonblocking, which enhances modularity and is critical for real-time systems. The paper defines this concept, compares it to others like serializability, and presents methods for proving the correctness of implementations and reasoning about concurrent computations.

## Key points
- Linearizability is a correctness condition for concurrent objects, enabling high concurrency while maintaining sequential reasoning capabilities.
- It requires that each operation appears instantaneous between its invocation and response.
- It is a local property, meaning each individual object must be linearizable, which aids modularity.
- It is a nonblocking property, ensuring processes invoking totally-defined operations are never forced to wait.
- The paper defines linearizability formally and compares it to conditions like sequential consistency and serializability.
- It introduces techniques to reason about implementations by generalizing representation invariant and abstraction function.
- It allows reasoning about concurrent computations by transforming assertions into simpler sequential assertions.
- Examples illustrate its application to FIFO queues and registers, showing acceptable versus unacceptable histories.

## Why it matters
Software engineers and data practitioners should care because linearizability provides a simple, intuitive, and powerful framework for verifying the correctness of concurrent data structures, especially in systems requiring predictable, real-time behavior.
