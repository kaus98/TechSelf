---
title: "From Visual Questions to Execution: Learning Embodied Agents via Evidence-Grounded Agentic Post-Training"
article: "from-visual-questions-to-execution-learning-embodied-agents-via-evidence-grounde-5472bc15.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.05163"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:01:28+00:00"
---

# Summary: From Visual Questions to Execution: Learning Embodied Agents via Evidence-Grounded Agentic Post-Training

## Summary
EVIPILOT is an agentic Vision-Language Model (VLM) designed to ground its decisions in visual evidence by utilizing a unified, code-based harness. This harness allows the model to compose visual tools, compute over their outputs within a persistent Python workspace, and revise its reasoning based on execution feedback. Training involves supervised fine-tuning (SFT) on static visual questions, followed by outcome-driven agentic Reinforcement Learning (RL). The model successfully transfers its evidence-use capabilities to closed-loop embodied execution on benchmarks like VIGIL and EmbodiedBench without environment-specific post-training, significantly improving performance.

## Key points
- **EVIPILOT:** An agentic VLM trained to acquire and use visual evidence via a code-based harness.
- **Unified Code-Based Harness:** Provides a persistent Python workspace for composing perception tools and computation, enabling evidence inspection and revision.
- **Training Regimen:** Combines cold-start SFT (using verifiable teacher trajectories) with outcome-driven agentic RL.
- **Evidence Use:** The model learns *when* and *how* to invoke tools and combine their outputs, moving beyond mere tool access.
- **Evaluation:** Tested across 12 visual benchmarks and closed-loop embodied tasks (VIGIL, EmbodiedBench).
- **Performance Gains:** EVIPILOT improves results over the base VLM across benchmarks (e.g., 94.2% on one benchmark) and shows strong transfer capabilities.
- **Transfer Mechanism:** Demonstrates ability transfer to closed-loop execution without requiring simulator rollouts during post-training.
- **Trajectory Analysis:** Reveals task-dependent tool selection, feedback-guided recovery, and evidence acquisition from updated observations.

## Why it matters
Software engineers and data practitioners working on embodied AI and robotics should care because EVIPILOT provides a practical, unified framework for bridging the gap between static visual reasoning and dynamic, closed-loop action, simplifying the path to robust agent deployment.
