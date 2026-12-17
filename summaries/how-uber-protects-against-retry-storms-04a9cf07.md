---
title: "How Uber Protects Against Retry Storms"
article: "how-uber-protects-against-retry-storms-04a9cf07.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/protecting-against-retry-storms/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:31:55+00:00"
---

# Summary: How Uber Protects Against Retry Storms

## Summary
Retry storms, caused by context-unaware retries in deep dependency chains, can amplify localized service outages into stack-wide incidents. Uber mitigates this by establishing "error ownership," moving beyond simple retry budgets to conditionally manage retries based on whether a service is the cause or merely propagating an error. This context-aware mechanism successfully stopped 9.5 million spurious requests during testing. The outcome is significantly improved perceived availability by ensuring retries are only applied when beneficial, preventing unnecessary load on struggling services.

## Key points
- Retry storms are problematic because current retry behavior is uniform and lacks context, leading to load amplification in deep dependency chains.
- Simple retry budgets (e.g., 10%) can limit load but don't account for the true source of the error.
- Error ownership determines if a service is the *cause* or the *symptom* of an error, guiding retry decisions.
- The system uses Service Dependency Analysis to correlate inbound and outbound failures to claim ownership.
- The decision matrix dictates when a caller should retry based on the callee's error status and claimed/unclaimed status.
- The system handles coincidental errors by attributing blame to downstreams first, preventing missed retry opportunities.
- A flag from the Retry Middleware signals if retry criteria are satisfied, ensuring at-least-once retries are considered by the ownership logic.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a robust, scalable solution for managing cascading failures in microservice architectures, directly improving system resilience and user experience.
