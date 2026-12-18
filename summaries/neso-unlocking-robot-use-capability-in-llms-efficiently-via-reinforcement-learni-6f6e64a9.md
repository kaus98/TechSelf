---
title: "Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning"
article: "neso-unlocking-robot-use-capability-in-llms-efficiently-via-reinforcement-learni-6f6e64a9.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.02557"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:09:49+00:00"
---

# Summary: Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning

## Summary
Neso is a family of open-weight robot-use agents (RUA), including 4B and 27B variants, designed for direct closed-loop robot manipulation. The Neso-27B model achieves a success rate of 70.6% on LIBERO-Spatial after training with Neso-RL, and the smaller Neso-4B reaches 71.6%. This efficient training approach allows the model to generalize robustly to various perturbations and even transfer to unseen real-world tasks.

## Key points
- Neso issues end-effector commands directly from task instructions, visual observations, and robot state.
- Neso-27B is trained via simulated interaction on LIBERO-Spatial tasks without expert demonstrations or external action policies.
- Neso-RL employs a tree-structured curriculum to accelerate exploration and progress-guided policy optimization to address reward sparsity.
- A staged context annealing strategy is used to mitigate the cost of long-horizon rollouts.
- Neso-27B achieves 70.6% success on LIBERO-Spatial (up from 0.2%) and 60.0% zero-shot success on RoboDojo General Pick-up.
- The Neso-4B model is distilled from Neso-27B's successful RL rollouts and reaches 71.6% on LIBERO-Spatial.
- The training requires approximately 1,000 H100-equivalent GPU-hours for Neso-27B.

## Why it matters
Software engineers and data practitioners working with embodied AI, robotics, or LLMs should care because Neso provides an efficient, open-weight framework for training highly capable robot policies that generalize well across different environments and can be deployed locally.
