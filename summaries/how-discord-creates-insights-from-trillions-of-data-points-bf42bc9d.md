---
title: "How Discord Creates Insights from Trillions of Data Points"
article: "how-discord-creates-insights-from-trillions-of-data-points-bf42bc9d.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-creates-insights-from-trillions-of-data-points"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:16:44+00:00"
---

# Summary: How Discord Creates Insights from Trillions of Data Points

## Summary
Discord processes over 15 trillion raw data records daily, transforming them into a structured, multi-petabyte data warehouse in BigQuery using a system called *Derived*. The system manages a complex Directed Acyclic Graph (DAG) of derived tables, ensuring data is updated automatically and consistently. The evolution from MVP to Version Three focused on automating builds, improving ergonomics, and enhancing reliability through testing. The outcome is a self-serve platform allowing various teams to easily manage and leverage massive datasets for product decisions and ML training.

## Key points
- The raw data volume exceeds 15 trillion records, with billions generated daily, processed using 30,000 vCPUs in the cloud.
- *Derived* manages a complex DAG of derived tables, which are defined by SQL and represent data transformations.
- Key requirements included self-serve modification, audit trails, data lineage/catalog primitives, and integration with privacy controls.
- Version One introduced SQL-defined tables, leveraging Airflow for scheduling, and supported 'Replace', 'Append', and 'Merge' strategies.
- Version Two introduced YAML configuration, allowing for easier dependency definition across various schedules/strategies.
- Version Three focused on automation, implementing CLI tools for local testing and CI deployment to shadow production environments.
- The system allows users to define tables without needing to know the specific DAG structure, as the system infers it from the SQL.

## Why it matters
Software engineers and data practitioners should care because *Derived* provides a robust, self-serve framework for building and maintaining complex data pipelines on massive scales, significantly reducing operational overhead.
