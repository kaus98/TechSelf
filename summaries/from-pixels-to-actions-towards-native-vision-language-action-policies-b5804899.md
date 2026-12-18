---
title: "From Pixels to Actions - Towards Native Vision-Language-Action Policies"
article: "from-pixels-to-actions-towards-native-vision-language-action-policies-b5804899.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.06918"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:01:16+00:00"
---

# Summary: From Pixels to Actions - Towards Native Vision-Language-Action Policies

## Summary
NEO-VLA introduces a structurally encoder-free vision-language-action framework where image pixels are tokenized by lightweight patch convolutional layers and evolve jointly with language within the backbone. This allows a flow-matching action expert to access instruction-conditioned visual representations at various computational depths, rather than relying on a fixed encoder output. The results show that native architectures outperform encoder-based ones, and layer-wise probing confirms that action-critical signals often peak before the final representation. Consequently, NEO-VLA achieves stronger and more robust control across diverse manipulation settings and distribution shifts.

## Key points
- NEO-VLA is a structurally encoder-free VLA framework, mapping pixels directly into the backbone token space.
- It utilizes a flow-matching action expert that reads cached keys and values from diverse backbone layers.
- The design makes visual readout depth an explicit policy choice, allowing access to early, late, or multiple stages of visual computation.
- Analysis shows that early-layer readouts consistently outperform those restricted to later representations when the backbone is frozen.
- Full fine-tuning benefits most from combining early and late features.
- NEO-VLA achieves higher LIBERO success rates compared to Qwen3-VL-2B and Gemma-3-4B, especially when the backbone is frozen.
- The model demonstrates robust control under distribution shifts, including camera perturbations and image noise, on LIBERO, LIBERO-plus, and RoboTwin 2.0.

## Why it matters
Software engineers and data practitioners working on embodied AI and robotic control should care because NEO-VLA provides a superior, native architecture that proves accessing intermediate visual features is crucial for robust action prediction.
