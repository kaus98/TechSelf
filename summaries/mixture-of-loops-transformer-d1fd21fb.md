---
title: "Mixture-of-Loops Transformer"
article: "mixture-of-loops-transformer-d1fd21fb.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.34923"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:08:18+00:00"
---

# Summary: Mixture-of-Loops Transformer

## Summary
The Mixture-of-Loops Transformer (MoLT) introduces a family of architectures that enhance the expressivity-efficiency trade-off in looped Transformers by using Keys and Values (KV) as selective memory across loops. MoLT variants include MoLT-R (loop residual), MoLT-KV (loop KV), and U-MoLT, which separates memory construction from prediction readout. In 400B-token pretraining, U-MoLT outperforms OLMo3, achieving 1.7× validation cross-entropy token efficiency at the 700M scale and improving 3B MoE perplexity by 0.75.

## Key points
- **MoLT Family:** Includes MoLT-R (loop residual), MoLT-KV (loop KV), and U-MoLT.
- **MoLA:** Mixture-of-Loops Attention allows layers to jointly attend to KV from different depths and loops.
- **MoLT-R:** Retains the residual stream across loops, reading local KV for expressivity.
- **MoLT-KV:** Restarts each loop from embeddings and reads preceding-loop memory KV at earlier positions for efficiency, enabling single-traversal MoL decoding.
- **U-MoLT:** Pairs a loop KV Encoder with a cross-only Decoder, separating memory construction from prediction readout.
- **MoL Decoding:** The first single-traversal scheme to run looped Transformers beyond the training horizon, halving shared-stack decoding traversals relative to fixed 2-loop decoding.
- **Performance (400B pretraining):** U-MoLT achieves 1.7× token efficiency at 700M scale and improves 3B MoE 10-domain perplexity by 0.75.
- **Inference:** U-MoLT with MoL-Hybrid-2 matches non-looped OLMo3 latency (996.6 ms vs. 1,000.6 ms) on S-size models.

## Why it matters
Software engineers and data practitioners working on large-scale language models should care because MoLT provides state-of-the-art performance gains while significantly improving computational efficiency, especially during inference.
