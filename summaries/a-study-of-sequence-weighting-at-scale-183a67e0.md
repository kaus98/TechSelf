---
title: "A study of sequence weighting at scale"
article: "a-study-of-sequence-weighting-at-scale-183a67e0.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/a-study-of-sequence-weighting-at-scale/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:24:53+00:00"
---

# Summary: A study of sequence weighting at scale

## Summary
The study investigated the scaling laws of data weighting by measuring how strongly a model's loss reduction depends on a sequence's assigned weight across different model sizes. The results reveal a non-monotonic behavior in the effective sequence weight exponent ($p^*$), showing that small-scale models learn general patterns independent of weight, medium-scale models learn data-specific patterns proportional to weight, and large-scale models revert to learning all patterns independent of weight. This non-monotonicity suggests that scaling laws for data mixing are not always predictable, which is a critical finding for training methodology.

## Key points
- The study analyzes data weighting by measuring the effective sequence weight exponent ($p^*$), which quantifies the power relationship between sequence weight and expected loss decrease.
- The observed trend is non-monotonic: small-scale models exhibit low $p^*$, medium-scale models exhibit higher $p^*$, and large-scale models exhibit low $p^*$.
- Small-scale models learn general patterns independent of data weight.
- Medium-scale models learn data-specific patterns proportional to their data weight.
- Large-scale models learn all patterns present in the data regardless of weight.
- The behavior is tested across three families: JS-dense (in-house), JS-sparse (in-house MoE), and Qwen 2.5 (open-weight).
- Training for more epochs shifts the peak of $p^*$ towards smaller model scales.

## Why it matters
Software engineers and data practitioners should care because these aberrant scaling behaviors dictate how they should extrapolate hyperparameter settings (like data mix weights) from small to large models, preventing inaccurate training assumptions.
