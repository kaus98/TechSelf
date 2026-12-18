---
title: "Think Less, Locally: Local Preference Learning for Reasoning Compression"
article: "think-less-locally-local-preference-learning-for-reasoning-compression-06e7f103.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.04814"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:20:16+00:00"
---

# Summary: Think Less, Locally: Local Preference Learning for Reasoning Compression

## Summary
LoCo, a local preference learning method, addresses the issue of "overthinking" in large reasoning models by teaching them when to stop reasoning based on the current state, rather than just encouraging shorter overall trajectories. It constructs state-conditioned preference pairs by comparing alternative continuations from the same model trace and trains using DPO. On mathematical benchmarks, LoCo reduces completion length by 41.7%–45.4% while maintaining or improving accuracy, and it achieves the best AUC across all code benchmarks, demonstrating strong cross-domain generalization.

## Key points
- LoCo detects candidate overthinking states directly from the model’s own reasoning traces.
- It freezes reasoning prefixes and regenerates shorter, verified continuations from these states.
- Training is performed using Direct Preference Optimization (DPO) on state-conditioned preference pairs.
- The method focuses on the local decision of whether to continue or conclude reasoning from a specific state.
- Evaluation included five mathematical and three code generation benchmarks.
- On mathematics, LoCo achieved a 41.7%–45.4% reduction in completion length.
- On code generation, LoCo reduced length by 23.4%–36.3% while maintaining/improving accuracy.
- LoCo effectively transfers from math-only training to code generation, showing cross-domain generality.

## Why it matters
Software engineers and data practitioners working with Large Reasoning Models (LRMs) should care because LoCo provides a state-aware method to significantly reduce inference costs (latency/memory) without sacrificing reasoning quality.
