---
title: "DuckLabs Extends DuckDB across Many Nodes with DuckDB Scales"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/ducklabs-db-scales/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Robert Krzaczyński"
published: "2026-12-13"
fetched_at: "2026-12-14T14:20:15+00:00"
tags: ["ducklabs db scales", "AI", "ML & Data Engineering", "Scaling", "Amazon", "duckdb", "AWS"]
---

# DuckLabs Extends DuckDB across Many Nodes with DuckDB Scales

_Original: https://www.infoq.com/news/2026/12/ducklabs-db-scales/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) DuckLabs Extends DuckDB across Many Nodes with DuckDB Scales

[AI, ML & Data Engineering](https://www.infoq.com/ai-ml-data-eng/)

[QCon Architect Certification (online, Jan 22): Strengthen how you make & communicate architecture decisions.](https://certification.qconferences.com/architecture?utm_source=infoq&utm_medium=referral&utm_campaign=topblackribbon_qcertification-architecture27 )

Dec 13, 2026 2 min read

by

- [Robert Krzaczyński](https://www.infoq.com/profile/Robert-Krzaczy%C5%84ski/)

#### Follow us on

DuckLabs has introduced [DuckDB Scales](https://ducklabs.com/news/2026/12/01/duckdb-scales), an extension that lets DuckDB run a single analytical query across many nodes while keeping DuckDB’s SQL dialect. It is available as a preview in [Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/use-duckdb.html), with an open-source release planned for the first half of 2027.

Data is stored in object storage like Amazon S3, using formats such as DuckLake or Iceberg. A coordinator divides an optimized logical plan into stages and tracks when inputs are ready. Workers receive SQL tasks for specific input files, execute them locally using multiple threads, and exchange intermediate results as files on shared storage, avoiding direct communication. According to DuckLabs, failed tasks can be retried due to file-based exchanges. Tasks are idempotent, ensuring at least-once delivery, with the first successful attempt being committed and duplicates discarded.

![duckdb scales](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/news/2026/12/ducklabs-db-scales/en/resources/1Zrzut ekranu 2026-12-13 o 16.28.29-1797176399638.png)  
 *Source: ducklabs.com*

Speculative execution is meant to protect small queries. DuckLabs says Scales starts the full query on a single DuckDB process next to the coordinator and, a few seconds later, starts the distributed plan. Whichever finishes first wins and the other run is cancelled, so tiny work often never pays the cluster startup cost. For aggregations, workers pre-aggregate locally, write partial results into hash buckets on object storage by grouping key, then finalize each bucket in a later stage before the coordinator returns the result.

DuckLabs shared results from tests using a massive 100 TB dataset with 866 billion rows on Graviton4 EC2 servers. For an aggregation query, 64 workers took 37.5 seconds, 128 workers took 21.1 seconds, and 256 workers finished in 11.1 seconds, achieving a 3.38× speed improvement. They also reported a scanning speed of about 54 billion rows per second. Overall, using 256 workers, the average query time was 57.1 seconds, compared to 1.19 hours for a single-node setup with DuckDB the previous year.

Availability is Athena-first. DuckLabs says focusing on one managed environment lets the team harden the distributed engine before a broader release, and that Scales targets the long-tail of queries over lake datasets that can exceed a petabyte. On Reddit, one user [wrote](https://www.reddit.com/r/dataengineering/s/ws5P2pDGpv):

> Interesting shifts happening around DuckDB and Athena. Do we think people are going to stay with Athena after the move or migrate to other platforms that are still using Trino implementations?

The question comes up alongside Athena's current options with Trino and Spark, and now DuckDB Scales is introducing another engine choice in the serverless landscape. DuckLabs envisions Scales available wherever DuckDB operates, whether in the cloud, on-premises, or on smaller devices, with an open-source release expected in the first half of 2027.

## About the Author

#### **Robert Krzaczyński**
