---
title: "Introducing Shard Manager"
article: "introducing-shard-manager-d96fb03a.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/introducing-shard-manager/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:39:56+00:00"
---

# Summary: Introducing Shard Manager

## Summary
Shard Manager is a general-purpose, open-source sharding service that addresses uneven workload distribution in sharded systems by providing load-aware placement, separating ownership decisions from application logic. It utilizes Go, gRPC, and etcd to coordinate shard ownership, allowing applications to report their load. In production at Uber's Cadence service, Shard Manager resulted in a 38% reduction in CPU usage on the hottest host, decreasing the hottest-to-average utilization ratio from about 2.3× to 1.4×.

## Key points
- **Purpose:** Provides load-aware placement for sharded services, separating shard ownership from application logic.
- **Architecture:** Consists of the Shard Manager service, Spectators (clients), Executors (processing hosts), etcd (state persistence), and the `smctl` CLI tool.
- **Mechanism:** Executors report load to Shard Manager, which coordinates ownership and streams updates to Spectators.
- **Design Focus:** Explicit ownership combined with application-reported load, allowing placement changes without membership changes.
- **Load Balancing:** Uses a greedy balancing algorithm with smoothed load measurements, thresholds, and a movement budget to control rebalancing frequency.
- **Integration:** Applications use Go clients to supply lifecycle methods and load reports.
- **Production Results:** On Cadence's Matching service, CPU usage on the hottest host dropped by 38%, and the hottest-to-average ratio improved significantly.
- **Comparison:** Shard Manager's load spread was within 5% of a constraint solver's optimal result across 24 workload snapshots.

## Why it matters
Software engineers and data practitioners operating sharded services should care because Shard Manager directly solves the problem of hot hosts, leading to better capacity utilization and reduced operational toil.
