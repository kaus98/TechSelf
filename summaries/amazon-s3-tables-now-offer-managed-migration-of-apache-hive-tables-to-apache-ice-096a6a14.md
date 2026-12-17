---
title: "Amazon S3 Tables now offer managed migration of Apache Hive tables to Apache Iceberg"
article: "amazon-s3-tables-now-offer-managed-migration-of-apache-hive-tables-to-apache-ice-096a6a14.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/amazon-s3-tables-now-offer-managed-migration-of-apache-hive-tables-to-apache-iceberg/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:26:10+00:00"
---

# Summary: Amazon S3 Tables now offer managed migration of Apache Hive tables to Apache Iceberg

## Summary
Amazon S3 Tables now offer managed migration of Apache Hive tables to Apache Iceberg, providing a simple, cost-effective path for data lake modernization. This managed operation handles the entire workflow, including data validation, type conversions, and file recompression, allowing production workloads to continue running. The migration is available across multiple AWS Regions and supports Glue-registered Parquet tables, enabling users to upgrade to Iceberg's features like schema evolution and time travel with minimal engineering effort.

## Key points
- Supports migration of Apache Hive tables registered in the AWS Glue Data Catalog.
- The migration process is managed via API, handling data validation, compatibility checks, type conversions, and file recompression.
- Users can sync as many times as needed without stopping writes to the source table, minimizing cutover downtime.
- Managed migrations are cost-effective as users pay only for the data copied, with no charge for the conversion itself.
- Iceberg tables in S3 Tables benefit from built-in features like automatic maintenance, optimization, and S3 Intelligent-Tiering.
- Migration can be initiated via the S3 console or using AWS CLI/SDKs (e.g., `start-table-migration`).
- The process includes generating a compatibility report before copying any data.
- Coding agents can utilize the `migrating-hive-tables-to-s3-tables` skill to guide the Start $\rightarrow$ Sync $\rightarrow$ Complete API calls.

## Why it matters
Data engineers and data practitioners should care because this feature drastically reduces the weeks of engineering work previously required to modernize data lakes from Hive to Iceberg. It allows for seamless, low-risk adoption of Iceberg's advanced features while keeping existing production workloads active.
