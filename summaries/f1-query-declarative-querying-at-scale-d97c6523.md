---
title: "F1 Query: Declarative Querying at Scale"
article: "f1-query-declarative-querying-at-scale-d97c6523.md"
source: "Data Warehousing & Data Engineering Papers"
url: "https://www.vldb.org/pvldb/vol11/p1835-samwel.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:11:54+00:00"
---

# Summary: F1 Query: Declarative Querying at Scale

## Summary
F1 Query is a stand-alone, federated query processing platform that executes SQL queries across various file-based formats and storage systems like Bigtable and Spanner. It unifies the traditionally distinct workloads of OLTP point queries, low-latency OLAP querying, and large ETL pipelines. F1 Query supports a unified view over fragmented data, leverages datacenter resources for high throughput/low latency, and achieves high scalability through computational parallelism. The outcome is a flexible, one-size-fits-all querying system that significantly reduces the need for hard-coded data processing pipelines.

## Key points
- Executes SQL queries against diverse data sources and storage systems (e.g., Bigtable, Spanner, Google Spreadsheets).
- Simultaneously supports three workload types: OLTP point queries, low-latency OLAP, and large ETL pipelines.
- Architecture decouples data storage from query processing, allowing it to serve all data within a datacenter.
- Supports three execution modes: single-node (for small queries), low-overhead distributed (for large queries), and reliable batch (using MapReduce).
- Features high extensibility via User-Defined Functions (UDFs), User-Defined Aggregate Functions (UDAs), and Table-Valued Functions (TVFs).
- The F1 Master monitors execution and manages F1 servers, while servers and workers are generally stateless for easy scaling.
- Addresses data fragmentation by providing a unified view across multiple storage silos.

## Why it matters
Software engineers and data practitioners should care because F1 Query provides a unified, declarative platform capable of handling nearly any data processing need without requiring the development of numerous hard-coded pipelines.
