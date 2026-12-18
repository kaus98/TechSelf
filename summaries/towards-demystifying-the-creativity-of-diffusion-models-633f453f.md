---
title: "Towards demystifying the creativity of diffusion models"
article: "towards-demystifying-the-creativity-of-diffusion-models-633f453f.md"
source: "Google Research Blog"
url: "https://research.google/blog/towards-demystifying-the-creativity-of-diffusion-models/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:44:21+00:00"
---

# Summary: Towards demystifying the creativity of diffusion models

## Summary
The creativity of diffusion models, their ability to generate novel data beyond memorizing training examples, is mathematically shown to be a consequence of neural networks learning a "smoothed" version of the score function. This smoothing causes the denoising process to interpolate between training data points along the hidden data manifold. This mechanism allows models to generate new, plausible data rather than just reproducing existing ones.

## Key points
- Creativity stems from neural networks learning a "smoothed" score function, not just perfect reconstruction.
- The denoising process involves a "force field" dictated by the score function (SF) guiding noise particles to data points.
- In 1-D examples, perfect SF leads to memorization (collapse onto training points), while approximation leads to interpolation.
- Stronger weight decay (WD) increases the smoothness of the learned SF, enhancing interpolation.
- Score smoothing creates an "interpolation zone" between training data points, enabling novelty.
- In high-dimensional settings, smoothing is direction-dependent: it slows flow tangentially but maintains convergence toward the manifold.
- This balance between quality and novelty is achieved because smoothing reduces collapse tendency along tangential directions.

## Why it matters
Software engineers and data practitioners should care because this demystifies the "black-box" nature of diffusion models, providing a predictable mathematical foundation for their creative outputs. It suggests that novel generation is an inherent property of the learning process itself.
