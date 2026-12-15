---
title: "How to implement data retention policies with Auto-TTL"
source: "Databricks Engineering"
source_id: "databricks-engineering"
category: "company"
url: "https://www.databricks.com/blog/how-implement-data-retention-policies-auto-ttl"
author: "@databricks"
published: "2026-12-14"
fetched_at: "2026-12-15T05:12:59+00:00"
tags: []
---

# How to implement data retention policies with Auto-TTL

_Original: https://www.databricks.com/blog/how-implement-data-retention-policies-auto-ttl_

Skip to main content

- Auto-TTL turns data retention into one line of SQL: rows in Unity Catalog managed tables are deleted a set number of days after a date or timestamp column value.
- Predictive Optimization runs DELETE, PURGE and VACUUM in the background, so expired rows leave both the table and storage without a custom cleanup job.

Every table eventually needs a retention rule. Regulations such as the EU’s General Data Protection Regulation limit how long you can keep personal data, storage costs grow with every row kept past its useful life and stale records add noise for the analysts and AI agents that query them.

Deciding how long to keep data is the easy part. Enforcing it usually means a scheduled `DELETE` job for each table, a `VACUUM` schedule behind it so the files actually leave storage and someone to notice when either one fails. Across thousands of tables with different rules, that becomes a second set of pipelines to build and maintain.

This post shows how to replace those jobs with [Auto time-to-live (Auto-TTL)](https://docs.databricks.com/aws/en/tables/operations/auto-ttl), a one-line data retention policy for Databricks’ Unity Catalog managed tables. You’ll set a policy, work out when expired data is physically gone, and monitor the deletes.

## What is Auto-TTL?

[Auto-TTL](https://docs.databricks.com/aws/en/tables/operations/auto-ttl) is a generally available capability that deletes rows from Unity Catalog managed tables a set number of days after the value in a date or timestamp column. You declare the rule on the table. [Predictive Optimization](https://docs.databricks.com/aws/en/optimizations/predictive-optimization) then deletes expired rows and clears their files from storage in the background, with no cleanup pipeline to write or schedule.

Auto-TTL works on managed Delta Lake tables, managed Apache Iceberg™ tables and streaming tables in Apache Spark™ Declarative Pipelines. Since its release in June 2026, hundreds of customers have used it to clean up petabytes of data.

> “Auto-TTL was simple to set up and has already helped us clean up hundreds of terabytes of data. It has also strengthened our data governance by giving us a clear, reliable way to define and enforce record retention policies.” - Gaetan, CTO, Yottaa

One policy covers the most common retention needs:

- Control storage costs by removing records after their useful life
- Enforce time-based retention requirements consistently across tables
- Complete deletion workflows by starting the clock from a field such as `created_at`

## How to set up Auto-TTL in 3 steps

### Step 1: Check the requirements

Before you add a policy, confirm three things:

1. The table is a Unity Catalog managed table. To use Auto-TTL on an external table, first convert it with ALTER TABLE ... SET MANAGED, which keeps the table’s name, permissions and history. Catalog commits let external engines keep writing to the table safely after conversion.
2. Predictive Optimization is on. It’s on by default, and turning it off for a table stops Auto-TTL from running.
3. You have `MODIFY` permission on the table and Databricks Runtime 17.3 or above. Earlier runtimes can’t set a policy, but they can still read and write to tables that have one.

### Step 2: Add a retention policy

A policy has two parts: an expiration period in days and a time-to-live column: `DATE`, `TIMESTAMP` or `TIMESTAMP_NTZ`.

The following examples make each row eligible for deletion 30 days after its `created_at` value:

sql

```sql
-- Set the TTL policy on table creation
CREATE STREAMING TABLE my_streaming_table
DELETE ROWS 30 DAYS AFTER created_at
AS SELECT * FROM STREAM(source);

-- Set the TTL policy on an existing table
ALTER TABLE my_catalog.my_schema.my_table
DELETE ROWS 30 DAYS AFTER created_at;
```

### Step 3: Confirm the policy is active

Check the table properties:

sql

```sql
SHOW TBLPROPERTIES my_catalog.my_schema.my_table;
```

The policy is active when `autottl.expireInDays` and `autottl.timestampColumn` appear in the output. To remove it later, run `ALTER TABLE ... DROP ROW DELETION`.

## How does Auto-TTL work?

Auto-TTL handles both halves of deletion: removing rows from the table and removing their data from storage. After a row expires, Predictive Optimization runs `DELETE`, then `VACUUM`. On tables with [deletion vectors](https://docs.delta.io/delta-deletion-vectors/), it also runs `PURGE` in between to rewrite files without the deleted rows.

![image1.png](https://www.databricks.com/sites/default/files/blog_images/how-to-implement-data-retention-policies-with-blog-img-1.png) *Figure 1: A row with time column value t moves through four phases before*`VACUUM`*removes its files. X is the expiration period and R is the deleted-file retention duration.*

These operations run asynchronously, so a 30-day policy doesn’t mean the data is gone on day 30. `DELETE` and `VACUUM` can each lag by up to three days. Between them sits the table’s [deleted-file retention duration](https://docs.databricks.com/aws/en/tables/history#data-retention), seven days by default, when deleted rows are still reachable through time travel.

### Pick an expiration period for a hard deletion deadline

If data must be out of storage by a fixed deadline, work backward from it:

plaintext

```plaintext
expiration_days = target_days - 6 - deleted_file_retention_days
```

To remove rows from storage within 30 days on a table with the default seven-day retention, set the policy to 17 days. Exact timing isn’t guaranteed and varies with system load, so confirm deletions with the monitoring query in the next section.

## How to monitor Auto-TTL

The [Predictive Optimization system table](https://docs.databricks.com/aws/en/admin/system-tables/predictive-optimization) records every Auto-TTL operation, including failures and estimated Databricks Unit (DBU) consumption. This query returns all Auto-TTL operations from the past seven days:

sql

```sql
WITH tables_with_deletes AS (
  SELECT DISTINCT catalog_name, schema_name, table_name
  FROM system.storage.predictive_optimization_operations_history
  WHERE
    operation_type = 'DELETE'
    AND timestampdiff(day, start_time, now()) < 7
)
SELECT hist.*
FROM system.storage.predictive_optimization_operations_history AS hist
INNER JOIN tables_with_deletes AS t
  ON hist.catalog_name = t.catalog_name
  AND hist.schema_name = t.schema_name
  AND hist.table_name = t.table_name
WHERE
  hist.operation_type IN ('DELETE', 'PURGE', 'VACUUM')
  AND timestampdiff(day, hist.start_time, now()) < 7
ORDER BY hist.start_time DESC;
```

For a single table, `DESCRIBE HISTORY` lists the same operations. To hear about failures, create an [alert](https://docs.databricks.com/aws/en/sql/user/alerts/) on a query that checks the system table for failed operations.

## What’s next for Auto-TTL

Auto-TTL is the first step toward Predictive Optimization managing the full data lifecycle. Next, we’re working on tag-based policies that set retention across many tables at once, more expressive expiration rules and automated policy recommendations. Archival and tiering for data you must keep but rarely read are also on the roadmap, along with Auto-TTL observability in [Governance Hub](https://docs.databricks.com/aws/en/admin/governance-hub/).

## Get started

Pick one table with a clear retention rule, add a policy with `ALTER TABLE ... DELETE ROWS` and check the system table over the following days. The [Auto-TTL documentation](https://docs.databricks.com/aws/en/tables/operations/auto-ttl) covers streaming tables, cost queries and limitations in full.

## FAQs

### Which tables support Auto-TTL?

Auto-TTL works on Unity Catalog managed Delta Lake tables, managed Apache Iceberg tables and streaming tables in Spark Declarative Pipelines. It isn’t supported on materialized views or external tables. You can convert an external table with `ALTER TABLE ... SET MANAGED`.

### How long does Auto-TTL take to permanently delete data?

Data is physically removed up to six days plus the deleted-file retention duration after a row expires. With the default seven-day retention, that’s up to 13 days after expiration. Exact timing isn’t guaranteed, so subtract this window from your target when you choose the expiration period.

### Does Auto-TTL require Predictive Optimization?

Yes. Predictive Optimization runs the `DELETE`, `PURGE` and `VACUUM` operations behind Auto-TTL. If you turn it off for a table, Auto-TTL stops running on that table.

### How do I verify that Auto-TTL deleted my data?

Query `system.storage.predictive_optimization_operations_history` for `DELETE`, `PURGE` and `VACUUM` operations, or run `DESCRIBE HISTORY` on the table. The system table also reports failures and estimated DBU usage.

### Can I stream from a table that uses Auto-TTL?

Yes, as long as you set [skipChangeCommits](https://docs.databricks.com/aws/en/structured-streaming/delta-lake#ignore-changes) on the streaming read. Auto-TTL deletes appear as data changes, and without that option the stream fails when rows are deleted.

Related tags:

[Lakehouse](https://www.databricks.com/blog/tag/lakehouse), [Best Practices](https://www.databricks.com/blog/tag/best-practices) and [Lakehouse Architecture](https://www.databricks.com/blog/tag/lakehouse-architecture)

### Get the latest posts in your inbox

Subscribe to our blog and get the latest posts delivered to your inbox.

## Sign up

[View all blogs](https://www.databricks.com/blog)
