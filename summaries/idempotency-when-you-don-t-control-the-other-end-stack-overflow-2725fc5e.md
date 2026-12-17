---
title: "Idempotency when you don't control the other end - Stack Overflow"
article: "idempotency-when-you-don-t-control-the-other-end-stack-overflow-2725fc5e.md"
source: "Stack Overflow Engineering"
url: "https://stackoverflow.blog/2026/11/24/idempotency-when-you-don-t-control-the-other-end/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:34:34+00:00"
---

# Summary: Idempotency when you don't control the other end - Stack Overflow

## Summary
When a caller cannot control the API they are interacting with, timeouts create ambiguity regarding whether a request succeeded or failed, leading to potential duplicate entries upon retry. The three common workarounds—lookup, pre-write check, and post-write cleanup—each have inherent weaknesses related to data uniqueness, timing, or operational overhead. The most robust solution is for the service provider to implement true idempotency, but if that is unavailable, using a unique reference field on the caller side provides a simpler, highly effective safety net.

## Key points
- The problem arises when the caller times out waiting for a response from a service provider, leaving the caller guessing if the request succeeded or failed.
- The lookup workaround is flawed because a matching document number might belong to a different entity (e.g., another supplier's invoice).
- The pre-write check is vulnerable to timing issues, where the retry occurs before the initial write has fully committed or indexed.
- The post-write cleanup requires a subsequent job to reconcile duplicates, which introduces a time lag during which the duplicate exists in the books.
- The ideal solution involves the provider storing an `Idempotency-Key` to return the original response upon retry.
- A simpler fallback is to require the caller to provide a unique reference field, and the provider rejects duplicates with a 409 status code.
- Providers must correctly define what constitutes the "same request" and how long the key remains valid.

## Why it matters
Software engineers and data practitioners integrating with third-party APIs must understand these failure modes to implement resilient retry logic. Adopting the right strategy ensures data integrity and prevents silent corruption of records during network instability.
