---
title: "Building better AI benchmarks: How many raters are enough?"
article: "building-better-ai-benchmarks-how-many-raters-are-enough-beec930b.md"
source: "Google Research Blog"
url: "https://research.google/blog/building-better-ai-benchmarks-how-many-raters-are-enough/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:01:57+00:00"
---

# Summary: Building better AI benchmarks: How many raters are enough?

## Summary
This research introduces an evaluation framework to optimize the trade-off between the number of items ($N$) and the number of raters per item ($K$) for building reproducible AI benchmarks. The study tested thousands of combinations using real-world datasets, finding that the common practice of 3–5 raters is often insufficient to capture human nuance. The outcome is a roadmap showing that the optimal balance depends on the metric—favoring breadth for accuracy or depth for nuance—allowing for highly reproducible results with a modest budget of around 1,000 total annotations.

## Key points
- The framework optimizes the trade-off between items ($N$) and raters per item ($K$) to capture human disagreement.
- The "forest" approach favors breadth (many raters on few items), while the "tree" approach favors depth (few raters on many items).
- The standard 3–5 raters is often insufficient; practitioners may need more than 10 raters per item for reliable results.
- The optimal strategy depends on the metric: Accuracy favors the forest approach, while Nuance favors the tree approach.
- The simulator tested $N$ from 100 to 50,000 and $K$ from 1 to 500 across various datasets.
- Datasets used include Toxicity (107,620 comments/17,280 raters), DICES, D3code, and Jobs.
- Highly reproducible results can be achieved with a modest budget of around 1,000 total annotations when the ratio is optimized.

## Why it matters
Software engineers and data practitioners should care because this research provides a data-driven roadmap to design more reliable and cost-efficient AI benchmarks, moving beyond the flawed "single truth" paradigm.
