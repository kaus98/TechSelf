---
title: "How Discord Uses Open-Source Tools for Scalable Data Orchestration & Transformation"
article: "how-discord-uses-open-source-tools-for-scalable-data-orchestration-transformatio-5aaf5913.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-uses-open-source-tools-for-scalable-data-orchestration-transformation"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:22:18+00:00"
---

# Summary: How Discord Uses Open-Source Tools for Scalable Data Orchestration & Transformation

## Summary
Discord overhauled its in-house data orchestration system, Derived, to meet growing demands for self-service and observability by adopting open-source tools. The team selected a combination of Dagster and dbt, which now powers over 2000 dbt tables. This new infrastructure provides data engineers with a "single pane of glass" for managing data assets, allowing for seamless self-service operations and enhanced data quality tracking.

## Key points
- The new system utilizes **Dagster** as the orchestrator and **dbt** for data modeling.
- Key selection criteria included declarative automation, a modern UI, reliability/scalability on **Kubernetes**, and easy integration with existing tooling.
- Dagster provides out-of-the-box support for deployment on Kubernetes and built-in declarative automation.
- The integration leverages **software-defined assets**, with dbt handling SQL templating, data quality tests, and query execution.
- Challenges overcome included solving a **dbt parallelism race condition** for incremental models and optimizing backfilling for BigQuery.
- Dagster's GraphQL interface, combined with sensors and jobs, enabled the implementation of **atomicity and data consistency** across partitions.
- Users benefit from self-serve features, such as instantly seeing why a data asset isn't updating via the automation tab.
- The team leveraged **Dagster+** (Hybrid Cloud) to accelerate development by offloading infrastructure configuration.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a modern, scalable, and self-service platform for data workflows, drastically improving observability and reducing operational overhead.
