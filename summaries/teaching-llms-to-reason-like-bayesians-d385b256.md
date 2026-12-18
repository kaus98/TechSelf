---
title: "Teaching LLMs to reason like Bayesians"
article: "teaching-llms-to-reason-like-bayesians-d385b256.md"
source: "Google Research Blog"
url: "https://research.google/blog/teaching-llms-to-reason-like-bayesians/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:41:01+00:00"
---

# Summary: Teaching LLMs to reason like Bayesians

## Summary
Researchers taught Large Language Models (LLMs) to reason in a Bayesian manner by training them to mimic the predictions of an optimal Bayesian model. In a flight recommendation task, LLMs initially performed poorly, often plateauing after one interaction, but fine-tuning significantly improved their performance. Bayesian teaching was consistently more effective than Oracle teaching, enabling models to achieve high agreement with the optimal assistant and generalize these probabilistic skills to new domains.

## Key points
- The core method involves training LLMs via supervised fine-tuning to mimic the optimal Bayesian model's predictions.
- The evaluation used a simplified flight recommendation task across five interaction rounds with simulated users.
- The optimal Bayesian Assistant maintains and updates a probability distribution of user preferences using Bayes' rule.
- Initial LLM performance was significantly worse than the Bayesian Assistant, often plateauing after one interaction.
- Bayesian teaching (mimicking the Bayesian Assistant) was consistently more effective than Oracle teaching (mimicking perfect choices).
- Fine-tuned LLMs achieved high agreement with the Bayesian Assistant (up to 80% agreement).
- The learned probabilistic logic successfully generalized to unseen domains like hotel recommendations and web shopping.

## Why it matters
Software engineers and data practitioners should care because this method demonstrates that LLMs can internalize core probabilistic reasoning principles, transforming them from simple pattern-matchers into adaptive agents capable of cross-domain inference.
