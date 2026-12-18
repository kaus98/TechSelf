---
title: "A decoder-only foundation model for time-series forecasting"
article: "a-decoder-only-foundation-model-for-time-series-forecasting-08637473.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2310.10688"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:00:42+00:00"
---

# Summary: A decoder-only foundation model for time-series forecasting

## Summary
This paper introduces *TimesFM*, a decoder-only foundation model designed for time-series forecasting, which achieves zero-shot performance comparable to state-of-the-art supervised models across various datasets. The model is pre-trained on a massive corpus combining real-world and synthetic time-series data and utilizes an input patching mechanism within its decoder-only attention architecture. The outcome demonstrates that *TimesFM* can yield accurate zero-shot forecasts across different domains, forecasting horizons, and temporal granularities, even at a fraction of the cost of large language model-based forecasters.

## Key points
- The model is a decoder-only attention architecture, inspired by LLMs, trained with input patching.
- It is pre-trained on a large time-series corpus comprising both real-world and synthetic datasets.
- Zero-shot performance on unseen datasets approaches that of state-of-the-art supervised models.
- The architecture supports variable context (history length), prediction (horizon) lengths, and time granularities at inference.
- The model is relatively small, featuring 200M parameters and pretraining on $O(100B)$ timepoints.
- A key design choice is allowing output patches to be longer than input patches, enabling efficient long-horizon forecasting.
- The model is presented as a superior alternative to using general LLMs (like GPT-3/LLaMA-2) for zero-shot forecasting due to its specialized training.

## Why it matters
Software engineers and data practitioners working with time-series data should care because *TimesFM* offers a powerful, pre-trained solution that drastically reduces the training burden and compute requirements for deploying high-accuracy, zero-shot forecasting capabilities across diverse applications.
