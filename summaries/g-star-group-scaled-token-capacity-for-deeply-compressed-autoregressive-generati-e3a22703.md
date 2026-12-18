---
title: "G-STAR: Group-Scaled Token Capacity for Deeply Compressed Autoregressive Generation"
article: "g-star-group-scaled-token-capacity-for-deeply-compressed-autoregressive-generati-e3a22703.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.13004"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:01:51+00:00"
---

# Summary: G-STAR: Group-Scaled Token Capacity for Deeply Compressed Autoregressive Generation

## Summary
GSTAR proposes a spatial–group co-scaling framework built upon product quantization to enable highly compressed discrete autoregressive image generation. The core principle dictates that group size should scale quadratically with the per-axis spatial compression factor, allowing for 32$\times$ and effective 64$\times$ compression while maintaining strong performance. By introducing a lightweight semi-autoregressive decoder, GSTAR achieves a 20$\times$ speedup over prior discrete autoregressive models at 1024$\times$1024 resolution, generating images in just 2.5 seconds on an NVIDIA H200.

## Key points
- **Framework:** GSTAR (Group-Scaled Token Capacity) utilizes a spatial–group co-scaling principle based on product quantization.
- **Compression:** Achieves 32$\times$ and effective 64$\times$ spatial compression while preserving representation quality.
- **Decoder:** Employs a lightweight semi-autoregressive depth decoder, running most layers in parallel with a causal path in the final layer for intra-group conditioning.
- **Performance (Latency):** Delivers a 20$\times$ speedup over prior discrete autoregressive models at 1024$\times$1024 resolution.
- **Performance (Time):** Generates each 1024$\times$1024 image in 2.5 seconds on a single NVIDIA H200.
- **Models:** Validated with GSTAR-Pro (8B) and GSTAR-Flash (1.7B) models.
- **Benchmarks:** Tested across five benchmarks: GenEval, DPG-Bench, PRISM, LongText-Bench, and Qwen-Image-Bench.
- **Methodology:** Systematically studies how group scaling preserves representation quality under high compression.

## Why it matters
Software engineers and data practitioners working on large-scale generative models should care because GSTAR provides a highly efficient architecture that drastically reduces inference latency without sacrificing the high quality of autoregressive image generation.
