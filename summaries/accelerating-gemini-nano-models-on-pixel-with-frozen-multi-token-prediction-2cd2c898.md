---
title: "Accelerating Gemini Nano models on Pixel with frozen Multi-Token Prediction"
article: "accelerating-gemini-nano-models-on-pixel-with-frozen-multi-token-prediction-2cd2c898.md"
source: "Google Research Blog"
url: "https://research.google/blog/accelerating-gemini-nano-models-on-pixel-with-frozen-multi-token-prediction/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T09:56:57+00:00"
---

# Summary: Accelerating Gemini Nano models on Pixel with frozen Multi-Token Prediction

## Summary
A new method, Multi-Token Prediction (MTP), has been introduced to retrofit onto frozen production models, specifically Gemini Nano v3, to accelerate on-device inference without using separate drafters. This architecture integrates a lightweight MTP head onto the main model's final layers, enabling parallel token generation and verification. On Pixel 9 and 10 devices, this results in features like AI Notification Summaries generating text significantly faster with reduced energy consumption.

## Key points
- MTP retrofits Multi-Token Prediction onto frozen production models (e.g., Gemini Nano v3).
- It moves from a standalone drafter model to an integrated MTP head appended to the main model's final layers.
- The architecture utilizes a "zero-copy" design, allowing the MTP head to cross-attend directly to the main model's frozen Key-Value (KV) cache.
- This zero-copy approach eliminates drafter prefill latency and saves up to 130MB in runtime memory footprint per instance compared to standalone drafters.
- MTP consistently produces more accurate token predictions, leading to speedups of 50% or more on Pixel 9 devices.
- The final output remains bit-for-bit identical to the main model, ensuring full backward compatibility.
- MTP leverages richer representations by accessing the main model's final activations, improving performance in tasks like instruction following.
- In production workloads, MTP correctly predicts an average of nearly two additional tokens per inference pass.

## Why it matters
Software engineers and data practitioners working on on-device AI should care because this method provides an out-of-the-box speedup for existing models without requiring task-specific fine-tuning of heavy drafting models.
