---
title: "Unlimited OCR Works"
article: "unlimited-ocr-works-0d19e2a1.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2606.23050"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:10:46+00:00"
---

# Summary: Unlimited OCR Works

## Summary
Unlimited OCR addresses the efficiency bottleneck in end-to-end OCR models, where memory and computation grow with sequence length due to the KV cache. The core innovation is Reference Sliding Window Attention (R-SWA), which maintains a constant KV cache throughout decoding by attending to all reference tokens and the preceding $n$ output tokens. By integrating R-SWA with the high-compression DeepEncoder, Unlimited OCR can transcribe dozens of pages in a single forward pass, achieving 93% accuracy on OmniDocBench v1.5, which is a 6% improvement over the DeepSeek OCR baseline.

## Key points
- **Model:** Unlimited OCR, built upon DeepSeek OCR.
- **Core Mechanism:** Reference Sliding Window Attention (R-SWA), replacing all decoder attention layers.
- **R-SWA Function:** Attends to all reference tokens (visual/prompt) while limiting output attention to the preceding $n$ tokens (default $n=128$).
- **Efficiency Gain:** R-SWA maintains a constant KV cache throughout the entire decoding process.
- **Performance:** Unlimited OCR achieves 93% accuracy on the OmniDocBench v1.5 benchmark.
- **Improvement:** Outperforms the DeepSeek OCR baseline by 6% on the benchmark.
- **Capability:** Enables transcription of dozens of pages in a single forward pass.
- **Generality:** R-SWA is a general-purpose parsing attention mechanism applicable to ASR and translation.

## Why it matters
Software engineers and data practitioners working on large-scale multimodal models should care because Unlimited OCR provides a highly efficient architectural solution for long-horizon tasks, directly addressing memory and speed limitations in production deployments.
