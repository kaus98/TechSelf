---
title: "Capturing Every Change From Shopify’s Sharded Monolith - Shopify"
article: "capturing-every-change-from-shopify-s-sharded-monolith-shopify-c10fdef4.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/capturing-every-change-shopify-sharded-monolith"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:45:11+00:00"
---

# Summary: Capturing Every Change From Shopify’s Sharded Monolith - Shopify

## Summary
Shopify's data ecosystem evolved from an internal data warehouse to a complex data lake, necessitating a dedicated Merchant Analytics Platform to meet growing merchant data demands. The existing architecture, relying on batch-style extraction via Longboat, faces limitations such as slow query times and batch processing delays. To bridge the gap between internal and merchant platforms, Shopify is implementing a unified data extraction pipeline to ensure high-quality, fresh data reflecting every change within the sharded monolith.

## Key points
- **Internal Data Warehouse:** Uses batch-style, scheduled jobs (Longboat) to extract change-events from Shopify shards into Cloud Storage, which are then transformed by Apache Spark and dbt.
- **Merchant Analytics Platform:** Utilizes a batch-query, always-on application that writes change-events to Kafka, which are then streamed into Google Bigtable for merchant consumption.
- **Longboat Extraction:** A custom, query-based Change-Data Capture (CDC) application that queries source databases periodically based on the `updated_at` field.
- **Longboat Limitations:** It misses hard-delete events, relies strictly on the `updated_at` field (which can be missed during migrations or errors), loses intermediate row states between runs, and presents consistency challenges across different snapshot times.
- **Performance Constraint:** Increasing Longboat frequency beyond a certain point severely strains the source data stores, pushing the limits of batch feasibility.
- **Goal:** The unified pipeline aims to achieve high data freshness, high data quality, and access to data within the sharded monolith.

## Why it matters
Software engineers and data practitioners should care because this architecture dictates how data is ingested, transformed, and served across Shopify's core and merchant-facing services. It highlights the necessity of moving from pure batch processing to unified, near real-time CDC pipelines.
