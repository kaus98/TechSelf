---
title: "The art of sending less: reducing mobile API payloads without breaking clients"
article: "the-art-of-sending-less-reducing-mobile-api-payloads-without-breaking-clients-dee9814c.md"
source: "Grab Engineering"
url: "https://engineering.grab.com/art-of-sending-less"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:21:43+00:00"
---

# Summary: The art of sending less: reducing mobile API payloads without breaking clients

## Summary
Grab engineers addressed redundant data in mobile API responses, where shared options were repeatedly serialized across multiple menu items. By normalizing these repeated entities into reusable pools and having clients reconstruct the original object graph, they achieved significant payload reductions. The implementation resulted in an average 20% reduction in API Gateway response bytes across all platforms, with Android clients seeing an estimated 38.1% traffic-weighted reduction in wire bytes.

## Key points
- The core problem involved repeating shared configuration objects (like modifier groups) within nested menu data.
- The solution involved backend normalization: extracting repeated entities into pools and having items reference them by ID.
- Mobile clients reconstruct the legacy object graph at the network boundary before business logic executes.
- Testing involved verifying reference integrity, semantic equivalence, and typed-model restoration across platforms.
- Android reconstruction added approximately +105.9 ms CPU time and +8.07 MB memory usage at P95.
- The optimized path achieved a parsing failure rate of 0.00023% during observation.
- Recovery from optimized parsing failures via legacy format retry succeeded in about 99.6% of recorded events.
- This pattern is suitable for large collection APIs where many parents share nested, stable entities.

## Why it matters
Software engineers and data practitioners should care because this pattern provides a robust method for reducing network traffic while maintaining the existing application-facing data model, particularly in complex, high-traffic APIs.
