---
title: "Delta Lake: High-Performance ACID Table Storage over Cloud Object Stores"
article: "delta-lake-high-performance-acid-table-storage-over-cloud-object-stores-607fc6ba.md"
source: "Data Engineering Research Papers"
url: "https://www.vldb.org/pvldb/vol13/p3411-armbrust.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:54:39+00:00"
---

# Summary: Delta Lake: High-Performance ACID Table Storage over Cloud Object Stores

## Summary
Delta Lake is an open-source ACID table storage layer built over cloud object stores like Amazon S3, addressing the performance and consistency limitations of using key-value stores for data lakes. It achieves ACID properties and faster metadata operations by using a transaction log compacted into Apache Parquet format. Key features include time travel, upserts, and automatic data layout optimization, leading to significant improvements in data management and performance. Delta Lake is deployed at thousands of Databricks customers processing exabytes of data daily, with anecdotal evidence showing support issues related to cloud storage dropping from half to nearly none.

## Key points
- Provides ACID properties, time travel, and fast metadata operations over cloud object stores.
- Uses a transaction log, compacted into Apache Parquet format, to manage table state.
- Supports high-level features like automatic data layout optimization, upserts, caching, and audit logs.
- Tables are accessible from systems including Apache Spark, Hive, Presto, and Redshift.
- Achieves transactional guarantees using optimistic concurrency protocols against the object store.
- Enables features like UPSERT, DELETE, and MERGE operations for compliance workflows (e.g., GDPR).
- Offers efficient streaming I/O and fast "tailing" reads for treating tables as message buses.
- Connectors are available for Apache Spark (batch/streaming), Hive, Presto, AWS Athena, Redshift, and Snowflake.

## Why it matters
Software engineers and data practitioners should care because Delta Lake enables the "lakehouse" paradigm, allowing them to use standard data warehouse management functions directly on low-cost cloud object stores, simplifying data architectures.
