---
title: "Bootstrap Confidence Intervals for LLM Evaluation - Indeed Engineering Blog"
article: "bootstrap-confidence-intervals-for-llm-evaluation-indeed-engineering-blog-e4ab688d.md"
source: "Indeed Engineering"
url: "https://engineering.indeedblog.com/blog/2026/07/bootstrap-confidence-intervals-for-llm-evaluation/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:36:33+00:00"
---

# Summary: Bootstrap Confidence Intervals for LLM Evaluation - Indeed Engineering Blog

## Summary
The article proposes and evaluates five bootstrapping strategies to accurately estimate confidence intervals for LLM performance metrics, addressing the challenge of LLM non-determinism. The recommended approach, the Cluster bootstrap, consistently yields narrow confidence intervals while maintaining coverage near the intended 95% level. For instance, when $N=200$ and $k=5$, the Cluster bootstrap achieves 95.2% coverage with a width of 0.0592. The practical recipe suggests running each of the $N$ inputs $k$ times, then resampling inputs with replacement while carrying all $k$ runs.

## Key points
- **Goal:** Create confidence intervals for LLM accuracy estimates, accounting for input sampling and model non-determinism.
- **Recommended Method:** Cluster bootstrap (resampling entire clusters of $k$ runs).
- **Practical Recipe:** Resample inputs with replacement, carrying all $k$ runs for each chosen input; use 2.5th and 97.5th percentiles for 95% CI.
- **Cluster Bootstrap Performance:** Achieves the narrowest intervals and near-nominal coverage across tested settings.
- **IID Bootstrap:** Coverage is near nominal, but intervals are almost the widest.
- **Single-draw cluster:** Intervals are the widest, often being overly conservative, despite averaging all $k$ runs for the point estimate.
- **Hierarchical Bootstrap:** Second narrowest intervals, but is often overly conservative compared to the Cluster bootstrap.
- **Mode-aggregate Bootstrap:** Coverage is good for $k=2$ but rapidly decreases to zero for $k>2$.

## Why it matters
Software engineers and data practitioners evaluating LLM performance should care because the choice of bootstrap method directly dictates the reliability and precision of their reported accuracy estimates. The Cluster bootstrap is the superior default choice for robust evaluation.
