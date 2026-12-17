---
title: "How recurring network maintenance exposed 6 bugs"
article: "how-recurring-network-maintenance-exposed-6-bugs-24c5143e.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/how-recurring-network-maintenance-exposed-6-bugs/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:27:09+00:00"
---

# Summary: How recurring network maintenance exposed 6 bugs

## Summary
Recurring network maintenance exposed six critical bugs within Jane Street's infrastructure, leading to process segfaults, socket leaks, and connection surges. The investigation revealed issues across glibc, the OCaml networking stack, Async, the Kafka client, and a job runner. These bugs were interconnected, with one crash exposing a leak, and fixing the leak revealing the subsequent connection surge, ultimately demonstrating the resilience challenges during network partitions.

## Key points
- **glibc Bug:** An eleven-year-old issue where failed resolver re-initialization leaves the DNS resolver in a state that causes a segfault on the next lookup.
- **Socket Leak:** The OCaml socket library leaks a UDP socket when `bind` fails under ephemeral-port pressure.
- **Async Regression:** A fourteen-year-old bug in `Tcp.connect_sock` means timeouts fail to cover DNS resolution, causing connection attempts to hang indefinitely.
- **Kafka Client Issue 1:** The Kafka client's request retry loop times out without aborting the underlying attempt.
- **Kafka Client Issue 2:** Bootstrapping logic can duplicate concurrent lookups when clients perform independent DNS lookups for the same broker endpoint.
- **Job Runner Issue:** A migration silently reduced the file-descriptor limit overrides by a factor of eight.
- **Interdependency:** The bugs were found sequentially: crash $\rightarrow$ leak $\rightarrow$ connection surge.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how seemingly isolated bugs across different layers (OS, language runtime, application logic) can combine to cause catastrophic failures during expected operational events like network maintenance.
