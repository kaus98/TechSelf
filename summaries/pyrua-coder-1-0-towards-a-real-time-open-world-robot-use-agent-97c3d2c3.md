---
title: "PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent"
article: "pyrua-coder-1-0-towards-a-real-time-open-world-robot-use-agent-97c3d2c3.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.17172"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:13:08+00:00"
---

# Summary: PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent

## Summary
PyRUA-Coder 1.0 is an open 27B robot-use agent that successfully reconciles real-time execution with open-world generalization by utilizing a novel Residual Contextual Reasoning (RCR) approach. This agent outperforms an equally sized reasoning agent by consuming 18–45× fewer tokens and achieving an inference turn time of approximately 1 second. The model demonstrates strong zero-shot capabilities, achieving 57.1% success on the unseen RoboTwin 2.0 benchmark and running in real-time on an unseen physical dual-arm robot. These results indicate that expressive action representation complemented by residual context is key for effective open-world robot use.

## Key points
- **Model:** PyRUA-Coder 1.0, an open 27B robot-use agent.
- **Core Method:** Residual Contextual Reasoning (RCR), which replaces standalone reasoning with line-level semantic annotations.
- **Training:** Trained exclusively in simulation using Residual Context Distillation (SFT) followed by reinforcement learning (GRPO/Score Centering).
- **Efficiency:** Achieves 18–45× lower token consumption compared to an equally sized reasoning agent across five simulation benchmarks.
- **Speed:** Achieves approximately 1 second per inference turn on a single 48 GB RTX 4090 GPU.
- **Zero-Shot Performance:** Improves zero-shot task success by 6.6 and 12.1 percentage points over code-only generation on two unseen benchmarks.
- **Open-World Success:** Achieves 57.1% success on RoboTwin 2.0 (unseen robot/physics) and runs in real-time on an unseen physical dual-arm Franka.
- **Harness:** Utilizes a unified harness spanning four simulation suites and a physical robot, sharing a 12-function Robot API.

## Why it matters
Software engineers and data practitioners working on embodied AI, robotics, or large language model agents should care because PyRUA-Coder 1.0 provides a highly efficient, state-of-the-art blueprint for creating generalizable, real-time robot control agents.
