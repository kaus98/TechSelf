---
title: "Worker Backpressure (Part 1) - Canva Engineering Blog"
article: "worker-backpressure-part-1-canva-engineering-blog-a565bfb6.md"
source: "Canva Developers Blog (Engineering)"
url: "https://www.canva.dev/blog/engineering/worker-backpressure-part-1-how-we-taught-our-queue-workers-to-slow-down/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:43:55+00:00"
---

# Summary: Worker Backpressure (Part 1) - Canva Engineering Blog

## Summary
Canva implemented "Worker Backpressure," a self-regulating mechanism for queue workers that automatically slows down when downstream dependencies fail and speeds up upon recovery. During a major cloud-provider outage, this system kept the Dead Letter Queue (DLQ) quiet and maintained service reliability by throttling workers instead of letting them aggressively consume failing resources. The design uses a local feedback loop to adjust worker concurrency based on observed error rates, successfully mitigating both intermittent spikes and sustained overload incidents.

## Key points
- Worker Backpressure is a mechanism built into Canva's `queue` library that allows workers to adjust their processing speed autonomously.
- It operates as a feedback loop, tracking success/failure outcomes to regulate worker concurrency (how many messages are processed at once).
- The system includes a pluggable **Backpressure Controller** that manages a backoff factor (0.0 to 1.0) against a configured failure rate set point.
- The entire mechanism runs locally, requiring only two arithmetic operations per outcome/poll, avoiding external coordination overhead.
- During a multi-spike outage, the fleet-wide failure rate peaked at just 1.42% while the DLQ grew by only 1 message over 4 hours.
- During sustained overload, the controller maintained throughput near 2 million messages per hour, keeping the fleet-wide failure rate at a peak of 3.7% over 32.5 hours.
- Unlike circuit breakers, backpressure allows for a gradual ramp between full speed and full stop.
- It is distinct from traditional backoff because it regulates the overall rate at the worker level, not just per-message retries.

## Why it matters
Software engineers and data practitioners dealing with asynchronous workloads should care because this pattern provides a robust, self-healing way to prevent cascading failures caused by greedy workers overwhelming struggling dependencies.
