---
title: "AWS Previews Aurora PostgreSQL Integration with S3 Tables"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/postgresql-s3-tables-integration/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Sergio De Simone"
published: "2026-12-15"
fetched_at: "2026-12-15T11:03:23+00:00"
tags: ["postgresql s3 tables integration", "Development", "Architecture & Design", "AI", "ML & Data Engineering", "S3", "OLAP", "Postgres", "Data Lake"]
---

# AWS Previews Aurora PostgreSQL Integration with S3 Tables

_Original: https://www.infoq.com/news/2026/12/postgresql-s3-tables-integration/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) AWS Previews Aurora PostgreSQL Integration with S3 Tables

[AI, ML & Data Engineering](https://www.infoq.com/ai-ml-data-eng/)

[QCon Architect Certification (online, Jan 22): Strengthen how you make & communicate architecture decisions.](https://certification.qconferences.com/architecture?utm_source=infoq&utm_medium=referral&utm_campaign=topblackribbon_qcertification-architecture27 )

Dec 15, 2026 2 min read

by

- [Sergio De Simone](https://www.infoq.com/profile/Sergio-De-Simone/)

#### Follow us on

AWS has introduced a [fully managed integration between Amazon Aurora PostgreSQL and Amazon S3 Tables](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-s3-tables-preview/) currently in preview. It continuously replicates data from Aurora PostgreSQL to S3 Tables in the open Apache Iceberg format, eliminating the need for developers to build and maintain their own data pipelines.

> With this integration, you and your AI agents can analyze operational data within minutes of a change, alongside the rest of the data in your data lake. For example, you can run dashboards and reports on data that is minutes old.

Replication can be configured at the database, schema, or table level, with the option to exclude sensitive information such as personally identifiable information. Following the initial synchronization, the integration uses Change Data Capture (CDC) to continuously capture and replicate inserts, updates and deletes.

The integration supports [automatic scheme evolution](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/s3tables-integration.schema-changes.html), automatically propagating schema changes to S3 Tables, including adding, dropping, or renaming columns, as well as adding new tables.

Once replicated to S3 Tables, data can be queried with Amazon Athena, Amazon Redshift, Amazon EMR, Aurora, or any Apache Iceberg-compatible engine, enabling online analytic processing (OLAP).

Dweep Sharma, the AWS software development manager leading the project, emphasized on LinkedIn that the integration provides developers with a ready-made solution that [free them from having to build an ETL pipeline](https://lnkd.in/p/eNT7jY6T), while minimizing the impact on the primary database.

According to AWS, it takes just minutes for replicated data to appear in the target after the transaction commits. In an independent test, [Suzuky Ryo reported that the integration became active in about 5 minutes](https://dev.classmethod.jp/en/articles/aurora-postgresql-s3-tables-integration/) after the creation, while subsequent INSERT, UPDATE, DELETE operations, as well as the addition of columns with no default values, showed up in Athena queries in less than two minutes.

While AWS's integration may be the simplest way to replicate PostgreSQL data to Amazon S3 Tables, [streambed](https://streambed.dev/) is an open-source alternative offering similar capabilities. Built on Apache Iceberg, DuckDB, Parquet, it supports the Postgres wire protocol. Being [open source](https://github.com/viggy28/streambed), streambed allows users to inspect, replace, or self-host any component of the stack.

[Online analytic processing](https://www.infoq.com/olap/) involves running complex, multidimensional queries on large amounts of historical or aggregated data for reporting and business intelligence, such as sales across regions, products, and time periods. OLAP workloads are usually carried through scanning and aggregating big dataset with the main requirement of not slowing down live apps. They commonly rely on columnar storage formats and table formats such as [Parquet](https://www.databricks.com/blog/what-is-parquet) and [Amazon Iceberg](https://aws.amazon.com/data/apache-iceberg).

## About the Author

#### **Sergio De Simone**
