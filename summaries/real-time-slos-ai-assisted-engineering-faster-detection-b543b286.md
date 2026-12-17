---
title: "Real-time SLOs: AI-Assisted Engineering, Faster Detection"
article: "real-time-slos-ai-assisted-engineering-faster-detection-b543b286.md"
source: "Salesforce Engineering Blog"
url: "https://engineering.salesforce.com/operationalizing-slos-with-ai-service-degradation-detection-in-under-5-minutes/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:06:22+00:00"
---

# Summary: Real-time SLOs: AI-Assisted Engineering, Faster Detection

## Summary
Salesforce engineering successfully transitioned Service Level Objectives (SLOs) from a batch-based system to a real-time streaming architecture, drastically reducing incident detection time from about 24 hours to 2 to 5 minutes. This involved using AI to reproduce and validate complex query transformations written in the homegrown ARGUS Query Language (AQL) for continuous stream processing. The outcome is the ability for service owners to receive timely, meaningful service-health signals, enabling faster response to service degradation.

## Key points
- The goal was to make SLOs operational by shifting computation onto incoming telemetry to enable timely detection.
- The system handles tens of thousands of custom service-health expressions across billions of heterogeneous metrics at minute-level granularity.
- AI was used to develop and validate equivalents of database-backed AQL operations for streaming execution.
- A parity test suite compares streaming computations against the existing database output to ensure mathematical correctness.
- The streaming architecture uses Flink for stateful processing, consuming metrics from an internal Kafka buffer and writing results to Druid.
- Optimizations included inverted indexes, separate hot/cold jobs, smart metric fingerprinting, salted sharding, and regex optimization.
- AI skills assist service owners by examining codebase/telemetry to propose and author useful SLOs, handling compatibility checks.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust pattern for moving complex, stateful calculations from batch to real-time streams, significantly improving observability and incident response times.
