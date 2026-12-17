---
title: "How to implement data retention policies with Auto-TTL"
article: "how-to-implement-data-retention-policies-with-auto-ttl-2f2cabbf.md"
source: "Databricks Engineering"
url: "https://www.databricks.com/blog/how-implement-data-retention-policies-auto-ttl"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:29:47+00:00"
---

# Summary: How to implement data retention policies with Auto-TTL

## Summary
Auto-TTL simplifies data retention by allowing users to enforce policies with a single SQL command on Unity Catalog managed tables. Predictive Optimization automatically executes `DELETE`, `PURGE`, and `VACUUM` in the background, ensuring expired rows are removed from both the table and storage without custom cleanup jobs. This capability is crucial for managing storage costs, meeting regulatory requirements like GDPR, and reducing query noise. The outcome is a streamlined, reliable, and automated process for data lifecycle management.

## Key points
- Auto-TTL deletes rows from Unity Catalog managed tables based on a set number of days after a date/timestamp column value.
- Predictive Optimization handles the background execution of `DELETE`, `PURGE`, and `VACUUM` operations.
- It works on managed Delta Lake, managed Apache Iceberg™, and streaming tables in Spark Declarative Pipelines.
- Setup requires the table to be Unity Catalog managed, Predictive Optimization to be on, and `MODIFY` permission (on Databricks Runtime 17.3+).
- Policies are set using `DELETE ROWS X DAYS AFTER column_name` in `CREATE` or `ALTER TABLE` statements.
- Data is physically removed up to six days plus the deleted-file retention duration after expiration (defaulting to 13 days total).
- Monitoring is done via the `system.storage.predictive_optimization_operations_history` table or `DESCRIBE HISTORY`.

## Why it matters
Software engineers and data practitioners should care because Auto-TTL replaces complex, brittle, scheduled cleanup pipelines with a single, declarative SQL policy. This drastically simplifies data governance and ensures data is purged reliably according to business or regulatory needs.
