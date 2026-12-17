---
title: "25% or 6 to 4: The 11/6/23 Authentication Outage"
article: "25-or-6-to-4-the-11-6-23-authentication-outage-4fe9ad75.md"
source: "Discord Engineering"
url: "https://discord.com/blog/authentication-outage"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T02:04:12+00:00"
---

# Summary: 25% or 6 to 4: The 11/6/23 Authentication Outage

## Summary
Discord experienced an authentication service outage on November 6th, lasting approximately 50 minutes, which dropped availability to 25%. The outage was caused by an OS upgrade operation on the ScyllaDB cluster interacting negatively with a degraded disk on one node, leading to cluster overload. The incident was resolved by a combination of load shedding and the completion of the RAID rebuild, restoring service to near-nominal capacity.

## Key points
- The outage began at 10:52 AM PST and lasted about 50 minutes.
- The cause was an OS upgrade procedure on the ScyllaDB cluster interacting with a degraded disk on one instance.
- The service availability immediately plummeted to approximately 25% upon the incident start.
- The cluster was underprovisioned, and the incident was exacerbated by a retry storm from the application.
- The upgrade procedure involved taking zones offline sequentially, with a 45-minute recovery time due to RAID rebuilds.
- The specific cluster affected was `scylla-authentication`, which holds user session information.
- Load shedding (turning off typing events/read receipts) restored service to ~50% by 11:05 AM.
- The issue was traced to the two nodes in zone [b], particularly the slower rebuilding node `scylla-authentication-b-2`.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how seemingly minor factors (like a single degraded disk) combined with operational procedures (like zonal upgrades) and system limitations (underprovisioning) can cause major service disruptions.
