---
title: "How United Airlines streams database changes to Apache Iceberg with Amazon Data Firehose"
article: "how-united-airlines-streams-database-changes-to-apache-iceberg-with-amazon-data--f1662f59.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/how-united-airlines-streams-database-changes-to-apache-iceberg-with-amazon-data-firehose/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:32:15+00:00"
---

# Summary: How United Airlines streams database changes to Apache Iceberg with Amazon Data Firehose

## Summary
United Airlines implemented a near-real-time Change Data Capture (CDC) pipeline to synchronize frequently changing reference data from an operational Amazon Aurora MySQL database to a new Apache Iceberg analytics system. This architecture uses Amazon Kinesis Data Streams, AWS Lambda, and Amazon Data Firehose to ingest and apply database change events to Iceberg tables in Amazon S3. This setup improved average query latency by 5x and reduced total ETL job processing time by 2x in United's testing, allowing analysts to work with fresh data.

## Key points
- **Source Database:** Amazon Aurora MySQL-Compatible Edition (Aurora MySQL).
- **CDC Engine:** AWS Database Migration Service (AWS DMS), implemented using standard (provisioned) or Serverless mode.
- **Streaming Pipeline:** Amazon Kinesis Data Streams buffers the CDC events.
- **Transformation:** AWS Lambda parses the CDC engine's record format to extract operation types (INSERT/UPDATE/DELETE).
- **Ingestion/Delivery:** Amazon Data Firehose reads from Kinesis, applies transformations, and writes Parquet files to Amazon S3.
- **Storage Format:** Apache Iceberg tables residing in Amazon S3, committed via Firehose snapshots.
- **Data Operations:** Firehose applies changes using the Merge-on-Read (MOR) approach.
- **Query Engines:** Data is queryable by AWS Glue, Amazon Redshift, and Amazon Athena.

## Why it matters
Software engineers and data practitioners should care because this pattern provides a robust, managed, and scalable solution for achieving near-real-time analytics on transactional data without managing custom streaming infrastructure.
