---
title: "C-Store: A Column-oriented DBMS"
article: "c-store-a-column-oriented-dbms-c46701dc.md"
source: "Data Engineering Research Papers"
url: "http://www.vldb.org/conf/2005/papers/p553-stonebraker.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:43:38+00:00"
---

# Summary: C-Store: A Column-oriented DBMS

## Summary
C-Store is a design for a read-optimized relational DBMS that contrasts with typical write-optimized systems by storing data column-wise. Key features include storing overlapping column-oriented projections, using bitmap indexes alongside B-trees, and integrating a Writeable Store (WS) with a Read-optimized Store (RS) connected by a tuple mover. Preliminary TPC-H performance data shows C-Store is substantially faster than popular commercial products, indicating a highly encouraging architecture.

## Key points
- Data is stored by column rather than by row, enabling efficient reading of required attributes.
- The system utilizes overlapping collections of column-oriented projections, which may be sorted on different attributes.
- It employs a hybrid architecture: a small Writeable Store (WS) for high-performance updates/inserts, and a large Read-optimized Store (RS).
- A tuple mover, using an LSM-tree variant, facilitates bulk movement of data from WS to RS.
- Read-only transactions support snapshot isolation by allowing queries to select a historical timestamp (T).
- The design is optimized for a "shared nothing" grid environment, supporting horizontal data partitioning.
- C-Store is configurable to support $K$-safety, tolerating $K$ failures across its nodes.
- It features a column-oriented optimizer and executor, unlike traditional row-oriented designs.

## Why it matters
Software engineers and data practitioners should care because C-Store presents a fundamentally different, high-performance architecture ideal for read-heavy workloads like data warehousing and CRM systems. Its hybrid nature allows it to achieve both superior read speed and efficient online updates.
