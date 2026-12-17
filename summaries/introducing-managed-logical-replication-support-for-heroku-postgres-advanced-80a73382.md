---
title: "Introducing Managed Logical Replication Support for Heroku Postgres Advanced"
article: "introducing-managed-logical-replication-support-for-heroku-postgres-advanced-80a73382.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/managed-logical-replication-support-for-postgres-advanced/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:38:40+00:00"
---

# Summary: Introducing Managed Logical Replication Support for Heroku Postgres Advanced

## Summary
Managed logical replication is now available for all Heroku Postgres Advanced databases, allowing users to stream ongoing row changes between databases or receive changes from external Postgres instances. This feature addresses customer needs for keeping databases synchronized during upgrades and building real-time data flows. Users can enable publishing and manage publications via the Heroku CLI, which handles the underlying Postgres mechanics. The outcome is a self-service, managed capability that allows users to leverage advanced Postgres replication patterns without operational friction.

## Key points
- Logical replication sends ongoing row changes from a publisher to a subscriber or vice versa.
- Publications define the tables/schemas that are replicated; they can be selected tables, all eligible tables in a schema, or all customer schemas.
- Publishing and subscribing are managed via the Heroku CLI (`heroku data:pg:logical-replication:publishing:enable` and `heroku data:pg:logical-replication:publications:create`).
- The system reads changes from the Postgres Write-Ahead Log (WAL) and uses replication slots to track progress.
- The CLI manages publications, protecting Heroku-managed roles and verifying publication ownership.
- Key operational rules include pre-creating subscriber schemas/tables, as replication does not copy DDL or sequence state.
- A dedicated publisher credential is created when publishing is enabled, and the database owner gains subscription permissions when subscribing.

## Why it matters
Software engineers and data practitioners should care because this feature enables robust, real-time data synchronization and migration strategies directly within the Heroku platform. It allows them to build complex, resilient data pipelines without managing the underlying replication topology manually.
