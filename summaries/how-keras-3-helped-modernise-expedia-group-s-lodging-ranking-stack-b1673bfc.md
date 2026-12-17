---
title: "How Keras 3 Helped Modernise Expedia Group’s Lodging Ranking Stack"
article: "how-keras-3-helped-modernise-expedia-group-s-lodging-ranking-stack-b1673bfc.md"
source: "Expedia Group Tech Blog"
url: "https://medium.com/expedia-group-tech/how-keras-3-helped-modernise-expedia-groups-lodging-ranking-stack-7fec96f052fd?source=rss----38998a53046f---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:24:50+00:00"
---

# Summary: How Keras 3 Helped Modernise Expedia Group’s Lodging Ranking Stack

## Summary
Expedia Group modernized its lodging ranking stack by migrating to Keras 3 and treating the framework shift as a full architecture overhaul. This involved rewriting components to leverage Keras 3's backend-agnostic capabilities and enabling the separation of preprocessing and scoring graphs. The outcome was a significant performance boost, resulting in model training being 30% faster and P99 inference latency being cut by two-thirds.

## Key points
- The core service handles personalized property ranking for user search requests.
- The prior stack featured a coupled serving graph where preprocessing and neural network scoring were bundled in one TensorFlow graph.
- Keras 3 enabled the adoption of JIT compilation, allowing the model to be traced into a static graph for XLA optimization.
- The architecture was split into a TensorFlow preprocessing graph (handling string operations) and a Keras numeric graph.
- The optimized serving utilizes ONNX and TensorRT to apply hardware-specific optimizations like kernel fusion.
- Triton Inference Server is used to ensemble the separate preprocessing and model graphs at serving time.
- Keras 3 introduced backend-agnostic code, allowing future flexibility to use PyTorch or JAX.
- The migration allowed the adoption of newer features like Muon optimizers and Mixer-style architectures.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how a framework migration can drive deep architectural modernization, leading to measurable gains in training speed and inference latency.
