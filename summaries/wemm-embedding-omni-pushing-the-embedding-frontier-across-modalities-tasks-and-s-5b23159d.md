---
title: "WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales"
article: "wemm-embedding-omni-pushing-the-embedding-frontier-across-modalities-tasks-and-s-5b23159d.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.15097"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:24:14+00:00"
---

# Summary: WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales

## Summary
WeMM-Embedding-Omni is a family of universal omnimodal embedding models that extends the WeMM-Embedding series across modalities, tasks, and scales, supporting inputs like text, images, visual documents, standalone audio, and native audio–visual videos. The models are trained via a three-stage pipeline involving large-scale omnimodal alignment, multi-teacher distillation, and joint training with closed-set decision tasks. The flagship 35B-A3B variant achieves a state-of-the-art score of 65.4 on MMEB-v3, and the 0.9B model surpasses many larger baselines, leading to substantial performance gains across various benchmarks.

## Key points
- The model family spans sizes from 0.9B to 35B-A3B with flexible output dimensions.
- It supports text, images, visual documents, standalone audio, and native audio–visual videos with arbitrarily interleaved inputs.
- Training uses a three-stage pipeline: large-scale omnimodal alignment $\rightarrow$ multi-teacher distillation $\rightarrow$ joint adaptation for closed-set tasks.
- The 35B-A3B model reaches 65.4 on MMEB-v3, surpassing all prior models.
- The 0.9B model achieves 58.1 on MMEB-v3, beating most larger baselines.
- It outperforms prior baselines by nearly 10 points on MAEB audio and MVEB audio–visual video benchmarks.
- Joint audio–visual encoding consistently improves performance over visual-only representations.
- The audio corpus is systematically organized across speech, music, and environmental sounds, with diverse supervision types.

## Why it matters
Software engineers and data practitioners should care because this family provides state-of-the-art, highly versatile embedding models ready for deployment across diverse multimodal tasks, from retrieval to decision-making. The availability of models across many scales (especially the efficient 0.9B) allows for flexible resource allocation depending on the application's needs.
