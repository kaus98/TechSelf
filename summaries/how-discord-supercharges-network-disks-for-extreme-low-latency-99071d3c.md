---
title: "How Discord Supercharges Network Disks for Extreme Low Latency"
article: "how-discord-supercharges-network-disks-for-extreme-low-latency-99071d3c.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-supercharges-network-disks-for-extreme-low-latency"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:20:28+00:00"
---

# Summary: How Discord Supercharges Network Disks for Extreme Low Latency

## Summary
Discord, handling massive data loads across its NoSQL database clusters, faced performance bottlenecks primarily due to disk operation latency when scaling beyond initial hardware limits. To achieve extremely low latency while retaining the flexibility of cloud storage, they engineered a "super-disk" by combining GCP's Local SSDs and Persistent Disks. This configuration successfully prevented disk operation queuing and maintained low query latency even under peak load, allowing Discord to serve its high-frequency, read-heavy workloads efficiently.

## Key points
- Discord's databases serve approximately 2 million requests per second.
- The performance bottleneck is disk latency, which can cause query queues to back up, especially when relying on network-attached Persistent Disks (average latency $\approx$ 2ms vs. Local SSD $\approx$ 0.5ms).
- The solution involves creating a software-level "super-disk" using Linux kernel modules.
- The primary strategy is a write-through cache: Local SSDs serve as the cache, and Persistent Disks serve as the storage layer.
- Initial caching attempts using `dm-cache` were limited by the inability to automatically fix bad sectors on the cache disk.
- The final architecture uses `md` (software RAID) to create a RAID1 array between the Local SSD and the Persistent Disk, with the Persistent Disk marked as "write-mostly."
- To achieve large capacity, multiple Local SSDs are striped together using RAID0, which is then nested within the RAID1 structure.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust, practical pattern for optimizing database I/O performance in cloud environments by intelligently combining the speed of local storage with the reliability and flexibility of network storage.
