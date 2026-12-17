---
title: "Pinion — The Load Framework Part-2"
article: "pinion-the-load-framework-part-2-a687c5f2.md"
source: "Groupon Product and Engineering"
url: "https://medium.com/groupon-eng/pinion-the-load-framework-part-2-e6a47586e7be?source=rss----5c13a88f9872---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:02:12+00:00"
---

# Summary: Pinion — The Load Framework Part-2

## Summary
This article details the second part of the "Pinion — The Load Framework" series, focusing on how Pinion utilizes Delta Lake for Slowly-Changing Dimension (SCD) operations and resolving the associated small file problem. Pinion enriches Delta Lake by adding features like Data Validation, Auditing, and Chained APIs, and it tackles the small file issue by implementing a custom compaction layer. This custom solution allows for intelligent, on-demand compaction, which successfully reduced the cost of AWS KMS usage.

## Key points
- Apache Delta Lake provides ACID transactions, scalable metadata, and features like schema enforcement and time travel for data lakes on S3, GCS, and HDFS.
- Pinion enhances Delta Lake with Data Validation (enforcing schema by default), Auditing (capturing job metadata), Streamlined Logging, and Chained APIs (custom APIs like `custom` and `custom_v2`).
- The small file problem arises because Delta Lake creates new Parquet files for updates, leading to an accumulation of small files (e.g., 17 million files for 101 TB).
- Pinion's custom compaction layer was built because the open-source Delta Lake lacked native Auto Optimize functionality.
- The compaction decision is not based on fixed frequency but on a custom function analyzing pipeline frequency, table size, and file increments.
- A new persistence layer, a MySQL instance on AWS, was introduced to store metadata about all onboarded pipelines and tables.
- The updated architecture includes an `S3DeltaLakeService` invoking a `CompactionService` to manage the compaction process.

## Why it matters
Software engineers and data practitioners building data pipelines on Delta Lake should care because Pinion provides a robust, customizable framework that solves critical operational challenges like data quality enforcement, detailed auditing, and managing the performance overhead caused by small files.
