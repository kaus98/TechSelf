---
title: "Spark: Cluster Computing with Working Sets"
article: "spark-cluster-computing-with-working-sets-2ae92ee7.md"
source: "Distributed Systems & Data Papers"
url: "https://www.usenix.org/legacy/event/hotcloud10/tech/full_papers/Zaharia.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:18:15+00:00"
---

# Summary: Spark: Cluster Computing with Working Sets

## Summary
Spark is a new cluster computing framework designed to efficiently support applications that reuse a working set of data across multiple parallel operations, addressing limitations in traditional acyclic data flow models like MapReduce. The core abstraction is the Resilient Distributed Dataset (RDD), a read-only, partitionable collection that can be rebuilt upon loss. Early results demonstrate that Spark can outperform Hadoop by 10x in iterative machine learning jobs and achieve sub-second response times when interactively querying a 39 GB dataset.

## Key points
- Spark supports applications with working sets, crucial for iterative ML and interactive data analysis, unlike standard acyclic data flow models.
- The primary abstraction is the Resilient Distributed Dataset (RDD), which is a read-only, partitioned collection capable of being rebuilt.
- RDDs can be created from files, parallelized collections, transformations (like `flatMap`, `map`, `filter`), or by changing persistence.
- Persistence actions include `cache` (hint to keep in memory) and `save` (write to distributed filesystem like HDFS).
- Fault tolerance is achieved via "lineage," allowing RDD partitions to be reconstructed from their derivation history.
- Parallel operations include `reduce` (combining elements to a driver result), `collect` (sending all elements to the driver), and `foreach` (applying a function for side effects).
- Spark supports restricted shared variables: `Broadcast` variables (for single-copy distribution to workers) and `Accumulators` (for associative, add-only updates).
- Spark is implemented in Scala and allows for interactive use via a modified Scala interpreter.

## Why it matters
Software engineers and data practitioners should care because Spark provides a high-performance, fault-tolerant framework that excels at iterative and interactive workloads, significantly improving upon the performance bottlenecks often encountered with traditional MapReduce implementations.
