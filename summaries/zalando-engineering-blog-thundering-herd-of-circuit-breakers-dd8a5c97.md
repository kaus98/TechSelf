---
title: "Zalando Engineering Blog - Thundering herd of circuit breakers"
article: "zalando-engineering-blog-thundering-herd-of-circuit-breakers-dd8a5c97.md"
source: "Zalando Engineering"
url: "https://engineering.zalando.com/posts/2026/10/thundering-herd-of-circuit-breakers.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:47:05+00:00"
---

# Summary: Zalando Engineering Blog - Thundering herd of circuit breakers

## Summary
The article details an anomaly where a client's circuit breaker repeatedly fails to close on its own, leading to periods where 95% of requests are blocked, even when the service appears healthy. This issue was diagnosed by visualizing raw OpenTelemetry trace data, revealing that the service, under low traffic, appears healthy enough for the circuit breaker to close. The problem is rooted in the interaction between the circuit breaker and the Horizontal Pod Autoscaler (HPA) operating on an under-provisioned service, causing the system to enter a "thundering herd" cycle.

## Key points
- The anomaly involves a client circuit breaker staying open for hours, blocking ~95% of requests during low traffic periods.
- Standard dashboards failed to reveal the issue, necessitating the export and visualization of raw OpenTelemetry trace data.
- The failure mode involves sparse probes leading to a circuit breaker close, immediately followed by a massive influx of traffic (the "thundering herd").
- The service is often scaled down to a minimum replica count (e.g., three pods) due to low traffic.
- The service handles the sparse probes well, meeting the success threshold, but the subsequent traffic burst overwhelms the minimal capacity.
- Force-closing the circuit breaker forces the HPA to scale out, resolving the issue by providing capacity for the load.
- Pre-scaling the service before the natural close allows the system to absorb the traffic burst, preventing immediate re-opening.

## Why it matters
Software engineers and data practitioners should care because this demonstrates that aggregate metrics can hide critical behavior; the interaction between control loops (like circuit breakers and autoscalers) under low load can create self-perpetuating failure cycles.
