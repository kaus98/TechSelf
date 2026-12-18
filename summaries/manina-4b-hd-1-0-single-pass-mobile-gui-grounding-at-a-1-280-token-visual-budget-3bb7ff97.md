---
title: "Manina-4B-HD-1.0: Single-Pass Mobile GUI Grounding at a 1,280-Token Visual Budget"
article: "manina-4b-hd-1-0-single-pass-mobile-gui-grounding-at-a-1-280-token-visual-budget-3bb7ff97.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.00985"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:05:52+00:00"
---

# Summary: Manina-4B-HD-1.0: Single-Pass Mobile GUI Grounding at a 1,280-Token Visual Budget

## Summary
Manina-4B-HD-1.0 is a 4-billion-parameter single-pass GUI grounding model built on Qwen/Qwen3.5-4B, designed to operate efficiently within a 1,280-token visual budget for mobile devices. It achieves 96.81% accuracy on ScreenSpot-v2 mobile, cutting icon localization errors by 36.4% compared to the base model, and reaches a 26.3% full-task pass rate on iOSWorld when paired with GPT-4o. This performance demonstrates that a compact, single-pass architecture can rival larger models while maintaining high accuracy under strict resource constraints.

## Key points
- **Model:** Manina-4B-HD-1.0, built on Qwen/Qwen3.5-4B, is a 4B parameter model.
- **Method:** Utilizes a single forward pass with a lightweight spatial readout head instead of multi-step autoregressive decoding.
- **Budget:** Operates strictly within a 1,280 visual token cap per screen.
- **ScreenSpot-v2 Results:** Achieves 96.81% accuracy on mobile (485/501) and 94.18% overall (support kl).
- **Performance Gain:** Cuts mobile icon localization errors by 36.4% relative to the base model at the same budget.
- **Downstream Evaluation:** Achieves 26.3% full-task pass rate on iOSWorld (Vision-Only) when paired with gpt-4o-2024-11-20.
- **Decoding Technique:** Employs distribution-consistent candidate selection using spatial support consistency ($\text{kl}$) or ($\text{kl iou}$).
- **Efficiency:** Sustains $>93\%$ accuracy on held-out Retina screens at $\sim 300$ ms warm latency.

## Why it matters
Software engineers and data practitioners working on mobile GUI agents should care because this model offers state-of-the-art performance in a highly efficient, single-pass format. It provides a compact, reproducible reference point for deploying high-accuracy visual grounding on resource-constrained mobile environments.
