---
title: "Elastic Cloud on Azure gets a speed boost: Compute-optimized instances on Azure Cobalt ARM"
article: "elastic-cloud-on-azure-gets-a-speed-boost-compute-optimized-instances-on-azure-c-8f5e063c.md"
source: "Elastic Blog"
url: "https://www.elastic.co/blog/elastic-cloud-azure-cobalt-arm"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:09:10+00:00"
---

# Summary: Elastic Cloud on Azure gets a speed boost: Compute-optimized instances on Azure Cobalt ARM

## Summary
Elastic Cloud on Azure has introduced new compute-optimized hardware profiles utilizing Microsoft's Cobalt ARM processors to boost throughput for compute-bound workloads. Testing showed that the CPU Optimized ARM (Dpldsv6) profile offers up to 44% better price-performance compared to Fsv2 instances. This improvement is consistently observed across Elasticsearch's most CPU-intensive operations, including indexing, aggregations, and all search types.

## Key points
- New hardware profile: CPU Optimized (ARM) built on Cobalt ARM processors.
- Utilizes the Dpldsv6 VM series with NVMe direct-attach storage.
- Provides up to 44% better price-performance versus Fsv2 instances in testing.
- Benefits most compute-bound workloads (high CPU utilization, dense vector/hybrid search, frequent aggregations).
- Local NVMe SSD storage improves random read performance over remote-attached premium storage.
- Deployment can be configured via the Azure Portal or the Elastic Cloud Console.
- Migration is performed one node at a time to maintain deployment availability.
- Available in several Azure regions, including Australia East, West Europe, and US Central.

## Why it matters
Software engineers and data practitioners running CPU-intensive Elasticsearch workloads on Azure should care because this new profile offers significant cost-efficiency gains and performance boosts without requiring a complete infrastructure overhaul.
