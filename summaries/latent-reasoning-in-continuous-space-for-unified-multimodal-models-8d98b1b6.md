---
title: "Latent Reasoning in Continuous Space for Unified Multimodal Models"
article: "latent-reasoning-in-continuous-space-for-unified-multimodal-models-8d98b1b6.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2610.42149"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:04:10+00:00"
---

# Summary: Latent Reasoning in Continuous Space for Unified Multimodal Models

## Summary
The paper introduces LARC (Latent Reasoning in Continuous space) to address the modality mismatch in Unified Multimodal Models (UMMs), where discrete token reasoning struggles to effectively guide continuous image generation. LARC employs a two-stage training framework: curriculum supervised fine-tuning (SFT) and information-gain reinforcement learning (RL). This approach enables latent reasoning to operate in the continuous hidden state space, leading to significant improvements in generation quality and prompt following. Notably, LARC achieves state-of-the-art performance on GenEval with a 7%p gain over BAGEL and exhibits clear test-time scaling behavior.

## Key points
- **Modality Mismatch:** The core issue is that reasoning occurs in discrete token space while image generation is in continuous space, limiting UMM performance.
- **LARC Framework:** Proposes performing reasoning directly in the continuous latent space of the UMM.
- **Stage 1 (Curriculum SFT):** Gradually converts token-level reasoning into latent reasoning by progressively activating latent steps during supervised fine-tuning.
- **Stage 2 (Information-Gain RL):** Self-evolves latent reasoning using an information-gain reward, quantifying how much each latent step improves the predictive image distribution.
- **Rewards:** Uses an information-gain reward coupled with a collapse-prevention reward to maintain trajectory diversity without ground-truth supervision.
- **Interleaved Trajectory:** Reasoning is modeled as an alternating sequence of language mode (text tokens) and latent mode (continuous hidden states).
- **Results:** Achieves state-of-the-art performance on GenEval and demonstrates clear test-time scaling across GenEval, DPG-Bench, and OneIG-Bench.

## Why it matters
Software engineers and data practitioners working on advanced generative AI, especially text-to-image models, should care because LARC provides a proven methodology to unlock superior performance and predictable scaling behavior in UMMs.
