---
title: "Canva Adds Adaptive Backpressure to Queue Workers to Limit Dependency Overload"
article: "canva-adds-adaptive-backpressure-to-queue-workers-to-limit-dependency-overload-644078cc.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/canva-worker-backpressure/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:44:51+00:00"
---

# Summary: Canva Adds Adaptive Backpressure to Queue Workers to Limit Dependency Overload

## Summary
Canva introduced Worker Backpressure, a mechanism integrated into its shared queue library that dynamically adjusts queue worker concurrency based on processing failures to limit dependency overload. This feedback loop maintains a backoff factor between 0.0 (full speed) and 1.0 (fully backed-off) when the failure rate exceeds a set point. During a 32.5-hour sustained overload, the system processed 63.3 million messages while only 22 reached the Dead Letter Queue (DLQ).

## Key points
- Worker Backpressure dynamically adjusts queue worker concurrency based on processing failures.
- It operates as a local feedback loop, reducing concurrency when the failure rate exceeds a configured set point.
- The backoff factor ranges from 0.0 (full speed) to 1.0 (fully backed-off).
- It is integrated into Canva's shared queue library and requires no external coordinator.
- The implementation adds two arithmetic operations to the runtime path: updating the backoff factor and scaling requested concurrency.
- During a 32.5-hour incident, 63.3 million messages completed with 1.8 million processing attempts failing.
- It complements strategies like AWS SDK adaptive retry mode by operating at the worker concurrency level.
- The mechanism differs from Netflix's library (latency/timeouts based) and Cloudflare Queues (backlog/failed invocation rates).

## Why it matters
Software engineers and data practitioners building asynchronous systems should care because this mechanism provides a robust, self-regulating way to prevent cascading failures when downstream services become unhealthy.
