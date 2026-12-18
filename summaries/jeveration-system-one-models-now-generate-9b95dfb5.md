---
title: "Jeveration: System One Models Now Generate"
article: "jeveration-system-one-models-now-generate-9b95dfb5.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.24738"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:03:44+00:00"
---

# Summary: Jeveration: System One Models Now Generate

## Summary
Jeveration introduces a method where System One models generate high-quality images in a single forward pass by treating image generation as a typed decision. The key innovation involves conditioning all parallel predictions on a shared random state to ensure global image coherence, which is further guided by learning a distribution over discrete image codes. This unified architecture supports text-to-image generation, image-to-image generation, and dense prediction within one checkpoint, achieving 78 ms latency for a 512x512 image, which is up to 122$\times$ faster than existing unified models.

## Key points
- Jeveration builds upon a frozen vision-language model (VLM) and repurposes its visual-semantic knowledge for holistic image generation.
- It unifies three tasks: text-to-image generation, image-to-image generation, and dense prediction within a single architecture.
- Image generation is achieved by having the model select a codebook entry at each code position as a typed decision.
- Global coherence is maintained by conditioning all parallel predictions on a shared random state.
- The model is trained by first learning a distribution over discrete image codes to guide the single-pass decisions.
- The architecture utilizes LoRA adapters and task-specific output heads on the frozen VLM.
- Performance metrics include 0.74 GenEval at 512 px in 78 ms on one H200.
- Image-to-image generation closely follows the input structure, and dense prediction uses class Choices or real-valued Scores.

## Why it matters
Software engineers and data practitioners should care because Jeveration provides a highly efficient, unified paradigm for generative AI, drastically reducing inference latency for complex visual tasks. This allows for deploying single checkpoints that handle multiple visual outputs (generation and perception) simultaneously.
