---
title: "MinerU2.5: A Decoupled Vision-Language Model for Efficient High-Resolution Document Parsing"
article: "mineru2-5-a-decoupled-vision-language-model-for-efficient-high-resolution-docume-170e8a62.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2509.22186"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:06:14+00:00"
---

# Summary: MinerU2.5: A Decoupled Vision-Language Model for Efficient High-Resolution Document Parsing

## Summary
MinerU2.5 is a 1.2B-parameter vision-language model designed for efficient, state-of-the-art high-resolution document parsing. It utilizes a coarse-to-fine, two-stage strategy that decouples global layout analysis from local content recognition. The model achieves SOTA recognition accuracy across multiple benchmarks while maintaining significantly lower computational overhead compared to other models. This approach is supported by a comprehensive data engine that generates diverse, large-scale training corpora.

## Key points
- **Model Size:** 1.2B parameters.
- **Architecture:** Decoupled vision-language model.
- **Parsing Strategy:** Coarse-to-fine, two-stage inference mechanism.
- **Stage 1:** Efficient layout analysis on downsampled images for global structure identification.
- **Stage 2:** Targeted content recognition on native-resolution crops guided by the global layout.
- **Efficiency Gain:** Reduces computational cost by an order of magnitude compared to native-resolution end-to-end approaches.
- **Data Engine:** A closed-loop system for generating large-scale, high-quality training corpora.
- **Performance:** Achieves SOTA performance on multiple benchmarks, outperforming general-purpose and domain-specific models.

## Why it matters
Software engineers and data practitioners working on document understanding, RAG systems, or intelligent document analysis should care because MinerU2.5 offers a highly efficient, high-accuracy solution for processing complex, high-resolution documents.
