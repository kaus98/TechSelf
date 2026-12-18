---
title: "Small models, big results: Achieving superior intent extraction through decomposition"
article: "small-models-big-results-achieving-superior-intent-extraction-through-decomposit-17893d1f.md"
source: "Google Research Blog"
url: "https://research.google/blog/small-models-big-results-achieving-superior-intent-extraction-through-decomposition/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:39:42+00:00"
---

# Summary: Small models, big results: Achieving superior intent extraction through decomposition

## Summary
This work introduces a novel, decomposed approach for user intent extraction from UI interaction trajectories using small multimodal LLMs (MLLMs). The method involves two stages: summarizing each screen individually, and then extracting the overall intent from those summaries. The approach outperforms standard methods like Chain of Thought (CoT) and end-to-end fine-tuning, achieving results comparable to much larger models, such as Gemini 1.5 Pro, at a fraction of the cost and speed. This demonstrates the viability of using small models for superior on-device intent understanding.

## Key points
- The approach decomposes intent understanding into two stages: individual screen summarization and sequence-based intent extraction.
- In Stage 1, a small MLLM answers three questions for each screen: relevant screen context, user action, and speculation.
- Stage 2 uses a fine-tuned small model to extract a single, clean intent sentence from the generated summaries.
- Techniques used include fine-tuning on public datasets and label preparation (removing non-present details to avoid hallucination).
- The evaluation uses the Bi-Fact approach to calculate precision, recall, and F1 score based on atomic facts.
- The decomposed method outperforms CoT and E2E fine-tuning on both mobile and web trajectories for Gemini and Qwen2 models.
- Using the decomposed approach with Gemini 1.5 Flash 8B achieves results comparable to Gemini 1.5 Pro.

## Why it matters
Software engineers and data practitioners working on on-device AI agents should care because this method allows for powerful, context-aware intent prediction without the latency or cost overhead of large server-based models.
