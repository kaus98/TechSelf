---
title: "WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation"
article: "wegen2-native-pixel-space-modeling-for-unified-multimodal-creation-cc866522.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.01618"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:11:54+00:00"
---

# Summary: WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation

## Summary
WeGen2 is a native unified foundation model designed for multimodal creation, integrating text and images directly in a pixel-space architecture. It employs an Asymmetrical Mixture-of-Transformer (A-MoT) and a Progressive Heterogeneous Training (PHT) paradigm to handle complex creation tasks. With 61B total parameters and 7B active parameters per generation token, WeGen2 achieves top-tier performance across 11 generation/editing benchmarks, demonstrating elaborate creation capabilities.

## Key points
- **Architecture:** Native unified model operating directly in pixel-space, learning from pixels and words without a pretrained vision encoder or VAE.
- **Core Component:** Asymmetrical Mixture-of-Transformer (A-MoT), which unifies understanding and generation branches.
- **A-AttnRes:** Introduces asymmetrical attention residuals, where the generation branch uses noisy-interrupted images and timesteps as extra input.
- **A-MoE:** Adapts expert assignment to two branches, featuring an always-active shared expert and learned routing to enhance expert effectiveness.
- **Training Paradigm:** Progressive Heterogeneous Training (PHT) with two stages: alignment (fundamental capability) and creation (complex tasks/resolution increase).
- **Scale:** 61B total parameters and 7B active parameters per generation token.
- **Performance:** Achieves top-tier results on 11 generation/editing benchmarks, surpassing Qwen-Image on PRISM-Bench (by 6.13 points) and UniCustom on MICo-Bench (by 12.51 points).

## Why it matters
Software engineers and data practitioners should care because WeGen2 provides a highly capable, unified framework for complex visual tasks, offering state-of-the-art performance in generation, editing, and multi-reference composition.
