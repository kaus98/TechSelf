---
title: "TimesFM-3: A zero-shot foundation model for multivariate forecasting"
article: "timesfm-3-a-zero-shot-foundation-model-for-multivariate-forecasting-14a087bd.md"
source: "Google Research Blog"
url: "https://research.google/blog/timesfm-3-a-zero-shot-foundation-model-for-multivariate-forecasting/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:28:21+00:00"
---

# Summary: TimesFM-3: A zero-shot foundation model for multivariate forecasting

## Summary
TimesFM-3 is a state-of-the-art, zero-shot foundation model designed for highly accurate multivariate time series forecasting in a single forward pass. The model has 330 million parameters and was pre-trained on over 1 trillion time points from a real-world and synthetic corpus. It achieves top-ranked performance on major benchmarks like Gift-Eval, FEV-Bench, and Time, significantly outperforming other foundation models in both point and probabilistic forecasting.

## Key points
- It is a zero-shot foundation model built upon a decoder-only transformer architecture.
- It natively supports multivariate forecasting, allowing joint prediction of multiple coevolving time series.
- The model supports three types of covariates: multiple targets, past covariates, and past-future (dynamic) covariates.
- Time series are processed by patching contiguous data points into 32 time steps.
- The architecture uses alternating attention: causal temporal attention (horizontal) and full variate attention (vertical).
- Forecasting is done non-autoregressively using Contiguous Patch Masking, generating the entire horizon in one pass.
- It predicts 9 quantiles (10th to 90th percentile) for each target series at every horizon step.
- On Gift-Eval, TimesFM-3 is top-ranked, and its multivariate mode shows significant performance gains over univariate mode.

## Why it matters
Software engineers and data practitioners should care because TimesFM-3 provides a ready-to-use, high-performance solution for complex forecasting tasks without requiring task-specific fine-tuning. It can be immediately deployed via GitHub, HuggingFace, or BigQuery.
