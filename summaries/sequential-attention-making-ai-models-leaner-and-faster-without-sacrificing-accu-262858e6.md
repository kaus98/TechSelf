---
title: "​Sequential Attention: Making AI models leaner and faster without sacrificing accuracy"
article: "sequential-attention-making-ai-models-leaner-and-faster-without-sacrificing-accu-262858e6.md"
source: "Google Research Blog"
url: "https://research.google/blog/sequential-attention-making-ai-models-leaner-and-faster-without-sacrificing-accuracy/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:39:11+00:00"
---

# Summary: ​Sequential Attention: Making AI models leaner and faster without sacrificing accuracy

## Summary
Sequential Attention is a subset selection algorithm designed to make large-scale ML models leaner and faster by adaptively selecting the most informative components. It uses a greedy selection mechanism integrated directly into model training, avoiding the massive overhead of traditional methods. The algorithm achieves state-of-the-art results across various benchmarks, demonstrating competitive or leading prediction accuracy while drastically improving efficiency. This approach is pivotal for addressing the NP-hard challenge of subset selection in deep learning.

## Key points
- **Mechanism:** Uses a greedy selection process, sequentially adding the best next component (layer, block, or feature) based on importance evaluation.
- **Adaptivity:** Unlike "one-shot" attention, it adapts to previous selections, which is crucial for high-quality importance ranking.
- **Efficiency:** Integrates selection into a single training pass, allowing for fast, one-pass greedy selection without expensive marginal gain calculations.
- **Feature Selection:** At each step, it selects the unselected feature with the highest attention score, reflecting its marginal gain.
- **Equivalence:** For linear regression, Sequential Attention is mathematically equivalent to the Orthogonal Matching Pursuit (OMP) algorithm, which has provable guarantees.
- **Block Sparsification:** The extension, SequentialAttention++, unites differentiable pruning and combinatorial optimization to discover important weight blocks.
- **Benefits:** Offers improved efficiency, enhanced interpretability (via attention scores), and superior scalability for large-scale models.

## Why it matters
Software engineers and data practitioners should care because Sequential Attention provides a robust, efficient method to optimize model structure, leading to faster inference and smaller memory footprints without sacrificing predictive accuracy.
