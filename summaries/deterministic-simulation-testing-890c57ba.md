---
title: "Deterministic Simulation Testing"
article: "deterministic-simulation-testing-890c57ba.md"
source: "Martin Fowler"
url: "https://martinfowler.com/articles/deterministic-simulation-testing.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:56:20+00:00"
---

# Summary: Deterministic Simulation Testing

## Summary
Deterministic simulation testing solves the reproducibility problem inherent in testing distributed systems, where partial failures and live traffic cause different execution traces across runs. This technique replaces real components (clocks, networks, storage) with simulated ones driven by a single-threaded loop, allowing for reproducible simulation of both hard failures and routine slowdowns. Using a quorum key-value store as an example, this method ensures that every test execution yields the exact same sequence of events, which is crucial for reliably catching subtle bugs.

## Key points
- Replaces real clocks, networks, and storage with simulated components driven by a single-threaded execution loop.
- Allows simulating both hard failures and routine slowdowns (e.g., latency spikes).
- Makes every execution reproducible, addressing the nondeterminism problem.
- The technique is explained using a quorum key-value store as a running example.
- Code examples are provided from Tickloom, a Java implementation of the approach.
- Nondeterminism arises from unseeded fault schedules and execution nondeterminism.
- Major sources of nondeterminism include system clock, thread scheduling, network timing, and disk timing.
- Chaos engineering focuses on resilience, while correctness checking (like Jepsen) focuses on client-visible semantics.

## Why it matters
Software engineers and data practitioners working with distributed systems should care because this method provides the necessary control to reliably reproduce elusive bugs caused by unpredictable interactions, moving testing beyond mere availability checks to guaranteed correctness.
