---
title: "AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression"
article: "anyflow-2-0-large-scale-video-diffusion-distillation-with-distributional-traject-8246e5c5.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.05524"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:52:02+00:00"
---

# Summary: AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression

## Summary
AnyFlow 2.0 introduces a single-stage diffusion distillation framework utilizing Distributional Trajectory Regression (DTR) to overcome diversity loss in prior joint distillation methods. DTR complements trajectory and distribution supervision by applying both to the same on-policy student states along a parameterized trajectory, which is further enhanced by a parameterized fake score to improve distributional accuracy. This framework achieves state-of-the-art data-free distillation across text-to-image, text-to-video, and omnimodal models, demonstrating superior performance over pure trajectory-based and distribution-based methods.

## Key points
- **AnyFlow 2.0** is a single-stage diffusion distillation framework trained with **Distributional Trajectory Regression (DTR)**.
- DTR applies trajectory and distribution supervision simultaneously to the same on-policy student states within each large transition.
- A continuous curvature head parameterizes the student's output trajectory, enabling joint velocity regression and distribution matching at intermediate states.
- A **parameterized fake score** is introduced to mitigate extrapolation errors and distribution mixing inherent in standard fake-score estimation.
- The framework outperforms pure trajectory-based and distribution-based methods, as well as prior joint distillation baselines.
- Performance is demonstrated across text-to-image, text-to-video, and omnimodal models (5.6B to 33B parameters).
- It shows superior trajectory initialization when extended to autoregressive video diffusion post-training.

## Why it matters
Software engineers and data practitioners working with large-scale diffusion models should care because AnyFlow 2.0 provides a state-of-the-art, unified method for reducing sampling costs while maintaining high visual quality and sample diversity.
