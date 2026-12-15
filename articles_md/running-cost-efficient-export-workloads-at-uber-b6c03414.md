---
title: "Running Cost-Efficient Export Workloads at Uber"
source: "Uber Engineering"
source_id: "uber-engineering"
category: "company"
url: "https://www.uber.com/blog/running-cost-efficient-export/"
author: ""
published: "2026-08-12"
fetched_at: "2026-12-14T14:34:04+00:00"
tags: []
---

# Running Cost-Efficient Export Workloads at Uber

_Original: https://www.uber.com/blog/running-cost-efficient-export/_

August 12, 2026

PM

Pankaj Mohapatra

Senior Software Engineer

AM

Arun Mahadeva Iyer

Sr Staff Engineer

BN

Balajee Nagasubramaniam

![Arrow connects a disorganized, multicolored data cylinder to an organized, color-coded cylinder on a blue background.](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8wYmI3ZmI0MC02YTAzLTQ4NzItYTk2YS1mYWUyNDlmYTFhN2YucG5n)

Share this article

At Uber, several offline export workloads retrieve small record sets from large historical datasets. Today, these selective queries can still trigger full-table scans. On a Google Cloud Storage™-backed lakehouse like that at Uber, repeated reads keep large table regions hot, increasing storage, retrieval, metadata-operation, GCS egress, and latency costs. This blog shows how Apache Hudi™ column stats in conjunction with sorting/clustering can reduce scan volume and make these workloads more cost-efficient in that lakehouse environment.

### What Are Export Workloads?

Export workloads are common in compliance, privacy, and operational export flows, where the result set is small but the search space spans the entire history of data.

Export workloads typically have the following characteristics:

- They issue point queries or narrow predicate queries over large transaction or fact tables stored in Hudi and partitioned by date
- They run repeatedly, often multiple times per week.
- They repeat the same query pattern, but with different parameters each time.
- The target record set is only a small fraction of the overall dataset
- Despite their selectivity, they perform full-table scans to find the relevant records

One concrete example of this workload pattern is a DSAR request. A DSAR (Data Subject Access Request) is a legal request by an individual to access the personal data an organization holds about them. In practice, fulfilling a DSAR often translates into a narrow query pattern like the one shown in Figure 1.

Figure 1: Narrow query pattern.

### GCS Auto-Class Tiering

Uber uses GCS (Google Cloud Storage) as the storage layer for its lakehouse. GCS offers multiple storage classes that trade off storage cost, retrieval cost, and access latency. Understanding these tiers is important because the cost efficiency of export workloads depends not only on how much data is stored, but also on how often that data is touched.

Figure 2: Storage tier distinctions in GCS.

GCS also provides auto-class tiering, which automatically moves objects between storage classes based on observed access patterns. In principle, this allows colder data to move into cheaper storage tiers over time. However, this mechanism is undermined by workloads that repeatedly touch all the files preventing the autoclass tiering feature to kick-in. Repeatedly scanning file metadata or footers can also keep objects hot and prevent them from transitioning into lower-cost storage classes. A desired distribution based on typical access patterns is approximately 60% Standard, 15% Nearline, 10% Coldline, and 15% Archive. When repeated reads on all the files keep colder data hot, 100 percent of data ends up in Standard tier and stays there. The result is you pay the highest storage cost.

### Export Workloads Break Auto-Class Tiering

Export workloads disrupt auto-class tiering because they combine high selectivity with a large historical search space. A query may return only a few records while still touching all the partitions and files.

Analytics workloads often process more data but over recent partitions, letting older data go cold. Export workloads do the opposite: they repeatedly search across history for a small target set. This repeated needle in a haystack pattern where the haystack is the full table will keep data hot, prevent auto-class transitions, and increase storage and retrieval costs.

Consider the example of the *trip_table*again.

Figure 3 shows what a typical analytics query might look like.

Figure 3: A typical analytics query.

This query is broad in the data it aggregates, but narrow in time range because it focuses on recent partitions.

In contrast, Figure 4 shows what an export query looks like.

Figure 4: A typical export query.

This query is narrow in the records it’s looking for, but broad in the historical range it may need to scan. Even though the result set is small, the engine may still need to examine files across many partitions to determine where the relevant records exist.

The result is a much larger storage access footprint than ‌output size alone would suggest. Repeated execution of this pattern increases storage cost, retrieval cost, and metadata-heavy Class B operations such as *objects.get* and *objects.list*. It can also degrade query performance by forcing repeated scans over files that’d otherwise remain cold.

A visualization of the scan surface area in a Hudi table makes this contrast clear.

Figure 5: Diagram contrasting typical analytics versus an export workload’s file scanning patterns.

Full-table scanning patterns further drive up compute and GCS egress costs. For massive datasets, this execution model triggers significant resource overhead and risks exceeding peak

bandwidth limits

.

### Secondary Index Doesn’t Help

To achieve our optimization and efficiency goals, we focused on minimizing the number of data files touched during query execution. We evaluated the [Hudi Secondary Index](https://hudi.apache.org/blog/2025/04/02/secondary-index/) as a potential solution. Secondary indexes in Hudi are designed to accelerate predicates on non-primary-key columns by helping query engines prune files before scanning data. Hudi supports these indexes through its metadata-table indexing framework, and secondary indexes can be created with SQL when the table has the required record-index setup.

For our export workload, the key question wasn’t whether a secondary index could prune files, but whether it’d prune enough files to justify its additional metadata and operational cost. On our target tables, records for the same subject were spread across most files. A secondary index helps locate candidate rows, but it can still map to a large file set. The engine therefore still pays a high file-scan and metadata cost.

### What Works ?

To achieve the goal of reducing the number of file scans, we combine two ideas:

- Hudi column stats to identify which files are relevant for a predicate without touching the underlying Parquet data files
- Table sorting on the predicate column so that matching records are clustered into a much smaller subset of files, making file pruning significantly more effective since the query remains constant and filters on a consistent predicate.

Figure 6: Architecture diagram.

#### Hudi Column Stats

Hudi maintains [column-level statistics](https://hudi.apache.org/docs/metadata/#types-of-table-metadata) in its metadata table, including values such as min, max, null count, and total count for tracked columns. Because this metadata is stored separately from the underlying Parquet data files, the query engine can use it to prune irrelevant files without directly reading them.

For export workloads that repeatedly run selective predicates over large historical datasets, this avoids touching much of the table and reduces scan surface area.

Parquet stores useful column statistics, but they live in the file footer. In our environment, relying on those footers isn’t sufficient, because reading them still touches the data files. Over time, those repeated reads can keep files hot and prevent auto-class from moving them into colder, cheaper tiers.

Hudi addresses the footer reads problem by maintaining file-pruning metadata at the table level, rather than requiring the engine to inspect each Parquet file individually. Instead of opening many files to discover their statistics, the engine can query Hudi’s metadata table and determine which files are relevant before it begins scanning data.

This makes file pruning both faster and more storage-efficient for export workloads. It reduces the need to touch cold files, preserves the benefits of auto-class tiering, and lowers the operational cost of repeated historical lookups.

#### Table sorting

Export workload queries are usually driven by subject identifiers such as rider ID, driver ID, or courier ID. If a subject’s records are scattered across many files, even column stats may still leave the engine inspecting much of the table.

Sorting on the predicate column clusters similar keys together, tightens file-level min/max ranges, and makes pruning more selective. Column stats provide the pruning mechanism; sorting improves its effectiveness. Together, they turn broad file scans into narrow file selection, reducing reads, shuffle, and execution time for row-level queries.

#### Benchmark

We sorted a real table partition and took 100, 200, 500, 1,000, and 5,000 predicates (user IDs), sorted the partition, compared the number of Parquet files where the target rows are spread across.

Figure 7: Target files percentage across different number of predicates in non-sorted versus sorted partitions.

The next benchmarking we conducted is we sorted a one partition on the predicate column as sorting key and recorded the efficiency gains across files pruned (never touched during scanning), GCS egress and compute reduction during the scan.

Figure 8: Benchmark results for files pruned, egress, compute reduction and storage reduction.

The solution reduces the number of partitions and files touched per export query. For export workloads the main inefficiency isn’t output size, but the scan surface the engine must inspect. Minimizing file scans lets older data stay cold for GCS auto-class and reduces repeated data access, metadata operations, GCS egress, and query overhead. Furthermore, table sorting optimizes storage by enhancing compression efficiency, as clustering identical values physically together results in a smaller total data footprint.

### Why Not Sorting Paired With Secondary Index?

Sorting makes pruning much more effective. And at this point Hudi column stats already provide effective file pruning with a smaller metadata footprint than a secondary index. Column stats scale primarily with file count and tracked columns, while a secondary index must maintain lookup mappings for indexed values.

In our workload, sorting provides the physical clustering, and column stats index provides a lightweight pruning mechanism vs a much heavier secondary index.

#### Comparison Matrix

Figure 8: Target files in a sorted table.

For our export workloads, that makes the tradeoff clear: if the table is unsorted, a secondary index doesn’t prune enough files to materially change scan cost; if the table is sorted, Hudi column stats provide a simpler and more storage-efficient solution. For that reason, we chose sorted tables plus Hudi column stats over a secondary-index-based design.

### Applicability in Other Industry Use Cases

The underlying export access pattern appears in many domains where systems need to retrieve a small set of records from very large historical datasets, often under strict compliance, operational, or investigative requirements. The common pattern is a narrow, subject-oriented lookup over a long retention window.

Examples include:

- Finance: Regulatory, audit, and dispute workflows often require multi-year histories for specific accounts or entities
- Healthcare and life sciences: Compliance reviews, patient-history access, and audit workflows often require selective lookups over long-retained records
- E-commerce and retail: Fraud investigations, customer support workflows, and order-history exports frequently retrieve records for a small set of users across long time ranges
- Ad tech and measurement: Timeline reconstruction for attribution, personalization, or compliance often requires subject-level lookups across historical event data
- Security and identity systems: Investigations, access reviews, and compliance workflows often require full login or activity histories for specific users or principals

### Next Steps

We’re focused on expanding these optimizations across Uber’s broader infrastructure.

Our first objective is tackling multi-column lookup scenarios. For datasets where various clients use different predicate columns, single-column sorting often fails to provide uniform benefits. To overcome the limitations of standard lexicographic sorting as column counts increase, we’re exploring [Z-order space-filling curves](https://hudi.apache.org/blog/2021/12/29/hudi-zorder-and-hilbert-space-filling-curves/) for more effective data layout optimization.

Additionally, we plan to develop an automated framework to detect these kinds of needle-in-a-haystack access patterns. This system will weigh the costs of indexing and sorting against potential query savings, triggering data layout optimization pipelines only when the ROI is justified.

Here are some of the lessons we learned from this effort:

- Access pattern drives storage cost. Narrow, history-spanning lookups behave very differently from typical analytics queries, and naive table layouts can create disproportionate storage and egress costs.
- File layout matters as much as tiering. GCS auto-class only delivers savings when files are left untouched long enough to go cold. Sorting plus Hudi metadata helps minimize unnecessary file touches.
- Metadata-driven pruning is critical. Relying on Parquet footers works against tiering because footer reads still touch the files. Hudi column stats enable pruning without repeatedly accessing data files.
- A one-time rewrite can unlock long-term savings. Sorting and rewriting tables introduces upfront cost, but it reduces scan surface area and enables sustained storage savings over time.
- The best results come from an end-to-end design. Storage layout, metadata, query execution, and orchestration all need to work together; otherwise, cost is simply shifted from one layer to another.
- Hudi Table Service as the primary enabler. The Hudi Table Service plays a pivotal role in enabling these access-pattern-driven optimizations, serving as the central engine required to manage and execute all backfill sorting, index construction, and incremental sorting operations.

Overall, optimizing export workloads at Uber shows that cloud storage costs depend heavily on access patterns and file layout. By combining Hudi column stats with predicate-column sorting, we transformed broad historical scans into selective, low-touch lookups that sustain storage and egress savings.

### Acknowledgments

[Meenal Binwade](mailto:meenalb@uber.com) [Vamshi Pasunuru](mailto:vamshi@uber.com) [Jiashen Zhang](mailto:jiashenz@uber.com) Uber's Hudi team has been instrumental in productionizing the column stats at Uber.

Cover Photo Attribution: Generated using Gemini

*Apache®, Apache Hudi™, and the star logo are either registered trademarks or trademarks of the Apache Software Foundation in the United States and/or other countries. No endorsement by The Apache Software Foundation is implied by the use of these marks.*

*Google Cloud Storage™ is a trademark of Google LLC and this blog post is not endorsed by or affiliated with Google in any way.*

Written by

PM

Pankaj Mohapatra

Senior Software Engineer

Pankaj Mohapatra is a Senior Software Engineer in Uber’s Privacy Engineering organization, working on the Technical Privacy / Export team out of Sunnyvale.

AM

Arun Mahadeva Iyer

Sr Staff Engineer

Arun Mahadeva Iyer is a Sr. Staff Engineer at Uber, focusing on large-scale Data and Compute infrastructure. He has been leading the modernization of Uber’s core platforms in the cloud.

BN

Balajee Nagasubramaniam

Balajee Nagasubramaniam is a Staff Software Engineer on Uber’s Batch Data Platform, where he works on building and scaling large-scale data lake and lakehouse systems. His focus areas include table formats, data replication, data quality and reliability, and optimizing large-scale production workloads to improve performance and reduce operational overheads.

PW

Prashant Wason

Prashant Wason is a Staff Software Engineer on Uber’s Batch Data Platform, where he works on building and scaling large-scale data lake and lakehouse systems, with a focus on table formats, data reliability, and performance at massive concurrency. He’s a committer and PMC member of the Apache Hudi project, and recently co-authored the book Apache Hudi: The Definitive Guide.

AL

Alon Levy

Engineering Manager II

Alon Levy is an Engineering Manager in Uber’s Data Privacy Engineering organization, where he leads the team building large-scale data export platforms enabling high-performance data extraction across Uber’s heterogeneous storage systems.

Related Articles

765 articles

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy80NTM5ODcxNy01MTFiLTRlOTYtOThmOC0wNTcyZmVkZGU0MjEucG5n)

AI / ML

Engineering

[From Prompt to Solution: The Platform Behind 30,000 AI-Built Apps at Uber](https://www.uber.com/in/en/blog/ai-vibe-coding/)

December 10, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy82NjZjNTE5NC02MjQ0LTQ4OWMtYjBjYy05MjViYzM1ZGEzZjUucG5n)

Backend

Engineering

[How Uber Validates Failover Resilience In Production](https://www.uber.com/in/en/blog/validating-production-failovers/)

December 3, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8wMGVjOGRjNi1kYmQ5LTQ1MDYtOTBmMC04NzY5ZDJjNmI0NjAucG5n)

Backend

Data

Engineering

[Ready for Take-Off: Streamlining the Airport Experience](https://www.uber.com/in/en/blog/streamlining-the-airport-experience/)

December 1, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9iMjliZWVmYi04OTExLTQ1M2MtOWJhOC00OGEzNWU2MzUyNDEucG5n)

AI / ML

Engineering

[How Uber Evals 1 Million Agent Skill Invocations a Month](https://www.uber.com/in/en/blog/optimizing-ubers-agent-skills/)

November 23, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9kMTgwODAyNi1lOWM3LTRmZjktOWI0MS1iM2YxZmRiNWUxMzIucG5n)

Backend

Engineering

[Introducing Shard Manager](https://www.uber.com/in/en/blog/introducing-shard-manager/)

November 11, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy81MmQ4ZjhlMy1iOTYxLTQ5NmYtYmFiMS04Y2E0OWYwZjk4NjEucG5n)

Data

Engineering

[Velox at Uber: Rebuilding Presto's® Execution Engine for Speed and Scale](https://www.uber.com/in/en/blog/velox-at-uber/)

November 10, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy83OGYwMGI5MS0wOTdlLTQwOTQtOTYxYy0wNGUwMzIyNTEzMmMucG5n)

AI / ML

Engineering

Security

[Securing AI Agents: Lessons From Real-World Deployment](https://www.uber.com/in/en/blog/securing-ai-agents/)

November 6, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy83ODZlOWExNy05ZTk1LTQ4YWMtOWRhNC1iYjg2YWE4NGE2MzMuanBlZw==)

Backend

Data

Engineering

[Making Every Core Count: In Pursuit Of Faster Apache Spark Jobs at Uber](https://www.uber.com/in/en/blog/uber-benchmarking-quanton/)

November 5, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9jOTQ3ZGU2Zi1iZGQxLTQxZjEtOTA5OC02MWQwZjAyY2U5ZWEucG5n)

Backend

Engineering

[Designing a Generalized Ads Marketplace Platform](https://www.uber.com/in/en/blog/designing-ads-marketplace/)

October 29, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy82OTQzNGJlZC1iMDVhLTQ3Y2ItYjJiNS04ODg5MGQyOWVlZGIucG5n)

Backend

Engineering

[Freight Search: Composing a Shared Search Index from Independently Owned Fragments](https://www.uber.com/in/en/blog/high-performance-search-platform/)

October 27, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy80NzZiOGQ1MC03MDdlLTQxMjUtYjQ3Mi1hYTJmYTkzN2Y4ZGYucG5n)

AI / ML

Engineering

[Uber brings ChatGPT Work to all employees with OpenAI](https://www.uber.com/in/en/blog/uber-announce-work/)

October 22, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8zMjNmOWExMS1mM2U0LTRkNjQtYWI3MS0wOGEyMTUwYTZhZDIuanBlZw==)

Backend

Engineering

[Translations at Scale: Memory Optimization Techniques That Kept Uber's P99 Under 1ms](https://www.uber.com/in/en/blog/translations-at-scale/)

October 15, 2026

Prev

1

of 64

Next
