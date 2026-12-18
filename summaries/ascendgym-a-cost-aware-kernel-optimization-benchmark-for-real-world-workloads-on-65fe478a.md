---
title: "AscendGYM: A Cost-Aware Kernel Optimization Benchmark for Real-World Workloads on Ascend NPUs"
article: "ascendgym-a-cost-aware-kernel-optimization-benchmark-for-real-world-workloads-on-65fe478a.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.17621"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:52:12+00:00"
---

# Summary: AscendGYM: A Cost-Aware Kernel Optimization Benchmark for Real-World Workloads on Ascend NPUs

## Summary
AscendGYM is introduced as a benchmark designed to evaluate the ability of agents to optimize existing kernel implementations specifically for real-world workloads on Ascend NPUs. The initial suite comprises 48 kernels across three difficulty levels, paired with test cases derived from real training and inference tasks. A novel metric, the Speedup–Token Score (STS), is proposed to assess performance gains relative to token cost under a budget constraint. The benchmark supports two evaluation modes (model and model–harness) and demonstrates that approximately 70% of evaluated combinations achieve geometric mean speedups below 1.2× on Batch 1 tasks.

## Key points
- AscendGYM focuses on optimizing *existing* kernel implementations rather than just generating new ones.
- The initial suite contains 48 kernels categorized into three difficulty levels.
- Tasks are paired with test cases derived from real-world training and inference workloads.
- Two evaluation modes are supported: model evaluation and model–harness evaluation.
- The Speedup–Token Score (STS) quantifies performance gains relative to token cost, assessing optimization under budget.
- AscendForge is the built-in execution sandbox supporting compilation, correctness checking, and performance measurement.
- Batch 1 contains 17 tasks, and evaluation showed $\sim 70\%$ of combinations achieve geometric mean speedups below $1.2\times$.

## Why it matters
Software engineers and data practitioners working with LLMs on Ascend NPUs should care because AscendGYM provides a concrete, workload-driven framework to benchmark and compare optimization capabilities of AI agents and models. This allows for a more practical assessment of performance gains beyond simple speedup metrics.
