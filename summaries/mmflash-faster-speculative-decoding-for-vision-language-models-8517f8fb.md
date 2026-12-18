---
title: "MMFlash: Faster Speculative Decoding for Vision-Language Models"
article: "mmflash-faster-speculative-decoding-for-vision-language-models-8517f8fb.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.18482"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:08:29+00:00"
---

# Summary: MMFlash: Faster Speculative Decoding for Vision-Language Models

## Summary
MMFlash is a framework designed to accelerate speculative decoding specifically for Vision-Language Models (VLMs) by adaptively upweighting visually dependent tokens during training. The authors found that acceptance rates drop significantly from 46% to 22% in the highest visual-dependence quartile, prompting the proposal of MMFlash's core mechanism. This framework achieves lossless decoding speedups of up to 3.58× across various multimodal benchmarks, significantly outperforming EAGLE-3 and DFlash.

## Key points
- MMFlash adapts speculative decoding for VLMs, extending diffusion drafting methods like DFlash.
- Visual dependence is measured using the KL divergence between the target VLM's next-token distributions with and without visual input ($d_t$).
- The core mechanism is a visually aware loss reweighting scheme that emphasizes visually dependent tokens in the DFlash cross-entropy objective.
- For long video inputs, MMFlash employs sparse attention to reduce redundant computation, maintaining a few attention sinks, strided visual tokens, and a local window.
- On image benchmarks, MMFlash achieves average speedups of 3.00-3.05× under greedy decoding, surpassing DFlash by 10.3-10.9%.
- On long video benchmarks, MMFlash yields average speedups of 2.33-2.71×, outperforming DFlash by 11.2-23.2%.
- The visual dependence score ($d_t$) is calculated by running the target VLM twice on the same prefix: once with image $I$ and once without.

## Why it matters
Software engineers and data practitioners working with large multimodal models (VLMs) should care because MMFlash provides a high-performance, specialized method to drastically improve inference speed while maintaining lossless decoding quality.
