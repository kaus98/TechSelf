---
title: "How we think about text classification in the LLM era"
article: "how-we-think-about-text-classification-in-the-llm-era-20d79bcd.md"
source: "Medium Engineering"
url: "https://medium.engineering/how-we-think-about-text-classification-in-the-llm-era-89a185f79b68?source=rss----2817475205d3---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:33:40+00:00"
---

# Summary: How we think about text classification in the LLM era

## Summary
Medium revamped its aging NSFW text classification model by adopting an LLM-based approach, eliminating the need for constant manual retraining pipelines. The process involved creating an evaluation dataset, crafting a detailed prompt incorporating curator guidelines, and comparing LLM predictions against the legacy model. The outcome showed that several LLM models, including Mixtral 8x7b, matched or outperformed the legacy model in performance metrics while offering predictable cost structures.

## Key points
- The LLM approach allows for text classification via prompting without requiring traditional model retraining.
- The evaluation dataset was created by sampling stories and having a curation team label them, achieving a 50/50 NSFW/SFW split.
- The LLM prompt includes "NSFW guidelines" derived from curator feedback, asking for a score (0-100) and a short explanation.
- Testing revealed that some LLMs matched or outperformed the legacy model on both false positives and false negatives.
- Mixtral 8x7b was selected as the optimal model balancing performance and cost.
- Implementation was streamlined by running LLM inference directly within Snowflake using the `COMPLETE` function.
- The entire process allowed for quick deployment, enabling the team to apply the formula to other classification models.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a viable, rapid path to modernizing ML stacks by replacing complex, iterative training pipelines with simple, prompt-driven LLM inference.
