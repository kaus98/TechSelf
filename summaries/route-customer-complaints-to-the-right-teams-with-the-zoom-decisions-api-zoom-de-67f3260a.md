---
title: "Route customer complaints to the right teams with the Zoom Decisions API - Zoom Developer Blog"
article: "route-customer-complaints-to-the-right-teams-with-the-zoom-decisions-api-zoom-de-67f3260a.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/route-customer-complaints-with-decisions-api/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:08:59+00:00"
---

# Summary: Route customer complaints to the right teams with the Zoom Decisions API - Zoom Developer Blog

## Summary
The Zoom Decisions API evaluates customer complaints against predefined questions to provide structured answers, allowing applications to route tickets accurately based on the underlying issue rather than just keywords. It can return the selected team, associated probabilities, and confidence scores, and can also check for escalation needs using a `predicate` or rate urgency using a `score` question. By combining these question types, an application can receive a comprehensive decision in a single synchronous API call. This enables intelligent ticket assignment, ensuring the right team handles the issue immediately.

## Key points
- The API evaluates a complaint against defined questions and returns structured answers.
- It supports three question types: `choice` (for routing), `predicate` (for binary conditions like escalation), and `score` (for ordered urgency levels).
- A successful routing example shows that even if a customer asks for a "refund," the API can correctly route it to "billing" if the issue is a billing error, rather than just "support."
- The Fast mode endpoint allows for synchronous responses, using the default model `zoom-decisions-standard` or `zoom-decisions-pro`.
- A combined request can evaluate routing, escalation (`needs_escalation`), and urgency (`urgency`) simultaneously.
- The response structure includes an `answers` array, where each element corresponds to a question in the input array.
- Developers should test by comparing API decisions against historical tickets to set appropriate confidence and probability thresholds.

## Why it matters
Software engineers and data practitioners should care because this API allows them to move beyond simple keyword matching to implement sophisticated, context-aware ticket routing and prioritization logic within their support systems.
