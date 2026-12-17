---
title: "AWS Previews Aurora PostgreSQL Integration with S3 Tables"
article: "aws-previews-aurora-postgresql-integration-with-s3-tables-42a6d994.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/postgresql-s3-tables-integration/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:31:04+00:00"
---

# Summary: AWS Previews Aurora PostgreSQL Integration with S3 Tables

## Summary
AWS has introduced a fully managed integration between Amazon Aurora PostgreSQL and Amazon S3 Tables, which continuously replicates data in the Apache Iceberg format, eliminating the need for custom data pipelines. This integration allows data to appear in S3 Tables within minutes of a transaction committing, with independent tests showing activation in about 5 minutes. Key features include replication at the database, schema, or table level, support for automatic schema evolution, and seamless querying via tools like Amazon Athena and Redshift.

## Key points
- Fully managed integration between Amazon Aurora PostgreSQL and Amazon S3 Tables is in preview.
- Data is replicated in the open Apache Iceberg format.
- Replication can be configured at the database, schema, or table level, with PII exclusion options.
- Uses Change Data Capture (CDC) for continuous replication of inserts, updates, and deletes post-initial sync.
- Supports automatic schema evolution (adding, dropping, renaming columns, new tables).
- Replicated data is queryable by Amazon Athena, Redshift, EMR, Aurora, or any Iceberg-compatible engine for OLAP.
- AWS reports data appears in minutes; independent tests showed activation in ~5 minutes and updates in <2 minutes.
- Open-source alternative, streambed, is available, built on Iceberg, DuckDB, and Parquet, and supports the Postgres wire protocol.

## Why it matters
Software engineers and data practitioners should care because this provides a ready-made solution to bypass building ETL pipelines, allowing for near real-time analysis of operational data without impacting the primary database.
