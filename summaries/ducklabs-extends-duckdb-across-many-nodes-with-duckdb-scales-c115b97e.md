---
title: "DuckLabs Extends DuckDB across Many Nodes with DuckDB Scales"
article: "ducklabs-extends-duckdb-across-many-nodes-with-duckdb-scales-c115b97e.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/ducklabs-db-scales/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:01:28+00:00"
---

# Summary: DuckLabs Extends DuckDB across Many Nodes with DuckDB Scales

## Summary
DuckLabs introduced DuckDB Scales, an extension enabling a single analytical query to run across multiple nodes while maintaining DuckDB's SQL dialect. This system stores data in object storage (like Amazon S3) using formats such as DuckLake or Iceberg, coordinating tasks across workers that exchange intermediate results via file-based storage. Tests on a 100 TB dataset showed that using 256 workers achieved an average query time of 57.1 seconds, a significant improvement over the previous single-node time of 1.19 hours.

## Key points
- **DuckDB Scales:** Allows a single analytical query to run across many nodes while preserving the DuckDB SQL dialect.
- **Data Storage:** Data resides in object storage (e.g., Amazon S3) using formats like DuckLake or Iceberg.
- **Execution Model:** A coordinator divides the logical plan into stages, and workers execute tasks locally, exchanging intermediate results as files on shared storage.
- **Fault Tolerance:** Tasks are idempotent, and failed tasks can be retried due to file-based exchanges, ensuring at least-once delivery.
- **Speculative Execution:** Protects small queries by running the query on a single process alongside the distributed plan; the faster result wins.
- **Performance Results:** On a 100 TB dataset, 256 workers achieved a 3.38× speed improvement for an aggregation query (11.1s vs. 21.1s for 128 workers).
- **Availability:** The feature is currently available as a preview in Amazon Athena, with an open-source release planned for H1 2027.

## Why it matters
Software engineers and data practitioners should care because DuckDB Scales offers a highly scalable, SQL-native solution for running complex analytical queries over massive lake datasets, providing a powerful alternative in the serverless landscape alongside Trino and Spark.
