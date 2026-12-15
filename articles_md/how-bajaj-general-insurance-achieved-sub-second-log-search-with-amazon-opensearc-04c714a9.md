---
title: "How Bajaj General Insurance achieved sub-second log search with Amazon OpenSearch Service"
source: "AWS Architecture Blog"
source_id: "aws-architecture-blog"
category: "company"
url: "https://aws.amazon.com/blogs/architecture/how-bajaj-general-insurance-achieved-sub-second-log-search-with-amazon-opensearch-service/"
author: ""
published: "2026-12-07"
fetched_at: "2026-12-14T11:28:09+00:00"
tags: []
---

# How Bajaj General Insurance achieved sub-second log search with Amazon OpenSearch Service

_Original: https://aws.amazon.com/blogs/architecture/how-bajaj-general-insurance-achieved-sub-second-log-search-with-amazon-opensearch-service/_

In the insurance industry, every second of application downtime translates directly into lost customer trust and revenue. When a policy issuance system slows down or a claims portal throws errors, engineering teams need immediate answers from their logs. The ability to search, correlate, and diagnose issues across distributed microservices is not a luxury. It is a business-critical capability.

As one of India’s largest general insurers, [Bajaj General Insurance](https://www.bajajgeneralinsurance.com/) serves millions of customers and operates one of the country’s fastest-growing digital insurance services. Our engineering teams depend on a centralized observability system. They monitor production health, triage incidents, and troubleshoot issues across dozens of microservices. This post describes how we modernized that application using [Amazon OpenSearch Service](https://aws.amazon.com/opensearch-service/). We reduced log search latency from tens of seconds to milliseconds. In our experience, implementing tiered storage optimization strategies helped reduce our costs significantly.

## The challenge: a logging system at its breaking point

Our centralized observability infrastructure ran on [Amazon Elastic Container Service](https://aws.amazon.com/ecs/) (Amazon ECS) with 15 TB of log data stored in [Amazon Relational Database Service](https://aws.amazon.com/rds/) (Amazon RDS) for PostgreSQL. This solution had served us well in earlier years. By early 2026, five compounding problems made the status quo unsustainable.

### Crippling query latency

Log search queries took 40–60 seconds to return results. PostgreSQL’s sequential scans and our custom indexing approach were fundamentally mismatched to full-text search and time-series access patterns. During production incidents, our engineers waited nearly a minute per query iteration. This turned rapid triage cycles into slow investigations and directly inflated our Mean Time to Resolution (MTTR).

### Escalating costs with no optimization path

Our monthly infrastructure spend was scaling linearly with data growth. Storage costs scaled linearly with data growth. We had no ability to tier data by access frequency or age. We paid premium rates for cold, rarely accessed historical logs alongside hot operational data.

### Operational overhead from self-managed Redis

We ran self-managed Redis on [Amazon Elastic Compute Cloud](https://aws.amazon.com/ec2/) (Amazon EC2) for caching. This required manual patching, had no automatic failover, and demanded manual capacity planning. It also lacked native health monitoring. Node failures required manual intervention. Our engineering hours were consumed by undifferentiated heavy lifting instead of building features.

### Scalability ceiling

PostgreSQL imposed a hard scalability limit. Query performance degraded non-linearly as data grew. Our custom indexing became increasingly complex. Horizontal scaling would have required expensive sharding with no native data lifecycle management.

### Single point of failure and zero self-service

All engineering teams depended on a single custom correlation API. This internally built service had no redundancy. No team could independently explore logs, build dashboards, or correlate events. The API team became a perpetual bottleneck, creating organizational silos that slowed incident response.

## Solution overview

Figure 1 shows both the legacy and modernized architecture. In the previous architecture, microservices on Amazon ECS emitted logs through an aspect-oriented programming (AOP) interceptor to self-hosted Redis on Amazon EC2 (with no failover and manual patching). A Custom Writer pushed data into Amazon RDS for PostgreSQL (15 TB), and a Custom API served as the sole query interface for engineers. Queries took 40–60 seconds, and the Custom API was a single point of failure.

In the modernized architecture, the same microservices on Amazon ECS emit logs through the unchanged AOP interceptor to Amazon ElastiCache for Redis. ElastiCache provides Multi-Availability Zone (Multi-AZ) failover, auto scaling, and zero-downtime patching. A Writer Service bulk-indexes data into [Amazon OpenSearch Service](https://aws.amazon.com/opensearch-service/), which stores data across three tiers: Hot (0–7 days, 10–15 ms queries), Warm (7–30 days, lower cost), and Cold (30–90 days, lowest cost). Index State Management (ISM) policies auto-tier data with rollover at 30–50 GB shards and bulk ingest optimization. OpenSearch Dashboards provides self-service access for teams with 10–15 ms query latency. Amazon CloudWatch, AWS X-Ray, and Amazon S3 (archive >90 days) provide monitoring, tracing, and long-term storage.

![Legacy architecture: microservices on Amazon ECS send logs through an AOP interceptor to self-hosted Redis on Amazon EC2, a custom writer stores them in Amazon RDS for PostgreSQL, and a single custom API serves all queries](https://d2908q01vomqb2.cloudfront.net/fc074d501302eb2b93e2554793fcaf50b3bf7291/2026/08/21/ARCHBLOG-1585-1.jpeg)

Figure 1: Bajaj General Insurance centralized observability system, legacy architecture

![Modernized architecture: microservices on Amazon ECS send logs to Amazon ElastiCache for Redis, a writer service bulk-indexes into Amazon OpenSearch Service with hot, warm, and cold tiers, and OpenSearch Dashboards provides self-service access with Amazon CloudWatch, AWS X-Ray, and Amazon S3 for monitoring and archive](https://d2908q01vomqb2.cloudfront.net/fc074d501302eb2b93e2554793fcaf50b3bf7291/2026/08/21/ARCHBLOG-1585-2.jpeg)

Figure 2: Modernized architecture with Amazon OpenSearch Service tiered storage, Amazon ElastiCache for Redis, and OpenSearch Dashboards for self-service observability

### What we changed: a 45-day transformation

Working with AWS, we completed the backend transformation in 45 days across four sprints. In our specific environment, we achieved this with zero application code changes and zero user disruption.

### Sprint 1: Amazon OpenSearch Service deployment

We deployed an [Amazon OpenSearch Service](https://aws.amazon.com/opensearch-service/) cluster configured with UltraWarm and cold storage tiers. Hot nodes handle active queries against recent data. UltraWarm stores older but still accessible logs at lower cost. Cold storage provides substantially lower per-GB costs for historical data than our previous flat-rate PostgreSQL storage.

We configured [Index State Management (ISM)](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ism.html) policies to automatically transition indices between tiers based on age. This significantly reduced the manual data lifecycle management that had consumed our database team’s time.

### Sprint 2: Amazon ElastiCache migration

We replaced self-managed Redis on Amazon EC2 with [Amazon ElastiCache](https://aws.amazon.com/elasticache/) for Redis. This delivered automatic Multi-AZ failover, elastic scaling, and zero-downtime patching. The hidden operational costs of manual Redis management were significantly reduced. Our engineers no longer spend time on patching, failover handling, or capacity planning for the caching layer.

### Sprint 3: OpenSearch Dashboards and self-service observability

We replaced the brittle custom correlation API with [OpenSearch Dashboards](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/dashboards.html). Engineering teams now have access to log exploration, visualization, and real-time monitoring capabilities through OpenSearch Dashboards. No team depends on an intermediary service or waits for another team to run queries.

### Sprint 4: Observability instrumentation

We established end-to-end observability using [Amazon CloudWatch](https://aws.amazon.com/cloudwatch/) for metrics and alerting and [AWS X-Ray](https://aws.amazon.com/xray/) for distributed tracing. This gives us visibility into both the observability system itself and the microservices it monitors.

## Architecture details

The production architecture includes the following components:

- Amazon OpenSearch Service with Multi-AZ deployment, replica shards, and three storage tiers (hot, UltraWarm, cold). Handles log ingestion, indexing, and search queries.
- Amazon ElastiCache for Redis with automatic failover across Availability Zones. Provides low-latency caching for frequently accessed data.
- Amazon ECS continues to run our application microservices. No code changes were required.
- Amazon Simple Storage Service (Amazon S3) stores cold-tier data and backups.
- Amazon CloudWatch provides infrastructure metrics, custom dashboards, and alerting.
- AWS X-Ray provides distributed tracing across microservices.

The Multi-AZ deployment across both OpenSearch and ElastiCache helps prevent data loss and service interruption during Availability Zone failures. This helps address business continuity considerations common in the financial services industry.

## Results

The migration we executed delivered measurable outcomes across four dimensions.

### Performance

| **Metric** | **Before (our legacy system)** | **After (current system)** |
|---|---|---|
| Log search query latency | 40–60 seconds | 10–15 milliseconds |
| JVM memory pressure | 60% | 35% |

We measured the improvement by comparing our current hot-tier query performance against our previous full-table-scan approach. Query times dropped from 40–60 seconds to 10–15 milliseconds on our workload. Our implementation of sub-second iterative search supports rapid incident triaging and has enabled our team to reduce MTTR.

### Cost

In our experience, implementing tiered storage optimization strategies and managed services helped drive substantial cost savings. Cold-tier data costs a fraction per GB compared to our previous flat-rate PostgreSQL storage. For current pricing details, see [Amazon OpenSearch Service pricing](https://aws.amazon.com/opensearch-service/pricing/). The hidden costs of self-managed Redis operations were significantly reduced.

### Resilience

AWS services provide transparent handling of infrastructure-level service interruptions, helping to reduce the need for manual intervention on AWS managed components.

### Operational efficiency

The migration addressed our single point of failure, significantly reduced manual database tuning and Redis maintenance, and delivered self-service observability. Engineering teams now have dashboard access without dependency on an intermediary team.

## Looking ahead

For Phase 2, we plan to introduce automated log summarization capabilities. The goal is to condense thousands of log entries into actionable root-cause summaries during incidents. For new deployments, we consider [Amazon ElastiCache for Valkey](https://aws.amazon.com/elasticache/what-is-valkey/).

## Conclusion

Our observability system modernization demonstrates that a purpose-built search engine can deliver significant results for log analytics workloads. By adopting Amazon OpenSearch Service with tiered storage, Amazon ElastiCache for Redis for managed caching, and OpenSearch Dashboards for self-service access, we achieved sub-second log search. We also project significant cost savings and significantly reduced operational bottlenecks.

In our specific environment, we completed a 45-day migration that required zero application code changes to our microservices. However, this involved significant planning, AWS expertise, and backend infrastructure work. Customer timelines and implementation approaches will vary based on their specific environment, requirements, and organizational readiness. The key is choosing managed services designed for your access patterns.

If your organization runs a centralized logging system that has outgrown its database backend, consider evaluating [Amazon OpenSearch Service](https://aws.amazon.com/opensearch-service/).

---

## About the authors
