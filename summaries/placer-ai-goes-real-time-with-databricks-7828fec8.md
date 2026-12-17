---
title: "Placer.ai goes real-time with Databricks"
article: "placer-ai-goes-real-time-with-databricks-7828fec8.md"
source: "Databricks Engineering"
url: "https://www.databricks.com/blog/placerai-goes-real-time-databricks"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:02:23+00:00"
---

# Summary: Placer.ai goes real-time with Databricks

## Summary
Placer.ai migrated its serving systems to Databricks' Lakehouse//RT, a real-time data warehouse powered by the Reyden engine, to centralize and accelerate its data delivery. This transition replaced multiple disparate systems, including a cloud data warehouse, classic SQL warehouses, and DuckDB, by serving analytics directly from governed Unity Catalog tables. The outcome was a significant improvement in performance, with p50 request latency becoming 5–6× faster, while weekly serving costs decreased by about 8% even as load increased.

## Key points
- Placer.ai serves insights for retailers, commercial real estate firms, and local governments using its lakehouse.
- The migration replaced an embedded Spark cluster, cloud data warehouse, managed key-value store, ClickHouse, and DuckDB.
- The move involved migrating 13 workloads in five weeks, with the first production workload deployed in under two weeks.
- Performance metrics showed p50 latency improvements (e.g., foot-traffic metrics dropped from 18.3 s to 3.2 s).
- Serving cost decreased by about 8% weekly while handling a 7% average load growth.
- The architecture consolidated three workloads onto one serving platform: natural-language data agent, embedded customer dashboards, and online analytics.
- Most analytical reads transitioned from complex Spark jobs to single SQL statements on Lakehouse//RT.
- The key-value store is no longer in the data agent's main serving path, and logic moved back into SQL.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a rapid, low-friction path to real-time analytics by leveraging a unified platform (Lakehouse//RT) over fragmented serving stacks. It proves that significant performance gains and cost reductions can be achieved without a massive data migration or complete business logic rewrite.
