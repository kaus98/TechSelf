---
title: "Grounded Policy Learning for Computer Use Agents"
article: "grounded-policy-learning-for-computer-use-agents-c6971e4d.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.04357"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:02:15+00:00"
---

# Summary: Grounded Policy Learning for Computer Use Agents

## Summary
Grounded Policy Learning (GPL) is a reinforcement learning framework designed to train Computer Use Agents (CUAs) to base their actions on the current screen state rather than just plausible task expectations. GPL achieves this by constructing and training on counterfactual state pairs, which contrast the ground-truth screen state with a realistic variant. Using only 1K AgentNet demonstrations, GPL significantly improved the OSWorld-Verified success rate (e.g., Qwen3.5-9B from 37.6% to 48.0%) and increased the screen sensitivity index (e.g., Qwen3.5-9B from 54.7 to 63.0). This demonstrates that GPL effectively grounds agent actions to the visual evidence presented on the screen.

## Key points
- **GPL Framework:** A reinforcement learning approach that rewards actions matching the current screen, moving grounding from an imitated behavior to an earned reward.
- **Counterfactual State Pairs:** GPL constructs these pairs by contrasting the ground-truth state with a variant where either the screen description or an interface element is altered.
- **Data Efficiency:** The method requires no environment interaction or additional human annotation, utilizing only 1K existing AgentNet trajectories (GPL-Data).
- **CUASense Benchmark:** A new benchmark introduced to measure screen sensitivity, quantified by the Screen Sensitivity Index (SSI), which tracks how much actions change when only the current screenshot is edited.
- **Performance Gains (Qwen3.5-9B):** OSWorld-Verified success improved from 37.6% to 48.0%; SSI increased from 54.7 to 63.0.
- **Performance Gains (UI-Venus-2-9B):** OSWorld-Verified success improved from 63.6% to 68.3%; SSI increased from 72.1 to 75.5.
- **Mechanism:** The policy is trained to prefer the ground-truth state over the counterfactual variants, penalizing steps that remain unchanged while the screen changes.

## Why it matters
Software engineers and data practitioners working with multi-modal agents should care because GPL offers a highly efficient, offline method to drastically improve agent reliability by ensuring actions are visually grounded. This allows for the creation of more robust CUAs that act based on what they *see*, not just what they *expect*.
