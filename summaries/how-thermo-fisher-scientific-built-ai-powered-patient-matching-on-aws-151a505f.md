---
title: "How Thermo Fisher Scientific built AI-powered patient matching on AWS"
article: "how-thermo-fisher-scientific-built-ai-powered-patient-matching-on-aws-151a505f.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/how-thermo-fisher-scientific-built-ai-powered-patient-matching-on-aws/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:28:07+00:00"
---

# Summary: How Thermo Fisher Scientific built AI-powered patient matching on AWS

## Summary
Thermo Fisher Scientific modernized its patient recruitment data foundation on AWS to transform fragmented recruitment data into actionable insights for AI-powered matching and analytics. The solution incorporates Central Insights Hub (CIH) for operational visibility and Patient Match AI for self-service cohort discovery, allowing complex queries to be explored in minutes instead of weeks. This architecture ensures data is consistently curated, enabling scalable use cases and providing recruitment teams a faster path from question to actionable patient population.

## Key points
- The data foundation unifies data from sources including patient profiles, surveys, questionnaires, marketing interactions, and consent records.
- Central Insights Hub (CIH) is a custom UI layer providing interactive dashboards for tracking recruitment journey milestones (e.g., pre-screening, enrollment).
- Patient Match AI allows users to describe desired patient populations using natural language, following a COUNT $\rightarrow$ REFINE $\rightarrow$ TARGETED LIST $\rightarrow$ EXPORT workflow.
- The architecture separates operational workloads from analytical processing, preventing query load from impacting transactional databases.
- Key AWS services utilized include Amazon S3 (storage), AWS Glue (transformation/cataloging), AWS Step Functions (orchestration), and Amazon Athena (querying).
- Curated data resides in Amazon DocumentDB (for identity/health/operations) and S3 with Apache Iceberg tables (for analytics).
- The system utilizes Amazon ECS for the API layer and AWS Lambda for patient match scoring.
- AWS Countdown Premium was used to strengthen operational readiness, support launch, and reduce risk during the transformation.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust, scalable pattern for building AI-driven applications on AWS by prioritizing a curated data foundation first. It shows how to move from complex, manual data retrieval processes to interactive, self-service data exploration.
