---
title: "Recurloop Transformer: Superposition Across Depth and Tokens"
article: "recurloop-transformer-superposition-across-depth-and-tokens-1f36848a.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.03907"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:08:35+00:00"
---

# Summary: Recurloop Transformer: Superposition Across Depth and Tokens

## Summary
The Recurloop Transformer unifies vertical depth loops and horizontal cross-token loops in autoregressive modeling by employing gated RMS-rescaled feedback and asymmetric two-stream multiplexing. This architecture achieves significant efficiency gains, delivering up to 2.39× FLOP efficiency under finite data and 2.0× without data repetition across models up to 1.3B parameters. At 1.3B parameters, Recurloop surpasses Qwen3.5-2B-Base on the ten-task mean and all math/coding benchmarks, while its full-prefix decoding maintains high accuracy with fast inference.

## Key points
- **Architecture:** Combines vertical depth loops (layer iteration within a token) and horizontal cross-token loops (passing final state to the next token).
- **Mechanism:** Uses gated RMS-rescaled feedback and asymmetric two-stream multiplexing.
- **Key Insight:** Preserving an unperturbed token pathway enables cleaner information fusion between current tokens and carried history.
- **Efficiency (FLOPs):** Achieves up to 2.39× FLOP efficiency (2.0× without data repetition) compared to baselines.
- **Performance (1.3B):** Outperforms standard and looped baselines across all scales and surpasses Qwen3.5-2B-Base on the ten-task mean.
- **Inference:** Full-prefix decoding with Parallel KV caching boosts 1.3B four-task generation accuracy by +7.6 points.
- **Speed:** Delivers 1.64×–1.85× H100 wall-clock training speedups.
- **System:** Released models (113M–1.3B), data, and code.

## Why it matters
Software engineers and data practitioners should care because Recurloop offers a path to significantly boost performance per compute unit, leading to faster training runs and more capable models at fixed parameter counts.
