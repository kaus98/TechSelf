---
title: "Leveraging Change Data Capture For Database Migrations At Scale — Squarespace Engineering Blog"
article: "leveraging-change-data-capture-for-database-migrations-at-scale-squarespace-engi-c08e96c8.md"
source: "Squarespace Engineering"
url: "https://engineering.squarespace.com/blog/2025/leveraging-change-data-capture-for-database-migrations-at-scale"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:44:45+00:00"
---

# Summary: Leveraging Change Data Capture For Database Migrations At Scale — Squarespace Engineering Blog

## Summary
Squarespace leveraged Change Data Capture (CDC) to migrate numerous production databases from PostgreSQL to CockroachDB (CRDB) while maintaining live service. The core process involved streaming data changes from PostgreSQL's Write-Ahead Log (WAL) via Debezium into Kafka, which were then consumed by custom Apache Beam pipelines to write to CRDB. This setup achieved near real-time synchronization, with most systems reaching >99.99% data freshness before cutover, allowing for seamless traffic redirection.

## Key points
- **Goal:** Migrate PostgreSQL databases to CockroachDB (CRDB) to achieve horizontal scaling and reduce downtime risk.
- **CDC Mechanism:** Used PostgreSQL's logical decoding plugin (`pgoutput`) to stream changes from the WAL.
- **Data Ingestion:** Debezium was used to capture changes and funnel them into Kafka topics in Avro format.
- **Processing:** Custom Apache Beam consumers processed Kafka events, performing upserts/writes into CRDB, with pipelines being transactional and checkpointed.
- **Performance:** Snapshot speeds reached 60k rows per second, depending on database load.
- **Safety Net:** A fallback pipeline mirrored CRDB events back to Postgres via a separate Kafka queue for rapid rollback.
- **Challenges:** Addressed referential integrity issues by temporarily disabling constraints and using persistent retries.
- **Deployment:** The entire streaming infrastructure was deployed on Google Cloud's Dataflow Runner.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust, scalable pattern for zero-downtime database migrations using industry-standard tools (CDC, Kafka, Beam). It provides a blueprint for managing complex data consistency challenges during large-scale system transitions.
