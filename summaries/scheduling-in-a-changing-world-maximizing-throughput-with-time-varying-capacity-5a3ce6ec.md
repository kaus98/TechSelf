---
title: "Scheduling in a changing world: Maximizing throughput with time-varying capacity"
article: "scheduling-in-a-changing-world-maximizing-throughput-with-time-varying-capacity-5a3ce6ec.md"
source: "Google Research Blog"
url: "https://research.google/blog/scheduling-in-a-changing-world-maximizing-throughput-with-time-varying-capacity/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:38:09+00:00"
---

# Summary: Scheduling in a changing world: Maximizing throughput with time-varying capacity

## Summary
This research introduces provably effective algorithms for scheduling non-preemptive jobs on cloud infrastructure where machine capacity constantly fluctuates over time. In the offline setting, the Greedy strategy achieves a 1/2-approximation for unit profits and a 1/4-approximation for weighted jobs. For the more complex online setting, the paper achieves a 1/2-competitive ratio when allowing job restarts, and a 1/11 competitive ratio for the stricter model when all jobs share a common deadline.

## Key points
- The problem focuses on maximizing throughput (total weight) for non-preemptive jobs on a machine with time-varying capacity.
- The model considers jobs defined by release time, deadline, processing time, and weight.
- **Offline Setting:** Greedy achieves 1/2-approximation (unit profit) and 1/4-approximation (weighted jobs) using a primal-dual framework.
- **Online Setting (with restarts):** A variant of Greedy maintains a 1/2-competitive ratio.
- **Online Setting (without restarts, common deadline):** A novel algorithm achieves a 1/11 competitive ratio.
- The online algorithm for the common deadline setting uses a tentative schedule and considers four actions: Add, Replace, Interrupt, or Discard.

## Why it matters
Software engineers and data practitioners working with dynamic cloud environments should care because these results provide theoretical guarantees for building robust schedulers that perform predictably even when resource availability is volatile.
