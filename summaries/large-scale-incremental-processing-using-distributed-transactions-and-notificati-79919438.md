---
title: "Large-scale Incremental Processing Using Distributed Transactions and Notifications"
article: "large-scale-incremental-processing-using-distributed-transactions-and-notificati-79919438.md"
source: "Data Warehousing & Data Engineering Papers"
url: "https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:27:31+00:00"
---

# Summary: Large-scale Incremental Processing Using Distributed Transactions and Notifications

## Summary
Percolator is a system designed for incrementally processing updates to massive datasets, filling a gap between traditional databases and batch-processing systems like MapReduce. It was deployed to create the Google web search index, allowing updates to be processed as small mutations arrive rather than reprocessing the entire repository. By utilizing incremental processing with distributed transactions and notifications, the system processes the same number of documents daily while reducing the average age of documents in search results by 50%.

## Key points
- Percolator supports incremental processing of updates to a large data set.
- It provides ACID-compliant transactions with snapshot isolation semantics.
- The system uses "observers," code invoked when specified columns change, to organize incremental computations.
- It is built on top of the Bigtable distributed storage system.
- Percolator workers scan Bigtable for changes ("notifications") and invoke observers.
- Transactions allow for cross-row, cross-table operations, enabling programmers to reason about state consistency.
- The system relies on a timestamp oracle for strictly increasing timestamps and a lightweight lock service.
- It achieves high throughput by allowing many threads to transform the repository concurrently.

## Why it matters
Software engineers and data practitioners working with massive, continuously changing datasets (like web indexes) should care because Percolator provides the necessary tools to efficiently maintain data invariants while processing small, concurrent updates.
