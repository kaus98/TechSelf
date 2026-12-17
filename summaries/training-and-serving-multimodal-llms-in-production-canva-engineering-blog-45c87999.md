---
title: "Training and Serving Multimodal LLMs in Production - Canva Engineering Blog"
article: "training-and-serving-multimodal-llms-in-production-canva-engineering-blog-45c87999.md"
source: "Canva Developers Blog (Engineering)"
url: "https://www.canva.dev/blog/engineering/local-jev-multimodal-llms-in-production/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:29:38+00:00"
---

# Summary: Training and Serving Multimodal LLMs in Production - Canva Engineering Blog

## Summary
Canva trained and deployed a specialized 4B vision-language model to perform over 30 content and quality checks on 100k+ images daily. By implementing techniques like LoRA, loss masking, and training directly on boolean decisions, they achieved significant performance gains. The outcome was an 85% reduction in LLM costs and a 15x reduction in p50 production latency, making high-volume, accurate image review feasible.

## Key points
- The model performs 30+ content and quality checks on 100k+ images daily.
- Training involved consistent chat template formatting using the ChatML format.
- LoRA (Low-Rank Adaptation) was used to reduce memory cost by training only two small matrices ($A$ and $B$) instead of the full weight matrix.
- QLoRA was employed to store base weights in 4-bit form, increasing batch size from 4 to 24.
- Loss masking focused the next-token cross-entropy loss only on the assistant's JSON response tokens.
- A second training stage focused loss exclusively on the boolean positions by calculating the difference between true and false token logits.
- Serving utilized `vLLM` with `guided_decoding` to enforce a fixed JSON schema while returning probabilities for each check.

## Why it matters
Software engineers and data practitioners working with high-volume LLM inference should care because this demonstrates a practical path to drastically reducing operational costs and improving latency for specialized, repetitive tasks.
