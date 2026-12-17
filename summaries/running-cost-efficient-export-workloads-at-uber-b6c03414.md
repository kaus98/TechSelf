---
title: "Running Cost-Efficient Export Workloads at Uber"
article: "running-cost-efficient-export-workloads-at-uber-b6c03414.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/running-cost-efficient-export/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:09:40+00:00"
---

# Summary: Running Cost-Efficient Export Workloads at Uber

## Summary
Uber's cost-efficient export workloads, which retrieve small record sets from large historical datasets, can trigger full-table scans that keep data hot in GCS, thereby increasing storage, retrieval, and metadata costs. By combining Apache Hudi column stats with table sorting/clustering, the system significantly reduces the volume of data scanned during these selective queries. This approach minimizes the necessary file touches, allowing colder data to transition into cheaper GCS tiers, resulting in substantial cost savings.

## Key points
- Export workloads are characterized by narrow predicate queries over large, partitioned historical datasets (e.g., DSAR requests).
- Repeated full-table scans prevent GCS auto-class tiering, keeping all data in the highest-cost Standard tier.
- Hudi column stats allow file pruning by querying metadata without reading underlying Parquet data files.
- Table sorting clusters matching records into smaller file subsets, making pruning significantly more effective.
- Benchmarking showed that sorting drastically reduces the percentage of target files across different predicate counts (Figure 7).
- The combined approach (Stats + Sorting) is preferred over a secondary index because it offers simpler, more storage-efficient pruning for this workload.
- The solution reduces file scans, GCS egress, compute usage, and storage footprint.

## Why it matters
Software engineers and data practitioners should care because this pattern is common across compliance, privacy, and operational flows, and implementing this technique directly translates to lower cloud infrastructure costs and improved query performance.
