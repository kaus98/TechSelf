---
title: "Our Early Journey to Transform Instacart’s Discovery Recommendations with LLMs"
article: "our-early-journey-to-transform-instacart-s-discovery-recommendations-with-llms-bc534dd0.md"
source: "Instacart Tech"
url: "https://tech.instacart.com/our-early-journey-to-transform-instacarts-discovery-recommendations-with-llms-cf4591a8602b?source=rss----587883b5d2ee---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:59:48+00:00"
---

# Summary: Our Early Journey to Transform Instacart’s Discovery Recommendations with LLMs

## Summary
Instacart is transforming its discovery recommendations on the "Shopping Hub" by moving beyond static content libraries to leverage Large Language Models (LLMs) for dynamic content generation. The team explored two paradigms—bottoms-up and top-down—and selected the top-down, cascaded approach to balance personalization, cohesion, and adaptability. This methodology decomposes the problem into phases, culminating in a generative pipeline that produces personalized themes, retrieves relevant keywords, filters content, and finally ranks products for serving.

## Key points
- The core goal is to enhance the "Shopping Hub" discovery experience by meeting implicit user needs, moving beyond static content libraries.
- Traditional systems struggle with scaling personalized content and achieving page cohesion due to human-driven, siloed generation.
- The chosen approach is top-down generation, where ordered placements (themes) are generated first, followed by products mapped to those themes.
- The system pipeline includes: Page design & theme generation $\rightarrow$ Retrieval keyword generation $\rightarrow$ Quality and diversity filtering $\rightarrow$ Product and pagewise ranking.
- Phase 1 uses a page design agent with constrained decoding to create high-level, user-specific themes.
- Phase 2 employs teacher-student fine-tuning (using LLM judges) and Retrieval-Augmented Generation (RAG) for high-quality keyword generation.
- Ablation studies evaluated Llama and Qwen base models, LoRA adapter ranks, and fine-tuning sample size.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust, modular pattern for applying LLMs to complex recommendation systems, specifically showcasing how to decompose generation into targeted, high-quality stages.
