---
title: "AWS Weekly Roundup: Local Zone in Bogotá, 30-minute Lambda timeout, and more (November 24, 2026)"
article: "aws-weekly-roundup-local-zone-in-bogot-30-minute-lambda-timeout-and-more-novembe-35284fc1.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/aws-weekly-roundup-local-zone-in-bogota-30-minute-lambda-timeout-and-more-november-24-2026/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:32:13+00:00"
---

# Summary: AWS Weekly Roundup: Local Zone in Bogotá, 30-minute Lambda timeout, and more (November 24, 2026)

## Summary
AWS introduced several major updates this week, including a new Local Zone in Bogotá for low-latency applications and doubling the Lambda timeout to 30 minutes for on-demand Event Functions. Furthermore, Lambda now supports GPU instances for accelerated workloads and customer-managed runtimes. These advancements allow engineers to deploy workloads closer to users, handle longer-running tasks, and leverage specialized hardware efficiently.

## Key points
- **AWS Local Zone in Bogotá:** Enables single-digit millisecond latency near users in Colombia, supporting EC2 (C7i, M7i, R7i), EBS, S3, ECS, EKS, Direct Connect, and ALB.
- **Lambda Timeout:** On-demand Event Functions now support up to 30 minutes (1,800 seconds) timeout; synchronous invocations on Managed Instances also reach 30 minutes.
- **Lambda GPU Support:** GPU instances are available for Event Functions on Managed Instances, optimized for inference and media processing using OCI container images.
- **Polly Voice Cloning:** Amazon Polly now supports custom voice creation from recordings, available in seven languages, with free creation and pay-per-synthesis pricing.
- **Lambda Customer-Managed Runtimes:** Allows platform teams to manage runtimes (including SDKs/agents) as a resource in ECR, enabling staged updates without per-function redeploys.
- **AWS STS GetScopedCredentials:** Allows deriving narrower temporary credentials from existing ones, ensuring permissions only narrow and maintaining the caller's original identity.
- **Cognito Dynamic Client Registration:** Enables MCP clients and AI agents to register at runtime (RFC 7591) instead of pre-creating app clients.
- **CloudFront Functions Network Calls:** Functions can now call external APIs using `cf.fetch()`, enabling authorization and personalization at the edge.

## Why it matters
Software engineers and data practitioners should care because these features directly address common architectural constraints related to latency, execution time, and hardware requirements. They provide immediate pathways to optimize performance and extend application capabilities without major refactoring.
