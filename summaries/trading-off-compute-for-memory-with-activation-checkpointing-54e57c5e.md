---
title: "Trading off compute for memory with activation checkpointing"
article: "trading-off-compute-for-memory-with-activation-checkpointing-54e57c5e.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/trading-off-compute-for-memory-with-activation-checkpointing/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:29:29+00:00"
---

# Summary: Trading off compute for memory with activation checkpointing

## Summary
Activation checkpointing trades memory usage for computational cost by recomputing activations instead of storing them during the forward pass. The intern's project aimed to build a superior checkpointing scheme by optimizing the selection of nodes to drop based on true memory and recomputation costs. The resulting procedure uses a planning pass to greedily select nodes that offer the best ratio of peak memory freed to recompute cost, leading to a better trade-off than existing methods.

## Key points
- Activation checkpointing discards activations after use in the forward pass and recomputes them when needed for the backward pass.
- PyTorch's `torch.compile` uses an AOT Autograd phase and a min-cut partitioner to optimize checkpointing.
- The existing memory budget API uses a knapsack problem approach but suffers from non-monotonicity and not accounting for true peak/recompute time.
- The new procedure involves a planning pass that compiles the model on fake tensors to capture the graph and min-cut save set.
- The planner greedily drops saves based on the cheapest recompute cost per byte of peak memory freed.
- Peak memory estimation tracks activations across both forward and backward graphs, accounting for recomputation memory overhead.
- Recompute cost is estimated using PyTorch's FLOPs formulas, treated as a proxy for time.

## Why it matters
Software engineers and data practitioners working with large models should care because this improved scheme allows for better control over the compute vs. memory frontier, enabling training on models that would otherwise exceed memory budgets while minimizing slowdowns.
