---
title: "How MuleSoft Rebuilt Live Observability While Migrating 39 PB"
article: "how-mulesoft-rebuilt-live-observability-while-migrating-39-pb-b15e60ed.md"
source: "Salesforce Engineering Blog"
url: "https://engineering.salesforce.com/how-mulesoft-rebuilt-a-live-observability-platform-while-migrating-39-petabytes-of-customer-data/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:25:30+00:00"
---

# Summary: How MuleSoft Rebuilt Live Observability While Migrating 39 PB

## Summary
The team successfully rebuilt MuleSoft's observability platform on Salesforce's Hyperforce while migrating 39 petabytes of telemetry, all while maintaining continuous production monitoring. Key achievements included consolidating nearly 3,000 monitoring clusters into just 24, achieving a 5x gain in infrastructure efficiency, and ensuring backward compatibility across all customer-facing APIs. The outcome was a highly scalable, modern platform with near-real-time telemetry processing (P95 delay under one minute) and improved query latencies (2X improvement).

## Key points
- Replaced the aging observability platform on Salesforce's Hyperforce.
- Consolidated nearly 3,000 monitoring clusters into 24 using a shared, multi-tenant architecture.
- Reduced the number of services/components from 153 to 43.
- Standardized instrumentation and telemetry pipelines around OpenTelemetry.
- Maintained backward compatibility via a translation layer for existing log and metrics query APIs.
- Safeguarded 39 PB of telemetry using continuous, automated end-to-end validation jobs.
- Executed staged cutovers across more than 12 regions in batches.
- Improved P95 telemetry delay from multiple minutes to less than one minute.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a successful, large-scale pattern for modernizing legacy observability stacks while ensuring zero disruption to live production workloads. It provides a blueprint for migrating massive data volumes while preserving API contracts and operational stability.
