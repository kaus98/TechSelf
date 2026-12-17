---
title: "Cloud Cost Mindset"
article: "cloud-cost-mindset-fdcdb569.md"
source: "Groupon Product and Engineering"
url: "https://medium.com/groupon-eng/cloud-cost-mindset-cc4d0a3f3a8?source=rss----5c13a88f9872---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:47:26+00:00"
---

# Summary: Cloud Cost Mindset

## Summary
Groupon improved its cloud cost management after migrating to AWS and GCP by first enhancing cost tracking using service tags across all resources. Key actions included establishing tagging conventions and using tools like Cloudability to consolidate costs across providers. This led to significant optimizations, such as reducing user deal attribute service costs by 96% and achieving a 30% reduction in data warehouse costs by switching machine types. The outcome is a culture where engineering teams actively own and continuously optimize their infrastructure spending.

## Key points
- Groupon operates across Amazon AWS (for consumer/merchant apps) and Google GCP (for backend data warehouse/reporting).
- Cost tracking was improved by applying "service" tags to map resources to specific services and engineering teams.
- Conventions were established for tagging to prevent ambiguity (e.g., using `service=payments` instead of variations like `service=deal-data`).
- Cloudability was used to consolidate costs across AWS and GCP into unified reports.
- Optimization efforts included implementing lifecycle policies for data in S3/GCS and better configuring compute scaling.
- The user deal attribute service saw a 96% cost reduction by flattening data structures and using `LOCAL_ONE` consistency in AWS Keyspaces.
- Data warehouse costs were reduced by 30% by moving jobs from N1 to E2 machine types in GCP Dataproc.
- Cost management is emphasized as a continuous cultural effort, extending beyond engineering to include finance and business teams.

## Why it matters
Software engineers and data practitioners should care because this outlines a practical, multi-faceted approach to transforming cloud spending from a passive expense into an actively managed, optimized asset. It provides concrete methodologies for achieving significant cost savings.
