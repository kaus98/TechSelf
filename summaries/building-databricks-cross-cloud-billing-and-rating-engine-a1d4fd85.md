---
title: "Building Databricks’ cross-cloud billing and rating engine"
article: "building-databricks-cross-cloud-billing-and-rating-engine-a1d4fd85.md"
source: "Databricks Engineering"
url: "https://www.databricks.com/blog/building-databricks-cross-cloud-billing-and-rating-engine"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:41:09+00:00"
---

# Summary: Building Databricks’ cross-cloud billing and rating engine

## Summary
Databricks' cross-cloud billing and rating engine (DBAR) processes billions of daily usage events across AWS, Azure, and Google Cloud to provide a single, consistent bill. The engine was built in-house using Delta Lake, Structured Streaming, and a transactional store to handle complex contract logic, ensuring five-nines reconciliation accuracy. This implementation has successfully shortened the monthly accounting close by 25%.

## Key points
- DBAR processes usage events across AWS, Azure, and Google Cloud to deliver one consistent bill.
- The architecture uses a high-volume path on the Lakehouse (Delta + Structured Streaming) for append-only records and a transactional store for state management.
- The rating process is a sequence of composable operators (e.g., calculate cost, apply discounts, draw down commitments).
- Two idempotency layers ensure accuracy: unique IDs for usage records and tokens for money-moving service requests.
- Corrections are handled via a governed pipeline that generates retract-and-restate events, preserving the full history in the ledger.
- The system achieves near-real-time visibility because stages run on roughly one-minute Structured Streaming triggers.

## Why it matters
Software engineers and data practitioners should care because this architecture demonstrates a robust, scalable pattern for building mission-critical financial systems on the Lakehouse, specifically by leveraging Delta Lake for replayable history and Structured Streaming for continuous processing.
