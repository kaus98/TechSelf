---
title: "Mitigating memorization in LLMs"
article: "mitigating-memorization-in-llms-fb6d4207.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/mitigating-memorization-in-llms/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:52:38+00:00"
---

# Summary: Mitigating memorization in LLMs

## Summary
The article details an exploration into mitigating memorization in Large Language Models (LLMs) by testing various techniques on a cricket match prediction dataset. The research found that larger models generally perform better and exhibit more memorization, particularly for pre-cutoff events. The most successful mitigation technique was divergence decoding, which reduced pre-cutoff performance without harming post-cutoff performance, suggesting it effectively removes memorized knowledge.

## Key points
- The study aimed to measure when LLMs rely on memorized facts versus reasoning, using cricket match previews as a benchmark.
- Three hypotheses were tested: general predictive ability (H1), pre-cutoff advantage (H2), and overconfidence (Sharpness).
- Divergence decoding steers the frontier model using auxiliary models trained on specific knowledge cutoffs (e.g., pre-2015 vs. pre-2026).
- Divergence decoding successfully reduced pre-cutoff performance without degrading post-cutoff performance on the cricket dataset.
- Distillation of the steered model underperformed the divergence-decoded model, possibly due to insufficient task-related tokens in the distillation data mix.
- Rewriting previews into "podcast form" improved performance, showing better pre- and post-cutoff results with a larger post-cutoff gain.
- A Natural Language Autoencoder (NLA) showed that sentiment in its decoding correlated highly ($\text{corr} \sim 0.93$) with the model's final prediction.
- Sequence effects analysis using NLA revealed that the model seems to finalize its decision around the middle layer, suggesting layer pruning could be beneficial.

## Why it matters
Software engineers and data practitioners should care because these findings provide concrete, successful methods (like divergence decoding) to create LLMs that generalize better to new scenarios rather than just regurgitating training data.
