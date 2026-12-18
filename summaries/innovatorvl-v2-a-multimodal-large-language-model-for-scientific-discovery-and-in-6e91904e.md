---
title: "InnovatorVL-v2: A Multimodal Large Language Model for Scientific Discovery and Industry"
article: "innovatorvl-v2-a-multimodal-large-language-model-for-scientific-discovery-and-in-6e91904e.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.21257"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:03:33+00:00"
---

# Summary: InnovatorVL-v2: A Multimodal Large Language Model for Scientific Discovery and Industry

## Summary
InnovatorVL-v2 is a dense 9B-parameter multimodal model built upon Qwen3.5-9B-Base, designed to enhance both general and scientific understanding through a systematic training pipeline. This pipeline incorporates recursive self-improvement for data curation, failure-guided synthesis for instruction generation, rank-based mixture optimization for data selection, and Visual Evidence-Calibrated Reinforcement Learning (VEC-RL). Across 22 benchmarks, InnovatorVL-v2 achieved average scores of 80.18 (general), 59.71 (scientific), and 61.56 (spatial), leading all compared baselines in every category.

## Key points
- Initialized from Qwen3.5-9B-Base.
- Training pipeline includes recursive self-improvement (RSI) for data governance.
- Supervised Fine-Tuning (SFT) uses failure-guided synthesis to create evidence-grounded instructions.
- Rank-based mixture optimisation adapts MergeMix to select data proportions using within-benchmark ranks.
- Visual Evidence-Calibrated Reinforcement Learning (VEC-RL) applies Outcome-Conditioned Visual Credit (OVC) for token-level advantage redistribution.
- Achieved average scores of 80.18 (general), 59.71 (scientific), and 61.56 (spatial) across 22 benchmarks.
- Outperforms Qwen3.5-9B on 21 of the 22 benchmarks, with a 17.70 point improvement in scientific understanding.

## Why it matters
Software engineers and data practitioners working with multimodal LLMs should care because InnovatorVL-v2 demonstrates state-of-the-art performance across diverse tasks, particularly in scientific reasoning. Its sophisticated training components offer blueprints for building highly capable, domain-aware models.
