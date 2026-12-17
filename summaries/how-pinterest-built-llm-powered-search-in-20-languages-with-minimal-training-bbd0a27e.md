---
title: "How Pinterest Built LLM-Powered Search in 20 Languages With Minimal Training"
article: "how-pinterest-built-llm-powered-search-in-20-languages-with-minimal-training-bbd0a27e.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/how-pinterest-built-llm-powered-search"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:26:28+00:00"
---

# Summary: How Pinterest Built LLM-Powered Search in 20 Languages With Minimal Training

## Summary
Pinterest built an LLM-powered search system capable of handling queries in 20 languages by using a knowledge distillation approach to reduce computational cost. They first used a large "teacher" model, processed via a cross-encoder architecture, to judge relevance across five distinct levels (L1 to L5) for query-Pin pairs. This teacher model's judgments were then used to train a smaller, faster "student" model that runs in the live production search path, significantly reducing latency while maintaining high accuracy.

## Key points
- **Relevance Definition:** Pinterest defines relevance across five levels (L5: highly relevant to L1: highly irrelevant) based on how well a Pin satisfies the user's search intention.
- **Information Gathering:** The LLM receives rich textual context from multiple sources: Pin titles/descriptions, linked webpage content, synthetic captions from BLIP (for images), user-curated board titles, and high-engagement query tokens.
- **Teacher Architecture:** A cross-encoder processes the query and Pin text jointly, allowing the model to understand the relationship between the request and content, which is superior to separate representation comparison.
- **Training Method:** The teacher model is fine-tuned using human-annotated examples with cross-entropy loss to learn Pinterest's specific relevance guidelines.
- **Distillation:** Knowledge distillation transfers the teacher's judgments to a smaller student model, enabling fast, real-time scoring during live searches.
- **Scale & Cost:** Running the full LLM over all candidate pairs is computationally expensive, necessitating the smaller, faster student model for production use.

## Why it matters
Software engineers and data practitioners should care because this design pattern—using a large, offline teacher model to train a small, fast student model—is a highly effective strategy for deploying complex, high-accuracy AI features in low-latency production systems.
