---
title: "DoorDash Dispatch: Building a Lightning-Fast Delivery System"
article: "doordash-dispatch-building-a-lightning-fast-delivery-system-af0bdb2c.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/doordash-dispatch-building-a-lightning"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:00:49+00:00"
---

# Summary: DoorDash Dispatch: Building a Lightning-Fast Delivery System

## Summary
DoorDash redesigned its dispatch platform to handle increasing complexity and maintain fast decision-making, moving away from a monolithic architecture. The key to the redesign was separating the system into a coordinator tier and a compute tier, and then breaking the optimization problem into smaller, manageable pieces using hierarchical decomposition. This resulted in a lightning-fast delivery system capable of handling growing demand while maintaining high decision quality.

## Key points
- The dispatch system decides which Dashers get which orders, considering space (locations) and time (travel, prep, traffic).
- The old monolithic engine struggled because its algorithms had roughly quadratic complexity, leading to computational work growing faster than delivery volume.
- Horizontal scaling alone was insufficient due to dependencies (e.g., shared delivery trips) and the need for coordination.
- The architecture was split into a **coordinator tier** (maintaining state, applying rules) and a **compute tier** (running expensive calculations).
- Communication between tiers uses gRPC, and data is managed via **localized payload sharding** to keep workers stateless.
- The optimization problem is solved using **hierarchical decomposition**, involving rapid pre-clustering followed by centroid-based refinement.
- This partitioning allows compute nodes to work on smaller, localized geographic clusters and delivery trajectories in parallel.

## Why it matters
Software engineers and data practitioners working on large-scale, stateful optimization problems should care because this pattern—separating coordination from computation and using hierarchical decomposition—is a robust method for achieving massive parallel speedups.
