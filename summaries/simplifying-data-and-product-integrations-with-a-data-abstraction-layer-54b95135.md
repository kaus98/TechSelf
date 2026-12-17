---
title: "Simplifying Data and Product Integrations with a Data Abstraction Layer"
article: "simplifying-data-and-product-integrations-with-a-data-abstraction-layer-54b95135.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/data-abstraction-layer/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:15:00+00:00"
---

# Summary: Simplifying Data and Product Integrations with a Data Abstraction Layer

## Summary
Uber implemented a Data Abstraction Layer (DAL) to simplify data access and allow data producers to evolve models without breaking consumer applications. The DAL acts as an RPC service, orchestrating queries across various data sources based on a logical table definition. For advertiser reporting, this allowed the reduction of report build times from weeks to months, enabling flexible data consumption by specifying only *what* data is needed.

## Key points
- The DAL sits between data consumers (e.g., front ends) and data producers, accepting requests via a `FetchData` endpoint.
- It uses configuration files and a table resolution process to generate an execution plan for data sourcing.
- Table resolution involves three phases: Schema eligibility, Dataset availability, and Column continuity.
- The DAL supports querying across multiple data technologies, including OLAP, Hive, and MySQL.
- Query generation creates database-specific queries (e.g., for `ads.realtime_metrics`) that are executed in parallel.
- Result assembly handles operations like Concatenation (for adjacent time ranges), Joins, and Rollups.
- The system allows consumers to specify only the desired schema, letting the DAL handle the retrieval and computation ("how").

## Why it matters
Software engineers and data practitioners should care because the DAL decouples data consumers from underlying data model changes, significantly reducing the complexity and time required to build new data-driven features.
