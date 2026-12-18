---
title: "Quantization Everywhere with Rotated Fourier Surrogate"
article: "quantization-everywhere-with-rotated-fourier-surrogate-25832590.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.00568"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:13:29+00:00"
---

# Summary: Quantization Everywhere with Rotated Fourier Surrogate

## Summary
Rotated Fourier Surrogate (RFS) is introduced as a unified framework that extends the Straight-Through Estimator (STE) by analytically reflecting the structure of the quantization operator through a rotated Fourier representation. RFS provides a principled, stable, and computationally efficient gradient estimator that resolves the forward-backward mismatch inherent in STE. Experiments across diverse settings, including LLMs, vision transformers, and CNNs, consistently show that RFS improves upon state-of-the-art baselines across various quantization paradigms.

## Key points
- RFS is a unified gradient surrogate that generalizes STE, recovering it when the Fourier amplitude is zero.
- It handles both integer (INT) and floating-point (FP) quantization via a common locally normalized rounding formulation.
- For weights, RFS provides heterogeneous element-wise gradient modulation; for activations, it stabilizes gradients of shared quantization parameters.
- Theoretically, RFS is characterized as well-conditioned, with an interpretable well-conditioned region defined by its Fourier amplitude.
- RFS is plug-and-play and incurs negligible computational overhead compared to other methods.
- It has been evaluated across QAT, QAD, and PTQ paradigms for weight and activation quantization.
- RFS demonstrates superior performance compared to alternatives like DSQ, EWGS, and FDA-BNN across various settings.

## Why it matters
Software engineers and data practitioners working on efficient model deployment should care because RFS offers a high-performance, low-overhead solution to improve quantized model quality across nearly all modern neural network architectures and quantization types.
