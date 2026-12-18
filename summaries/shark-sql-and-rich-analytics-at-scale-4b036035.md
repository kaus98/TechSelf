---
title: "Shark: SQL and Rich Analytics at Scale"
article: "shark-sql-and-rich-analytics-at-scale-4b036035.md"
source: "Data Warehousing & Data Engineering Papers"
url: "https://people.csail.mit.edu/matei/papers/2013/sigmod_shark.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:39:26+00:00"
---

# Summary: Shark: SQL and Rich Analytics at Scale

## Summary
Shark is a new data analysis system that integrates SQL query processing with complex analytics on large clusters using a novel distributed memory abstraction. It achieves significant speedups, running SQL queries up to 100× faster than Apache Hive and machine learning programs over 100× faster than Hadoop. The system maintains a MapReduce-like execution engine while adding features like column-oriented in-memory storage and dynamic mid-query replanning, resulting in a system matching MPP database speed with fine-grained fault tolerance.

## Key points
- Leverages a novel distributed memory abstraction called Resilient Distributed Datasets (RDDs) for in-memory computation and fine-grained fault tolerance.
- Achieves up to 100× speedup for SQL queries compared to Apache Hive.
- Runs iterative machine learning algorithms more than 100× faster than Hadoop.
- Extends the RDD execution model with in-memory columnar storage and compression (up to 5× reduction in size/time).
- Implements Partial DAG Execution (PDE) to reoptimize running queries based on observed statistics.
- Compatible with Apache Hive, supporting all its SQL dialect and User Defined Functions (UDFs).
- Offers mid-query failure recovery, typically within seconds, by recomputing lost data partitions based on lineage.
- Built on top of Spark, it supports general computation DAGs and low-latency task management.

## Why it matters
Software engineers and data practitioners should care because Shark provides a unified, high-performance platform capable of executing both standard SQL and complex analytics (like ML) at interactive speeds while retaining the robust fault tolerance of MapReduce.
