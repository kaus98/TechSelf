---
title: "AWS Weekly Roundup: AWS Nitro Sandboxes, AWS Emulator, and more (November 16, 2026)"
article: "aws-weekly-roundup-aws-nitro-sandboxes-aws-emulator-and-more-november-16-2026-cbc8566e.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/aws-weekly-roundup-aws-nitro-sandboxes-aws-emulator-and-more-november-16-2026/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:31:47+00:00"
---

# Summary: AWS Weekly Roundup: AWS Nitro Sandboxes, AWS Emulator, and more (November 16, 2026)

## Summary
AWS introduced the generally available AWS Emulator, allowing developers to test applications against local AWS API interactions without provisioning cloud resources. Key updates include Nitro Sandboxes for hardware isolation on EKS/ECS/EC2, and Amazon OpenSearch Service gaining managed cross-Region disaster recovery with sub-minute data loss objectives. These features enable more robust local development, workload isolation, and high availability for data services.

## Key points
- **AWS Emulator:** Provides a local environment for testing AWS API calls via HTTPS endpoint, usable with AWS CLI/SDKs; no AWS account or service fee required for emulated operations.
- **Nitro Sandboxes:** Offers hardware isolation for EKS pods, ECS tasks, and EC2 workloads in two modes: Isolated and Confidential.
- **Amazon Cognito:** Now supports OAuth 2.0 token exchange, allowing tokens to be scoped to downstream services with narrower permissions.
- **Claude Fable 5.2:** Available on Amazon Bedrock/Claude Platform, positioned as Anthropic's most capable model for technical tasks.
- **ElastiCache Serverless:** Adds vector, full-text, and hybrid search capabilities with server-side aggregations for Valkey 9.
- **OpenSearch Service:** Supports managed cross-Region disaster recovery for version 3.7+ domains, targeting <1 minute data loss.
- **CloudWatch Logs:** Allows setting account-level retention policies across all log groups or groups matching a name prefix.
- **AgentCore Runtime:** The next-generation runtime is now default, offering sub-2-second startup, scaling to 8 vCPU/32 GB, and up to 68% less memory usage.

## Why it matters
Software engineers and data practitioners should care because these updates provide immediate tools for local testing, enhanced security/isolation for microservices, and improved resilience/querying capabilities for data pipelines.
