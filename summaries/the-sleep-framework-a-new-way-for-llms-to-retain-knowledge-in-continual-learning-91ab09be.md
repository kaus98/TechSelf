---
title: "The sleep framework: A new way for LLMs to retain knowledge in continual learning"
article: "the-sleep-framework-a-new-way-for-llms-to-retain-knowledge-in-continual-learning-91ab09be.md"
source: "Google Research Blog"
url: "https://research.google/blog/the-sleep-framework-a-new-way-for-llms-to-retain-knowledge-in-continual-learning/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:27:31+00:00"
---

# Summary: The sleep framework: A new way for LLMs to retain knowledge in continual learning

## Summary
The sleep framework introduces a periodic lifecycle to Large Language Models (LLMs), allowing them to continuously learn and enhance reasoning while mitigating catastrophic forgetting and static knowledge cutoffs. This paradigm alternates between an active (wake) phase and an offline memory consolidation (sleep) phase, enabling LLMs to acquire new facts and retain long-context knowledge up to 10M tokens. The outcome demonstrates superior performance across continual translation, long-context scaling, factual knowledge incorporation, and mathematical reasoning compared to standard baselines.

## Key points
- The framework operates in two states: Active (wake) for processing inputs and Sleep for memory consolidation/self-improvement.
- Memory consolidation uses Parameter expansion and a continuum memory hierarchy (MoE/Hope) to store new knowledge without disrupting old parameters.
- Knowledge seeding (upward distillation) transfers fragile short-term memories into long-term parameters using Generalized Knowledge Distillation (GKD) and RL-based Imitation Learning (LTI).
- The "Dreaming" stage involves random expert selection in MoE to force the exploration of latent patterns.
- Synthetic samples are curated via gradient-based data selection to prioritize high-potential learning signals.
- Performance on continual translation (e.g., Manchu, Kalamang) showed near-zero performance drop compared to baselines.
- Long-context understanding reached near-perfect scaling up to 10M tokens on the BABILong benchmark.
- Factual knowledge incorporation achieved 48.9% on single-task SQuAD evaluations.

## Why it matters
Software engineers and data practitioners should care because this framework offers a robust solution for deploying LLMs that can adapt autonomously post-deployment, moving beyond fixed knowledge cutoffs and catastrophic forgetting issues.
