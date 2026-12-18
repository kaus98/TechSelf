---
title: "K2-Horizon: A Frontier Fleet of Open Source Language Models"
article: "k2-horizon-a-frontier-fleet-of-open-source-language-models-a59a5fac.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.21003"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:03:58+00:00"
---

# Summary: K2-Horizon: A Frontier Fleet of Open Source Language Models

## Summary
K2-Horizon is a fleet of six fully open language models, ranging from 0.9B dense to a 375B-A23B MoE, engineered for general-purpose reasoning and agentic tasks. Key innovations include Mixture-of-Value Attention (MoVA) and softplus attention gating, with the 36B-A4B model nearly matching a 32B dense model using only one-seventh of the active parameters. The models are released with full transparency, including 10T synthetic pre-training tokens and detailed pipeline documentation. This comprehensive release allows researchers to study scaling and sparsity effectively, demonstrating strong performance across various benchmarks.

## Key points
- The fleet includes six models: 375B-A23B (MoE), 36B-A4B (MoE, MoVA), 32B (Dense), 7B (Dense), 3.7B (Dense), and 0.9B (Dense).
- MoVA (Mixture-of-Value Attention) and softplus attention gating are introduced to strengthen reasoning capabilities.
- The 36B-A4B model achieves performance comparable to a 32B dense model with only one-seventh of the active parameters.
- Uno, lossless diffusion adapters, are introduced to speed up decoding by up to 2.2× without a separate draft model.
- The release adheres to the LLM360 definition of open source, providing final weights, intermediate checkpoints, quantized builds, and training logs for all six models.
- The training utilized a corpus of roughly 10T synthetic pre-training tokens.
- The models are trained on a shared 22T-token pre-training corpus and recipe for four of the models.
- Comprehensive pipelines are released, covering pre-training, mid-training, SFT, and RL360 post-training.

## Why it matters
Software engineers and data practitioners should care because this fleet offers highly performant, transparently documented models ready for immediate deployment or fine-tuning. The detailed artifacts allow for rigorous study of scaling laws and architectural efficiency in agentic systems.
