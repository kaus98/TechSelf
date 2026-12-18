---
title: "GuaVAE: Guidance-Aligned End-to-End VAE Training for Latent Diffusion"
article: "guavae-guidance-aligned-end-to-end-vae-training-for-latent-diffusion-cc91d241.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.41506"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:02:27+00:00"
---

# Summary: GuaVAE: Guidance-Aligned End-to-End VAE Training for Latent Diffusion

## Summary
GuaVAE introduces an end-to-end VAE tuning method that uses internal diffusion transformer (DiT) features, guided by classifier-free guidance (CFG), to improve the latent space without relying on an external visual encoder. The method aligns the trainable DiT student's features with CFG-enhanced features from a frozen DiT teacher, backpropagating the alignment loss to update the VAE encoder. Experiments show that the tuned VAE improves generation quality across different DiT backbone sizes, achieving a gFID of 3.73 on ImageNet 256 × 256 without CFG, and 1.43 with CFG.

## Key points
- GuaVAE tunes a VAE by aligning its latent space with CFG-enhanced features from a frozen DiT teacher.
- The alignment loss is backpropagated through the trainable DiT student to update the VAE encoder.
- The teacher is prepared using an auxiliary head predicting diffusion velocity, similar to the first stage of Self-Transcendence.
- Using a low-noise interval for the teacher's timestep yields substantially better VAEs compared to naive timestep matching.
- Increasing the teacher and student backbone sizes improves downstream generation quality and narrows the gap with DINO-supervised VAEs.
- The method achieves a gFID of 3.73 on ImageNet 256 × 256 without CFG when combined with Self-Transcendence.
- With CFG sampling, the resulting model achieves a competitive gFID of 1.43 on ImageNet 256 × 256.

## Why it matters
Software engineers and data practitioners working on latent diffusion models should care because GuaVAE provides a powerful, self-contained method to enhance latent space quality, reducing dependency on external pre-trained encoders like DINO.
