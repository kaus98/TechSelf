---
title: "Reframe: Observation-Aligned Multi-Teacher On-Policy Distillation for Agentic Visual Reasoning"
article: "reframe-observation-aligned-multi-teacher-on-policy-distillation-for-agentic-vis-4188f874.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.12886"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:14:05+00:00"
---

# Summary: Reframe: Observation-Aligned Multi-Teacher On-Policy Distillation for Agentic Visual Reasoning

## Summary
Reframe is a post-training framework designed for agentic visual reasoning that aligns the observation state, not just the output distribution, during multi-teacher on-policy distillation (MOPD). It employs two complementary stages: Ground-Drop-GRPO (GD-GRPO) enforces observation necessity by encouraging reliance on tool-returned observations, and Observation-Gated-MOPD (OG-MOPD) ensures observation validity by repairing deficient tool actions mid-rollout. Experiments across 14 image and video benchmarks show Reframe outperforms Mix-RL and vanilla MOPD, demonstrating stronger causal reliance on tool-returned results.

## Key points
- **Reframe** is a post-training framework for agentic visual reasoning that aligns the observation state during MOPD.
- **GD-GRPO** enforces observation *necessity* by augmenting observation-based rewards and stochastically dropping the original visual input.
- **OG-MOPD** ensures observation *validity* by repairing deviated tool actions mid-rollout and resuming distillation from the repaired observation.
- The two stages complement each other: GD-GRPO makes the observation necessary, and OG-MOPD keeps it valid.
- Reframe is applied to a unified model, consolidating image and video reasoning, unlike previous methods that often focus on single modalities.
- The framework utilizes a **Reframe-100K** dataset, comprising 63K image QA pairs and 37K video QA pairs.
- Benchmarks include 14 image and video tasks, where Reframe surpasses Mix-RL and vanilla MOPD.
- Ablation results confirm GD-GRPO increases observation dependence and tool gain compared to outcome-based GRPO.

## Why it matters
Software engineers and data practitioners working on multimodal agents should care because Reframe provides a robust, unified methodology to ensure that models actually *use* the evidence provided by tools, moving beyond simple outcome-based supervision.
