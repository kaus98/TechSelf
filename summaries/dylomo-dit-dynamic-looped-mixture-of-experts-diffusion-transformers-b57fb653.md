---
title: "DyLoMo-DiT: Dynamic Looped Mixture-of-Experts Diffusion Transformers"
article: "dylomo-dit-dynamic-looped-mixture-of-experts-diffusion-transformers-b57fb653.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.30844"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:58:48+00:00"
---

# Summary: DyLoMo-DiT: Dynamic Looped Mixture-of-Experts Diffusion Transformers

## Summary
DyLoMo-DiT introduces a Dynamic Looped Mixture-of-Experts Diffusion Transformer that efficiently allocates parameter capacity, computation, and depth by reusing parameters via weight-shared loops and employing sparse experts. This architecture dynamically varies the number of passes across noise levels, assigning more passes to low-noise steps. Experiments demonstrate that DyLoMo-DiT reduces FID by 11–24% relative to DiT and 36–56% relative to DiT-MoE at matched budgets, and achieves a higher GenEval score than FLUX.1 with significantly fewer active parameters.

## Key points
- **Architecture:** Dynamic Looped MoE DiT (DyLoMo-DiT) combines weight-shared recurrent layers with sparse experts.
- **Parameter Efficiency:** Reuses parameters by looping middle layers, adding effective depth without duplicating parameters.
- **Dynamic Computation:** Uses a dynamic loop schedule, assigning more passes to low-noise steps.
- **ImageNet Results:** Reduces FID by 11–24% relative to DiT (B, L, XL tiers).
- **Text-to-Image Results:** Achieves a GenEval score of 0.714, higher than FLUX.1 (0.673).
- **Parameter Scaling:** The text-to-image variant uses only 1.05B active parameters compared to 12B for FLUX.1.
- **Design Space:** Jointly allocates parameters (via experts), computation (via loop schedule), and depth (via recurrence).
- **Special Cases:** DyLoMo-DiT encompasses DiT (one expert, one pass) and MoE-DiT (uniform depth, sparse experts).

## Why it matters
Software engineers and data practitioners working with large-scale diffusion models should care because DyLoMo-DiT offers a superior, highly efficient scaling paradigm, allowing for better generation quality with reduced memory and computational overhead.
