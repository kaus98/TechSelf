---
title: "How Rakbank built centralized observability at scale with Amazon OpenSearch Service"
article: "how-rakbank-built-centralized-observability-at-scale-with-amazon-opensearch-serv-3f613722.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/how-rakbank-built-centralized-observability-at-scale-with-amazon-opensearch-service/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:26:48+00:00"
---

# Summary: How Rakbank built centralized observability at scale with Amazon OpenSearch Service

## Summary
Rakbank built a centralized observability platform for its retail digital banking platform by ingesting about 150 GB of telemetry daily into a cross-account, Multi-AZ Amazon OpenSearch Service design. This architecture utilizes hot/warm/cold tiering and backs up data to Amazon S3 for 7-year compliance retention, achieving approximately 55 percent cost savings compared to an all-hot cluster. The outcome is a highly resilient, cost-efficient system capable of handling high ingestion rates while providing real-time and long-term data accessibility.

## Key points
- Ingests approximately 150 GB/day of telemetry from a cross-account, Multi-AZ Amazon OpenSearch Service design.
- Utilizes Fluent Bit for instrumentation, running as a DaemonSet on Amazon EKS to enrich and route logs.
- Employs a dual-write/parallel archive pattern, sending data to OpenSearch and simultaneously to Amazon S3.
- The topology spans an Application account (EKS) and an Observability account (OpenSearch domain).
- Storage tiers include Hot (EBS), Warm (UltraWarm/S3 cache), and Cold (detached S3), managed by Index State Management (ISM).
- The recommended topology (Hot + UltraWarm) saves ~55% vs. an all-hot cluster.
- Resilience is achieved via Multi-AZ deployment, with the production setup running without Standby for maximum active capacity.
- Access is governed by layered security: VPC isolation, resource-based policies, and fine-grained access control (FGAC) federated via SAML 2.0.

## Why it matters
Software engineers and data practitioners should care because this design provides a blueprint for achieving predictable, capacity-based observability costs while maintaining high resilience and meeting strict, long-term compliance requirements.
