---
title: "MiDiVLA: Pretraining Vision-Language-Action Models with Multi-Scale Decoupled Latent Actions from Internet Videos"
article: "midivla-pretraining-vision-language-action-models-with-multi-scale-decoupled-lat-c8652b0e.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.16918"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:07:28+00:00"
---

# Summary: MiDiVLA: Pretraining Vision-Language-Action Models with Multi-Scale Decoupled Latent Actions from Internet Videos

## Summary
MiDiVLA is a framework designed to learn latent actions from unlabeled Internet videos by employing multi-scale decoupled dynamics modeling. The framework leverages two key observations: action information is distributed across multiple quantization scales, and the coarsest scale offers the clearest action localization. By applying a degeneration constraint to concentrate critical dynamics at the coarsest scale and using a temporal composition branch, MiDiVLA generates cleaner pseudo-labels for VLA pretraining. Evaluation across LARY, SimplerEnv, and Franka tasks showed MiDiVLA achieves competitive representation quality, notably improving average success rates from 52.1% to 64.6% in SimplerEnv when paired with EgoDex pretraining.

## Key points
- Proposes MiDiVLA to learn latent actions from unlabeled Internet videos using multi-scale decoupled dynamics modeling.
- Identifies two empirical findings: "sensitivity without exclusivity" and "bottleneck placement reshapes action allocation."
- Applies a degeneration constraint to concentrate transition-critical dynamics at the coarsest scale, which lacks an upstream path for action leakage.
- Introduces a temporal composition branch to encourage reusable, compositional transition dynamics over frame-specific artifacts.
- Pre-trains VLA models using these latent actions, followed by adaptation with limited robot data.
- Achieves competitive average representation quality on LARY, particularly strong on robot-centric splits.
- Improves average success in SimplerEnv from 52.1% to 64.6% (with EgoDex pretraining).
- Improves average success on Franka tasks from 38.7% to 61.7% (with EgoDex pretraining).

## Why it matters
Software engineers and data practitioners working on embodied AI and robotics should care because MiDiVLA provides a scalable method to generate high-quality, disentangled action supervision from massive, readily available Internet video datasets, reducing reliance on expensive, embodiment-specific teleoperated data.
