---
title: "Reconciling modern machine-learning practice and the classical bias-variance trade-off"
article: "reconciling-modern-machine-learning-practice-and-the-classical-bias-variance-tra-7cacd92c.md"
source: "Data Science Research Papers"
url: "https://arxiv.org/pdf/1812.11118"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:06:59+00:00"
---

# Summary: Reconciling modern machine-learning practice and the classical bias-variance trade-off

## Summary
This paper reconciles the classical bias-variance trade-off with modern machine learning practice, where very rich models often achieve high test accuracy despite appearing over-fitted. The authors introduce the "double descent" curve, which extends the textbook U-shaped curve to show that performance improves even when model capacity increases beyond the point of interpolation. This pattern is observed across various models and datasets, suggesting that increasing capacity allows for finding simpler, lower-norm interpolating functions that generalize better.

## Key points
- The classical bias-variance trade-off suggests balancing under-fitting and over-fitting, leading to a U-shaped risk curve.
- Modern practice often uses very rich models (e.g., neural networks) that interpolate data, which classically suggests over-fitting.
- The paper proposes the "double descent" curve, which subsumes the classical U-shaped curve by showing performance improves after interpolation.
- The mechanism for double descent is linked to finding the smoothest (minimum norm) interpolating function within a larger function class.
- For Random Fourier Features (RFF), the learning procedure minimizes empirical risk using squared loss, selecting the minimum $\ell_2$ norm minimizer when non-unique.
- The double descent pattern is empirically demonstrated using the MNIST dataset for RFF models.

## Why it matters
Software engineers and data practitioners should care because the double descent curve challenges the notion that zero training error automatically implies poor generalization, guiding decisions on when to use larger, interpolating models.
