---
title: "Posterior Matching Distillation"
article: "posterior-matching-distillation-0b588eaa.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.26629"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:12:32+00:00"
---

# Summary: Posterior Matching Distillation

## Summary
Posterior Matching Distillation (PMD) is a new distribution-based distillation method that accelerates generative models by matching the student's output distribution to the teacher's full conditional posterior at every noise level. PMD achieves this by matching exponentially reweighted averages of student samples to corresponding teacher posterior means, utilizing the "Tilt=Shift Identity." Experiments on SDXL and FLUX.2 demonstrate that PMD achieves the best FID among 4-step methods on both models while maintaining competitive or leading performance in prompt-alignment and perceptual quality.

## Key points
- PMD is a distribution-based distillation method that recovers the teacher’s full posterior at each trained noise level at zero population loss.
- It matches exponentially reweighted averages of student samples conditioned on a fixed noisy state to teacher posterior means.
- The "Tilt=Shift Identity" allows each target mean to be obtained via a single frozen-teacher evaluation at a shifted input.
- PMD imposes a family of constraints (tilted-mean constraints) that uniquely characterize the teacher’s full conditional posterior.
- It avoids the need for an auxiliary student-score network, unlike some other methods.
- Experiments show PMD achieves the best FID among 4-step methods on SDXL and FLUX.2.
- It maintains competitive or leading performance across prompt-alignment and perceptual-quality metrics.

## Why it matters
Software engineers and data practitioners working with diffusion models should care because PMD offers a state-of-the-art method for significantly reducing sampling steps (e.g., to 4 steps) while preserving high generative quality and diversity.
