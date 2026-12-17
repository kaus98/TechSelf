---
title: "Resilient Distributed Datasets: A Fault-Tolerant Abstraction for In-Memory Cluster Computing"
article: "resilient-distributed-datasets-a-fault-tolerant-abstraction-for-in-memory-cluste-6b71353a.md"
source: "Data Engineering Research Papers"
url: "https://www.usenix.org/system/files/conference/nsdi12/nsdi12-final138.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:08:11+00:00"
---

# Summary: Resilient Distributed Datasets: A Fault-Tolerant Abstraction for In-Memory Cluster Computing

## Summary
Resilient Distributed Datasets (RDDs) provide a fault-tolerant, distributed memory abstraction enabling in-memory computations on large clusters, efficiently addressing the performance bottlenecks of iterative algorithms and interactive data mining. RDDs achieve fault tolerance by logging the transformations (lineage) used to build a dataset, rather than relying on expensive fine-grained data replication or logging. The implementation in Spark demonstrates that RDDs are expressive enough to capture models like Pregel and HaLoop, resulting in Spark being up to 20× faster than Hadoop for iterative applications and allowing interactive scanning of a 1 TB dataset in 5–7s.

## Key points
- RDDs are a read-only, partitioned collection of records created via deterministic transformations on stable storage or other RDDs.
- Fault tolerance is achieved by tracking the lineage (the transformations used to derive the dataset) rather than replicating the data itself.
- RDDs support coarse-grained transformations (map, filter, join) which allow for efficient fault tolerance.
- Users control persistence (e.g., in-memory, disk-only) and partitioning to optimize data placement.
- Spark exposes RDDs via a language-integrated API, supporting lazy computation via actions (e.g., `count`, `collect`).
- The model is expressive enough to capture existing models like MapReduce, DryadLINQ, SQL, Pregel, and HaLoop.
- Implementation in Spark allows interactive querying, such as finding errors in a 1 TB dataset with 5–7s latency.

## Why it matters
Software engineers and data practitioners should care because RDDs provide a high-performance, fault-tolerant abstraction that allows them to efficiently reuse intermediate results in memory, drastically speeding up iterative and interactive data workloads.
