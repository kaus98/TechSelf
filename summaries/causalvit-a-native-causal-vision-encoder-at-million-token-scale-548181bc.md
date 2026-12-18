---
title: "CausalViT: A Native Causal Vision Encoder at Million-Token Scale"
article: "causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.11463"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:54:32+00:00"
---

# Summary: CausalViT: A Native Causal Vision Encoder at Million-Token Scale

## Summary
CausalViT is a native causal vision encoder designed to scale to millions of visual tokens while maintaining constant history memory and fine-grained spatial semantics. Its core is a hybrid spatiotemporal backbone combining Kimi Delta Attention (KDA) for long-range temporal context and Mixture-of-Time Attention (MoTA) for bounded local neighborhood access. After two stages of pretraining on 20B image–text pairs and 1M-hour video–text data, CausalViT, when paired with PatchSelector, achieves significant performance gains, including a 2.23$\times$ LLM prefill speedup at 256K context by removing 60%–75% of visual tokens.

## Key points
- **CausalViT Architecture:** Hybrid spatiotemporal backbone combining KDA (recurrent state for long-range context) and MoTA (bounded local neighborhood attention).
- **Scalability:** Achieves scaling to millions of visual tokens with constant history memory, regardless of video length.
- **KDA Function:** Propagates long-range temporal context through a fixed-size recurrent state with channel-wise decay gates.
- **MoTA Function:** Attends globally within the current frame and only to a bounded local spatial neighborhood across recent past frames.
- **PatchSelector:** A query-independent sparse token selector used to budget the subset of contextualized features before the vision–language projector.
- **Training Pipeline:** Two-stage pretraining: Stage 1 on 20B image–text pairs (SigLIP/SuperClass); Stage 2 on 5B image–text and 1M-hour video–text data.
- **Performance:** Surpasses mainstream encoders in image retrieval and image understanding (+3.40 average).
- **Efficiency:** PatchSelector removes 60%–75% of visual tokens with near-lossless accuracy and provides a 2.23$\times$ LLM prefill speedup at 256K context.

## Why it matters
Software engineers and data practitioners working on long-horizon multimodal agents should care because CausalViT provides a scalable, drop-in causal vision backbone that drastically reduces LLM prefill costs while maintaining high visual fidelity for complex tasks.
