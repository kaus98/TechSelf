---
title: "SAMTok-v2: A Flexible-Prompt Object Tokenizer with Dense Grounded Data at Scale"
article: "samtok-v2-a-flexible-prompt-object-tokenizer-with-dense-grounded-data-at-scale-e8e87222.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.14240"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:16:29+00:00"
---

# Summary: SAMTok-v2: A Flexible-Prompt Object Tokenizer with Dense Grounded Data at Scale

## Summary
SAMTok-v2 introduces a flexible-prompt object tokenizer that unifies point, box, and mask inputs into a shared two-token representation for Multimodal Large Language Models (MLLMs). It leverages DenseWorld-v2, which annotates 11.2M images with dense, phrase-to-object grounded captions, and employs a multi-stage training pipeline including task experts and Multi-Teacher On-Policy Distillation (MOPD). The outcome shows that SAMTok-v2 4B achieves 79.5 gIoU on GRES and 65.5 grounded recall on DGC, demonstrating significant performance gains over previous methods.

## Key points
- **Flexible-Prompt Tokenizer:** Maps point, box, and mask prompts to a shared two-token representation using a common encoder and residual quantizer.
- **DenseWorld-v2 Data:** Annotates 11.2M SA-1B images with 11.2M dense grounded captions, supporting one-to-many phrase and part-whole associations.
- **Training Pipeline:** Involves Mid-training (using DenseWorld-v2 and VQA replay), followed by Task Experts (segmentation, region captioning, dense grounded captioning, VQA), and finally Cold-start SFT and MOPD.
- **Evaluation Benchmarks:** Introduces Re-RES (Repaired benchmark for segmentation) and DGC-Bench (separately measures caption content and phrase-to-mask grounding).
- **Performance (4B Model):** Achieves 79.5 gIoU on GRES, 65.5 grounded recall on DGC, and 68.6 on REGC.
- **Scalability:** Model sizes range from 0.8B to 27B, with SAMTok-v2 showing strong scaling benefits over SAMTok.
- **Tokenization Quality:** Achieves 71.8 reconstruction IoU with matched box-and-mask inputs, compared to 71.2 for SAMTok.

## Why it matters
Software engineers and data practitioners working with MLLMs need this because SAMTok-v2 provides a more versatile and data-rich foundation for teaching models to understand and generate object masks from various spatial cues.
