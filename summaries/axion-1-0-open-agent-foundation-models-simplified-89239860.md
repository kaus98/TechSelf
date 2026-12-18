---
title: "Axion 1.0: Open Agent Foundation Models, Simplified"
article: "axion-1-0-open-agent-foundation-models-simplified-89239860.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.03233"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:52:46+00:00"
---

# Summary: Axion 1.0: Open Agent Foundation Models, Simplified

## Summary
Axion 1.0 is introduced as a fully open agent foundation model featuring a simple three-stage training recipe: two lightweight supervised fine-tuning (SFT) stages followed by reinforcement learning (RL). The model achieves strong and broad agentic capabilities by emphasizing high-quality, challenging data construction rather than complex training stacks, notably avoiding dedicated mid-training DPO or OPD. Across various benchmarks, Axion 1.0 demonstrates competitive or superior performance against leading open and frontier commercial models, proving that strong agents can be both simple and open.

## Key points
- **Training Recipe:** Simple three-stage pipeline: two lightweight SFT stages $\rightarrow$ Reinforcement Learning (RL).
- **Simplicity:** No dedicated mid-training, Direct Preference Optimization (DPO), or On-Policy Distillation (OPD) stages are used.
- **Self-Contained Reasoning:** Achieved via model-aware data construction, synthesizing and adversarially strengthening problems based on the base model's solutions.
- **Tool-Dependent Reasoning:** Extended through a scalable pipeline constructing diverse, automatically verifiable tasks grounded in real-world data.
- **Performance:** Achieves competitive or superior performance against leading open and frontier commercial models across diverse agentic benchmarks.
- **Openness:** Releases the complete development recipe, including data construction, generation, filtering, verification, prompts, and training code.
- **Data Construction:** Separates problem construction from trajectory collection, retaining only correctly solved trajectories for training.

## Why it matters
Software engineers and data practitioners should care because Axion 1.0 provides a practical, reproducible blueprint for building state-of-the-art agent foundation models without the overhead of complex training pipelines.
