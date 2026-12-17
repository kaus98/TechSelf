---
title: "How Meltwater boosted Elasticsearch performance with AWS Graviton4"
article: "how-meltwater-boosted-elasticsearch-performance-with-aws-graviton4-9b2b49f2.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/how-meltwater-boosted-elasticsearch-performance-with-aws-graviton4/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:25:11+00:00"
---

# Summary: How Meltwater boosted Elasticsearch performance with AWS Graviton4

## Summary
Meltwater successfully migrated its resource-intensive warm storage tier of its Elasticsearch cluster from Intel-based I3en instances to AWS Graviton4-powered I8ge instances, completing the transition by March 2026. This infrastructure shift resulted in significant performance gains, notably reducing median search latency from over 5 seconds to under 1 second under peak load, while simultaneously achieving an 8% cost reduction for the warm tier. Furthermore, the company also migrated its vector tier to I8g and transformed its cold tier to S3-backed searchable snapshots, completing a comprehensive Graviton adoption across its data platform.

## Key points
- The core platform processes billions of daily documents from over 250,000 sources, running on a 300+ node Elasticsearch cluster in the AWS Europe (Ireland) Region.
- The warm tier migration replaced 204 I3en nodes with 180 I8ge nodes, achieving a 13% node reduction with zero downtime.
- Performance improved dramatically: median search latency dropped from $>5$ seconds (I3en) to $<1$ second (I8ge) under peak load.
- Query throughput increased by over 100% on I8ge.6xlarge compared to I3en.6xlarge.
- The vector tier migrated from 35 M7gd.16xlarge to 30 I8g.8xlarge, yielding a 33% cost reduction.
- The cold tier was transformed from Is4gen instances to searchable snapshots backed by Amazon S3, leading to an estimated $500,000 annual savings.
- The entire migration required no application code changes, making it purely an infrastructure-level operation.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a proven, high-impact path to modernizing large-scale data infrastructure using Graviton4, delivering immediate improvements in performance, cost efficiency, and operational overhead.
