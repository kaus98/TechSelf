---
title: "TreeWalker: Avoiding redundant work across rows and trees (2026) - Shopify"
article: "treewalker-avoiding-redundant-work-across-rows-and-trees-2026-shopify-9142f57b.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/treewalker"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:30:49+00:00"
---

# Summary: TreeWalker: Avoiding redundant work across rows and trees (2026) - Shopify

## Summary
TreeWalker is a system built to accelerate repeated delivery date predictions by sharing computations across related rows (groups) within a tree ensemble. It achieves this by resolving common decision tree prefixes once and reusing the results across multiple trees and rows, particularly when features are fixed or change predictably. In internal measurements, TreeWalker scored the delivery model 3.96× faster than the existing evaluator while maintaining the same training and results. This technique significantly reduces redundant work, making high-volume, latency-sensitive predictions much faster.

## Key points
- The core problem addressed is the redundant execution of tree decisions when scoring multiple related rows (a "group") for delivery date forecasts.
- TreeWalker uses a Rust inference engine to share decisions on fixed features and reuse repeated tests across trees.
- The system utilizes a **row mask** to track active subsets of rows, allowing for efficient intersection with prepared predicate masks.
- At model load time, TreeWalker identifies repeated predicates and sorts values to construct reusable predicate masks.
- The technique applies partial evaluation by specializing computations using already known shared inputs.
- Performance gains were measured on survival datasets (SUPPORT, FLCHAIN) and CTR data.
- Speedups ranged from parity for one row up to **7.7–9.1×** when processing 104–128 rows.
- The implementation focuses on compact representations and L2 cache utilization to ensure the overhead of sharing is less than repeating the work.

## Why it matters
Software engineers and data practitioners working with large-scale tree ensembles (like GBDT models) should care because TreeWalker provides a proven method to drastically reduce inference latency by optimizing computation reuse. This is critical for high-throughput systems like e-commerce checkout flows where prediction speed directly impacts user experience.
