---
title: "Amazon S3 is now available on the Vercel Marketplace and v0 by Vercel"
article: "amazon-s3-is-now-available-on-the-vercel-marketplace-and-v0-by-vercel-46392662.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/amazon-s3-vercel-marketplace-v0/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:25:58+00:00"
---

# Summary: Amazon S3 is now available on the Vercel Marketplace and v0 by Vercel

## Summary
Amazon S3, including S3 Tables and S3 Vectors, is now natively available on the Vercel Marketplace and v0 by Vercel, allowing developers to easily integrate durable and scalable storage into their web and AI applications. This integration covers three workloads: general storage, analytics, and AI vector search, and it handles resource provisioning automatically. Developers can now build complete application stacks on Vercel using S3 alongside other AWS services like Aurora and DynamoDB, all within a single AWS account and bill.

## Key points
- S3 is available on the Vercel Marketplace and v0 by Vercel for direct integration into the Vercel workflow.
- Three workloads are supported: general purpose buckets (99.999999999% durability), S3 Tables (managed Apache Iceberg for analytics), and S3 Vectors (cost-optimized vector storage for AI).
- Provisioning is automated via the Vercel dashboard, requiring only a few seconds to create a bucket.
- Credentials are managed securely using the `awsCredentialsProvider` from `@vercel/functions/oidc`, exchanging OIDC tokens for temporary credentials.
- S3 Tables allow direct querying via engines like DuckDB using an S3 bucket ARN.
- S3 Vectors enable querying vector indices (e.g., "documents") with a specified `topK` value.
- The integration allows combining S3 with other AWS services (Aurora, DynamoDB, OpenSearch Serverless) on one bill.
- New AWS accounts created via Vercel receive $100 in credits valid for six months.

## Why it matters
Software engineers and data practitioners building on Vercel should care because this integration drastically simplifies the storage layer setup, allowing them to focus on application logic rather than manual AWS Console configuration. It provides a complete, cohesive application stack experience directly within the Vercel developer experience.
