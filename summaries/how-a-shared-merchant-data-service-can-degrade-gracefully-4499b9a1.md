---
title: "How a shared merchant data service can degrade gracefully"
article: "how-a-shared-merchant-data-service-can-degrade-gracefully-4499b9a1.md"
source: "Grab Engineering"
url: "https://engineering.grab.com/shared-merchant-data-service"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:19:08+00:00"
---

# Summary: How a shared merchant data service can degrade gracefully

## Summary
The Merchant Data Service (MDS) experienced cascading failures when its cache became unreliable, leading to increased database pressure and service degradation. The redesign focused on bounding the work sent downstream during cache failures, implementing five key mechanisms to ensure graceful degradation instead of collapse. These changes successfully kept database work within configured budgets even under heavy load, demonstrating that bounded fallbacks are crucial for system resilience.

## Key points
- MDS is a shared read service using a cache-aside design for high-volume, read-heavy merchant data.
- The failure pattern involved cache timeouts $\rightarrow$ increased database pressure $\rightarrow$ caller timeouts/retries $\rightarrow$ cascading load increase.
- **Admission Controller:** Limits fallback queries before the database, rejecting requests if capacity is unavailable.
- **Workload Prioritization:** Requests are classified as P0 (Critical), P1 (Standard), or P2 (Deferrable), with P2 being rejected early during cache errors.
- **Bulkheads:** Separate connection pools and circuit breakers are implemented per request class to prevent one workload from starving others.
- **Scoped Controls:** Runtime configuration allows responders to throttle traffic based on `client:endpoint`, `criticality:endpoint`, or `criticality:`.
- **SDK Freshness:** The client SDK stores freshness metadata with cached values, allowing explicit serving of "approved stale" data within a bounded window.

## Why it matters
Software engineers and data practitioners building shared read services should care because these patterns provide a blueprint for preventing localized faults from causing system-wide collapses. It demonstrates how to move beyond simple fallbacks to implement bounded, prioritized, and controlled degradation.
