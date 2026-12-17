---
title: "AWS helps agents do more with your data"
article: "aws-helps-agents-do-more-with-your-data-ab5c1cf7.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:30:06+00:00"
---

# Summary: AWS helps agents do more with your data

## Summary
AWS is enhancing its data foundation with agent-ready capabilities across databases, analytics, and business context to enable applications to run at machine speed. Key innovations include Aurora branching and data groups, DuckDB integration into Amazon Athena for faster/cheaper querying, and the general availability of AWS Context for shared business understanding. These features allow organizations to put decades of accumulated data expertise to work by enabling agents to test more ideas, investigate more questions, and act with greater confidence.

## Key points
- **Agent-Ready Databases (Amazon Aurora):** Features like database branching provide isolated, secure copies of production data for agents, while data groups allow packing over a thousand independent, encrypted databases into one cluster.
- **Data Cluster Groups:** Enables partitioning application data across many clusters while operating them as one group, allowing scaling out without rearchitecting.
- **Operational Data Integration:** Aurora PostgreSQL integration with Amazon S3 Tables continuously replicates operational data as Apache Iceberg tables into the data lake.
- **Faster Analytics (DuckDB in Athena):** Amazon Athena is now powered by DuckDB, running queries up to twice as fast and costing up to 50% less for large datasets.
- **DuckDB Scales:** Allows a single query to process tens of terabytes across multiple servers automatically.
- **AWS Context (General Availability):** Creates a living map of business terms, rules, and policies, allowing agents to query relevant knowledge instead of isolated sources.
- **Context Benefits:** Agents inherit IAM permissions, and the context graph learns from usage, improving accuracy across the organization.
- **Real-World Results:** BBVA saw agent accuracy rise from 54% to 89% (and up to 97% after corrections) using AWS Context.

## Why it matters
Software engineers and data practitioners should care because these innovations remove the data bottleneck, allowing them to build, test, and deploy agent-powered applications faster and more economically. This means they can leverage existing organizational data expertise to solve complex business problems with higher accuracy.
