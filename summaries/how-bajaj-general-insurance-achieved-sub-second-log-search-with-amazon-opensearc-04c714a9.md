---
title: "How Bajaj General Insurance achieved sub-second log search with Amazon OpenSearch Service"
article: "how-bajaj-general-insurance-achieved-sub-second-log-search-with-amazon-opensearc-04c714a9.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/how-bajaj-general-insurance-achieved-sub-second-log-search-with-amazon-opensearch-service/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:20:07+00:00"
---

# Summary: How Bajaj General Insurance achieved sub-second log search with Amazon OpenSearch Service

## Summary
Bajaj General Insurance modernized its centralized observability system to overcome limitations in its legacy infrastructure, reducing log search latency from 40–60 seconds to 10–15 milliseconds. The solution involved migrating to Amazon OpenSearch Service with tiered storage (Hot, Warm, Cold) and leveraging Amazon ElastiCache for Redis. This transformation, completed in 45 days with zero application code changes, resulted in significant cost reductions, enhanced resilience, and enabled self-service log analysis for engineering teams.

## Key points
- **Legacy System:** Used Amazon ECS, 15 TB stored in Amazon RDS for PostgreSQL, with self-managed Redis on Amazon EC2.
- **Performance Improvement:** Log search latency dropped from 40–60 seconds to 10–15 milliseconds.
- **Modernized Architecture:** Utilizes Amazon OpenSearch Service with three tiers (Hot, UltraWarm, Cold) managed by Index State Management (ISM).
- **Caching Layer:** Replaced self-managed Redis with Amazon ElastiCache for Redis, providing Multi-AZ failover and auto-scaling.
- **Self-Service Access:** Replaced a custom correlation API with OpenSearch Dashboards, eliminating a single point of failure.
- **Observability Stack:** Integrated Amazon CloudWatch for metrics/alerting and AWS X-Ray for distributed tracing.
- **Implementation Timeline:** The backend transformation was completed in 45 days across four sprints with zero user disruption.

## Why it matters
Software engineers and data practitioners, especially those managing high-volume microservice environments, should care because this demonstrates how adopting purpose-built, managed services can drastically improve operational performance and reduce engineering overhead.
