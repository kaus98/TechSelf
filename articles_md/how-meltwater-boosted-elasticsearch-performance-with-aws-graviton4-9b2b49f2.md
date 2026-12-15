---
title: "How Meltwater boosted Elasticsearch performance with AWS Graviton4"
source: "AWS Architecture Blog"
source_id: "aws-architecture-blog"
category: "company"
url: "https://aws.amazon.com/blogs/architecture/how-meltwater-boosted-elasticsearch-performance-with-aws-graviton4/"
author: ""
published: "2026-12-07"
fetched_at: "2026-12-14T11:31:06+00:00"
tags: []
---

# How Meltwater boosted Elasticsearch performance with AWS Graviton4

_Original: https://aws.amazon.com/blogs/architecture/how-meltwater-boosted-elasticsearch-performance-with-aws-graviton4/_

In early 2025, [Meltwater](https://www.meltwater.com/) began evaluating [AWS Graviton4](https://aws.amazon.com/ec2/graviton/)-based [Amazon Elastic Compute Cloud (Amazon EC2)](https://aws.amazon.com/ec2/) instances as the next step in a multi-year Graviton adoption journey. By early 2026, the migration of the warm storage tier, the largest and most resource-intensive segment of the cluster, was complete. This post describes the technical approach, the results observed, and the considerations that shaped the migration.

At the heart of Meltwater’s platform is a massive data ingestion and search engine. It processes billions of new documents daily from over 250,000 sources, serving millions of search requests to help customers track conversations as they happen. The core of this capability is a self-managed Elasticsearch cluster spanning over 300 nodes in the AWS Europe (Ireland) Region.

The previous-generation I3en instances powering the warm tier were showing signs of overload under Meltwater’s growing data volumes. As the platform scaled to serve its global customer base with real-time media monitoring, maintaining sub-second search latency became increasingly challenging on aging hardware. The team evaluated Amazon EC2 I8ge instances, storage-optimized instances powered by AWS Graviton4 processors and equipped with 3rd generation AWS Nitro SSDs, as a replacement.

## About Meltwater

Meltwater is the world’s leader in media intelligence, helping organizations measure and manage their communications efforts across online news, social media, broadcast, and print. The company serves over 27,000 customers globally, including many of the world’s most admired brands, providing the real-time insights they need to stay informed and make better decisions.

## Background: Meltwater’s Elasticsearch architecture

Meltwater’s Elasticsearch cluster is organized into four distinct tiers, each optimized for a different access pattern:

- Hot tier: Handles real-time indexing and the most latency-sensitive search queries. Runs on compute-optimized instances with local NVMe storage. This tier has evolved rapidly through multiple Graviton generations, from C6gd to C7gd, then M7gd (when the team realized they needed more RAM), I8g (while M8gd was not yet generally available in Ireland), and most recently M8gd (since its general availability launch in Ireland in March 2026).
- Warm tier: Stores the bulk of searchable data. This tier serves the majority of daily search volume and is the largest by instance count. Previously ran on 204 Amazon EC2 I3en instances. These Intel-based, storage-optimized instances first launched in 2019. Meltwater started 2025 with 165 I3en.6xlarge nodes but was forced to scale up to 204 throughout the year because of increasing search load.
- Cold tier: Holds older data with lower query frequency. Has always run on Is4gen (Graviton-based) instances, never Intel.
- Vector tier: Supports vector search workloads, including Meltwater’s multi-turn agent Elasticsearch cluster. Runs on Amazon EC2 I8g instances.

The warm tier was the primary target for the Graviton4 migration because of its scale and direct impact on search performance for end users.

## Why Graviton4

To meet these demands, the team evaluated storage-optimized Amazon EC2 instances powered by AWS Graviton4 processors as a replacement for the warm tier.

Key factors in the evaluation:

- Storage density and I/O throughput: I8ge instances provide a comparable vCPU-to-storage ratio as I3en, with significantly improved NVMe performance from 3rd generation Nitro SSDs.
- Processor generation: AWS Graviton4 delivers improved per-vCPU compute performance over the 7-year-old Intel-based processors in I3en.
- Operational compatibility: Meltwater’s Elasticsearch deployment runs on Linux with no x86-specific dependencies, making the Arm64 transition straightforward.

## Migration approach

The migration was executed in phases over several weeks:

1. Benchmarking (August to December 2025): Meltwater ran I8ge instances in a dev environment against production-equivalent workloads. The benchmarking validated performance improvements across search, indexing, and analytics operations.
2. Capacity coordination: Because I8ge instances were not yet generally available in the Europe (Ireland) Region at the time, Meltwater worked with AWS to secure capacity reservations across multiple Availability Zones. Instances were delivered in phases: an initial batch in January 2026, followed by additional capacity in February and March 2026.
3. Data migration (January 2026): Over a single weekend, Meltwater decommissioned 136 I3en instances and replaced them with 120 I8ge instances, bringing the warm tier from 204 down to 68 I3en plus 120 I8ge nodes. The migration was timed to coincide with lower weekend traffic, allowing the team to validate cluster stability before weekday peak loads resumed.
4. Incremental scale-out (February to March 2026): As additional I8ge capacity became available in a third Availability Zone, Meltwater integrated 60 more I8ge instances and terminated the remaining I3en nodes.
5. Completion (March 2026): The warm tier migration concluded with approximately 180 I8ge instances replacing the original 204 I3en instances. Fewer nodes serving the same data with improved performance.

No application code changes were required. The migration was entirely an infrastructure-level operation.

## Results

The migration delivered measurable gains across performance, operational efficiency, and cost.

### Performance

**Warm tier (I3en → I8ge):**

- Search and aggregation latency: Under peak load, I8ge instances maintain a median search time of under 1 second, while the I3en system struggled to keep median search time below 5 seconds. The performance gap widens significantly under stress. When the system is under more load, the differences in latency (especially the median) become much larger. Meltwater’s workloads combine search with aggregations, so these results reflect the combined search-plus-aggregation performance that end users experience.

![Line chart of total search time across warm tier nodes, lower in the I8ge period than the I3en period despite higher query volume](https://d2908q01vomqb2.cloudfront.net/fc074d501302eb2b93e2554793fcaf50b3bf7291/2026/12/01/ARCHBLOG-1752-1.png)

Figure 1: The sum of time spent serving searches across all nodes in the warm tier of the Elasticsearch cluster. In November 2025, the warm tier had 204 I3en.6xlarge nodes. By April 2026 it had 180 I8ge.6xlarge nodes. The load on the system fluctuated during the rollout period. Since January 2026 it has been steadily growing, so the 180 nodes in April are serving approximately 30% higher query volume while still spending less combined search time than the 204 nodes did in December and early January

- 95th percentile search request latency: Comparing May 2026 (I8ge) against December 2025 (I3en) using a 6-month time shift, the worst-case 95th percentile latency is significantly better on Graviton4.

![Chart of 95th percentile search latency, much lower in the May 2026 I8ge period than the December 2025 I3en period](https://d2908q01vomqb2.cloudfront.net/fc074d501302eb2b93e2554793fcaf50b3bf7291/2026/12/01/ARCHBLOG-1752-2.png)

Figure 2: 95th percentile search request latency (seconds). Red shows December 2025 (I3en era), yellow shows May 2026 (I8ge era). The worst-case latency improved significantly on Graviton4. Note: this production view also reflects the hot tier hardware change from I8g to M8gd, which benefits short time-range queries

- Controlled benchmark (July 2025): Running the same load simultaneously against 2 I3en nodes and 2 I8ge nodes, the median latency on I8ge was consistently lower, providing a direct comparison without the confounding variable of hot tier hardware changes.

![Chart of median search latency under identical load, consistently lower on two I8ge nodes than two I3en nodes](https://d2908q01vomqb2.cloudfront.net/fc074d501302eb2b93e2554793fcaf50b3bf7291/2026/12/01/ARCHBLOG-1752-3.png)

Figure 3: Median search latency under identical load, 2 I3en nodes (red) compared to 2 I8ge nodes (yellow). This controlled benchmark from July 2025 isolates the warm tier performance difference without hot tier variables

- Query throughput: I8ge.6xlarge can handle more than 100 percent higher queries per second (QPS) compared to I3en.6xlarge while still delivering better median and 95th percentile search latency.
- Indexing throughput: 100 percent increase in documents indexed per second per core.
- Overall performance characterization: More than 2x performance compared to I3en instances across search, indexing, and analytics.

**Vector tier (M7gd → I8g):**

The vector cluster migration from 35 M7gd.16xlarge instances to 30 I8g.8xlarge instances delivered multiple benefits:

- 33 percent cost reduction: 30 I8g.8xlarge instances replaced 35 M7gd.16xlarge instances.
- New capabilities unlocked: The 4x disk size of I8g compared to equivalently sized M7gd instances supported filters and queries on body and ingress fields, which was only possible because of the additional local storage. This expanded the feature set available to Meltwater’s AI-powered search agents.
- Latency: 95th percentile query latency for weekly queries is generally faster on I8g, though with occasional spikes where I8g is slower because of fewer total CPU cores across the smaller fleet.

**Cold to frozen tier (Is4gen → searchable snapshots on S3):**

Meltwater also completed a transformation of the cold storage tier, decommissioning all Is4gen instances and migrating to Elastic’s searchable snapshots feature backed by [Amazon Simple Storage Service (Amazon S3)](https://aws.amazon.com/s3/). This architecture decouples storage from compute: older data now resides on S3 while remaining fully queryable.

- All Is4gen nodes decommissioned: The entire Is4gen fleet (previously approximately 100 nodes) has been decommissioned.
- $500,000 annual savings: The shift from dedicated storage-dense instances to S3-backed searchable snapshots reduced infrastructure costs.
- Retained query capability: Despite the architectural shift, historical data remains searchable with acceptable latency for the access patterns typical of older content.

### Operational efficiency

- 13 percent node reduction: 180 I8ge instances replaced 204 I3en instances, reducing operational overhead while maintaining the same data capacity.
- Zero downtime: The migration was performed with no service interruption. Data was rebalanced across new nodes while the cluster continued serving production traffic.
- Zero code changes: No modifications to Elasticsearch configuration, application code, or deployment pipelines were required.

### Cost

- The reduction from 204 to approximately 180 instances, combined with the improved price-performance of Graviton4, resulted in an 8 percent cost reduction for the warm tier.
- With I8g and I8ge reaching general availability in the Europe (Ireland) Region in February 2026, AWS Savings Plans now apply to these instances, providing additional cost optimization opportunities.

## Broader Graviton adoption at Meltwater

The warm tier migration is part of a broader Graviton adoption strategy at Meltwater. As a company processing billions of documents and serving real-time insights to thousands of customers worldwide, infrastructure efficiency directly translates to business agility, so Meltwater can scale its media intelligence platform while managing costs.

| **Cluster Tier** | **Previous Instance** | **Current Instance** | **Generation** | **Status** |
|---|---|---|---|---|
| Hot | C6gd → C7gd → M7gd → I8g | M8gd | Graviton4 | Active (evolving) |
| Warm | I3en | I8ge | Graviton4 | Complete |
| Vector | M7gd | I8g | Graviton4 | Complete |
| Cold/Frozen | Is4gen (~100 nodes) → I8ge (~10 nodes) | Searchable snapshots (S3) & I8ge | Graviton4 | Complete |
| Alerting & Sampling | C6g → C7g | C8g | Graviton4 | Active (evolving) |

Meltwater is also evaluating next-generation Graviton-based instances as they become available.

## Lessons learned

1. Start with benchmarking on representative workloads – Meltwater ran I8ge against production-equivalent data and query patterns for several months before committing to the migration. This removed uncertainty from the decision.
2. Plan for regional instance availability – New instance types might not be available in all Regions or Availability Zones at launch. Meltwater worked with AWS to coordinate capacity reservations ahead of general availability, which required lead time and planning.
3. Migrate during low-traffic windows – Executing the bulk data migration over a weekend allowed the team to validate cluster health before peak weekday traffic, reducing risk.
4. Fewer, more capable nodes simplify operations – The move from 204 to approximately 180 instances reduced the operational surface area. Fewer nodes to monitor, patch, and replace, without sacrificing capacity or performance.
5. Graviton migrations for Elasticsearch are infrastructure-only – Because Elasticsearch runs on the JVM and Meltwater’s deployment had no x86-specific dependencies, the migration required no code changes. Teams running similar JVM-based workloads can expect a comparable experience.

## Looking ahead

Meltwater continues to evaluate new AWS Graviton-based instance types as they become available. With the cold storage tier transformation now complete, the team is exploring Elastic’s stateless architecture for future cluster designs. That transformation delivered $500,000 in annual savings by decommissioning all Is4gen nodes in favor of S3-backed searchable snapshots. These optimizations are part of Meltwater’s continued investment in delivering faster, more comprehensive media intelligence to their global customer base, making sure that as data volumes grow, the platform scales efficiently on AWS.

> *“Before we began the I8ge benchmarks we expected that they were going to be faster than I3en instances, but we were still pleasantly surprised to see just how much better they were, in every aspect that we care about.*
>
> *When the benchmarks concluded the priorities immediately shifted into how to secure enough I8ge instances in the right AWS region as quickly as possible, because replacing all the existing instances in the entire warm tier was a no brainer.*
>
> *One additional complexity during this project was the fact that Meltwater launched a series of new features during the end of 2025 that turned out to be very popular amongst our users. That new increase in application usage caused the load on the system to go up as well. That meant that our estimates on how many I8ge instances we actually needed also had to be increased (in the end by more than 30%) while we waited for them to be available.*
>
> *When they finally arrived the positive effects were immediate and the system performance improved dramatically, literally from one day to the other. We could have a sigh of relief and shift the search team priorities back to features again and scale down on our system stability efforts.*
>
> *We are very grateful for the level of support we were given by the enterprise support team and our TAM during this project, without them this transition would have taken longer and required more planning and navigating uncertainty.*
>
> *We also hope that the AWS Graviton team keeps up the good work and continue to deliver on this positive trajectory they are on. We are already looking forward to what the Graviton 5 generation will be able to achieve.”*
>
> — Karl Neyvaldt, Director of Search, Meltwater

## Conclusion

Migrating the warm tier of an over 300 node Elasticsearch cluster from I3en to I8ge instances delivered measurable improvements in search, indexing, and analytics performance while reducing the total node count by 13 percent. The migration of the warm tier required no code changes and was completed with zero downtime. The performance gains also helped Meltwater rearchitect their cold storage tier, decommissioning all Is4gen nodes in favor of S3-backed searchable snapshots and bringing total annual savings to $500,000. Across all tiers combined, the total node count fell by 23 percent.

For organizations running large-scale Elasticsearch or similar storage-intensive workloads, AWS Graviton4-based instances can offer a direct path to improved performance and operational efficiency. To learn more, see [AWS Graviton](https://aws.amazon.com/ec2/graviton/) and the storage-optimized [Amazon EC2 instance types](https://aws.amazon.com/ec2/instance-types/).

---

## About the authors
