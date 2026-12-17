---
title: "AWS Weekly Roundup: AgentCore Runtime V2, Amazon DynamoDB bulk put items, and more (November 9, 2026)"
article: "aws-weekly-roundup-agentcore-runtime-v2-amazon-dynamodb-bulk-put-items-and-more--cc7861f4.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/aws-weekly-roundup-agentcore-runtime-v2-amazon-dynamodb-bulk-put-items-and-more-november-9-2026/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:31:15+00:00"
---

# Summary: AWS Weekly Roundup: AgentCore Runtime V2, Amazon DynamoDB bulk put items, and more (November 9, 2026)

## Summary
Amazon introduced the new AgentCore Runtime V2, which optimizes agent memory usage and drastically improves cold start times by snapshotting environments. Key updates include S3 Tables supporting managed migration from Hive to Iceberg, and DynamoDB gaining bulk put item capabilities for efficient data loading. These features allow users to adopt new capabilities with minimal disruption, leading to lower costs and faster performance for AI agents and data pipelines.

## Key points
- **AgentCore Runtime V2:** Changes memory management (on-demand paging) and uses snapshots for environment restoration, keeping P75 cold starts around 2 seconds for images up to 2 GB.
- **S3 Tables Migration:** Enables managed migration of Parquet tables from AWS Glue to Iceberg without building pipelines; syncs only changes.
- **DynamoDB Bulk Put Items:** Allows loading line-delimited JSON/Ion files from S3 into existing tables as an asynchronous job, with dedicated system capacity.
- **Web Answer on AgentCore:** A new tool that synthesizes and cites answers from web searches in a single call, available in US East (N. Virginia).
- **Lambda Queue Mode for Kafka:** Enables processing records from a single Kafka partition across multiple parallel Lambda invocations (requires Kafka 4.2+).
- **AWS Interconnect Preview:** Offers a private, managed connection from Equinix to AWS, featuring quad-redundancy and a 99.99% SLA.
- **Security Hub SBOM Inventory:** Provides an inventory of every software package across EC2, ECR, and Lambda resources, built upon Inspector's SBOMs.

## Why it matters
Software engineers and data practitioners should care because these updates reduce operational overhead (e.g., zero-downtime migrations, faster agent startups) and improve cost efficiency across core AWS services.
