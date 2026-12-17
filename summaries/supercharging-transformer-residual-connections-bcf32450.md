---
title: "Supercharging transformer residual connections"
article: "supercharging-transformer-residual-connections-bcf32450.md"
source: "Google Research Blog"
url: "https://research.google/blog/supercharging-transformer-residual-connections/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:20:32+00:00"
---

# Summary: Supercharging transformer residual connections

## Summary
DeepCrossAttention (DCA) enhances transformer networks by replacing traditional, fixed residual connections with a dynamic routing mechanism utilizing depth-wise cross-attention. This allows each layer to selectively combine outputs from preceding layers, mitigating information dilution common in deep networks. DCA achieves comparable or improved model quality while reducing the parameter count by up to 30-40%, enabling models to reach performance milestones up to three times faster.

## Key points
- DCA generalizes residual connections by allowing layers to dynamically select and route features from preceding layers.
- It introduces dynamic layer routing, computing unique mixing weights per token using a static base and input-dependent projection.
- DCA employs depth-wise cross-attention (split Q/K/V), applying attention across layers in depth rather than just across tokens.
- On LM1B and C4, DCA reached standard transformer performance in up to five times fewer training steps.
- DCA achieved a 29% reduction in depth (30 layers vs. 42 layers) to reach a perplexity of <14 on LM1B.
- DCA adds negligible parameters (less than 0.2% of total model size) while increasing memory bandwidth.
- DCA can be retrofitted onto pre-trained transformers, reducing LM1B perplexity by 0.19.
- Related techniques include Attention Residuals and Hyper-connections, which also focus on selective retrieval or parallel stream expansion.

## Why it matters
Software engineers and data practitioners working with large-scale transformers should care because DCA offers a path to building significantly more efficient and higher-performing models without drastically increasing computational overhead.
