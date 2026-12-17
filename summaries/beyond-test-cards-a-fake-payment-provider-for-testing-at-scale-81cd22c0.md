---
title: "Beyond Test Cards: A Fake Payment Provider for Testing at Scale"
article: "beyond-test-cards-a-fake-payment-provider-for-testing-at-scale-81cd22c0.md"
source: "Lyft Engineering"
url: "https://eng.lyft.com/beyond-test-cards-a-fake-payment-provider-for-testing-at-scale-c69dddadb115?source=rss----25cd379abb8---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:34:45+00:00"
---

# Summary: Beyond Test Cards: A Fake Payment Provider for Testing at Scale

## Summary
Lyft built a custom Fake Payment Provider to overcome the limitations of standard processor test cards, which typically only simulate all-success or all-failure payment flows. This provider allows engineers to simulate complex, real-world scenarios on demand, such as partial failures or pending responses, while running safely in production. The outcome is the ability to rigorously test retry and fallback logic across various payment paths without relying on external processor sandboxes.

## Key points
- The Fake Payment Provider simulates any processor behavior on demand and runs safely in production.
- It addresses the inadequacy of standard test cards for complex rideshare flows (e.g., success on auth, failure on capture, success on fallback).
- The architecture is built behind a single provider interface, allowing the fake to produce outcomes understood by Lyft's platform.
- State persistence is managed by embedding the scenario behavior within the payment token (LVT/HVT).
- Scenario modeling is defined as a dictionary mapping actions to an `ActionSpec`, which dictates success, delay, and error details.
- Success is determined by a predicate (e.g., `ACTION_SUCCESS`, `ACTION_FAILURE`, `ACTION_CHAOS`), not just a boolean flag.
- The system supports recursive retry mechanisms by allowing an `ActionSpec` to carry a map of other `ActionSpec`s keyed by attempt number.
- Access control ensures the fake provider is only a candidate for internal "simulatedusers" via routing rules.

## Why it matters
Software engineers and data practitioners working on payment processing, fintech, or high-volume systems should care because this solution provides deterministic control over external dependencies, enabling comprehensive testing of critical failure modes that are otherwise difficult to exercise.
