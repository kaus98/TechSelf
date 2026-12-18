---
title: "Gamer: A Generalist Vision-Language-Action Foundation Model for Long-Horizon Real-Time Game Agent"
article: "gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.18397"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:02:02+00:00"
---

# Summary: Gamer: A Generalist Vision-Language-Action Foundation Model for Long-Horizon Real-Time Game Agent

## Summary
Gamer is a generalist Vision-Language-Action (VLA) agent framework designed for long-horizon tasks in complex interactive environments, combining perception, memory, and multi-step reasoning. The framework was pre-trained on tens of thousands of hours of device-level keyboard and mouse interaction across simulated and embodied environments, and further tuned using sparse-thinking instruction tuning. By employing a cloud-edge inference engine, Gamer achieves low online inference latency while supporting unbounded-context execution. The outcome shows Gamer demonstrates solid generalization and operational efficiency comparable to skilled players across challenging 3D open-world games and competitive results on 2D benchmarks.

## Key points
- **Architecture:** End-to-end framework combining perception, memory management, and multi-step reasoning.
- **Interface:** Unified device-level interface supporting native keyboard and mouse actions for non-invasive interaction across diverse games.
- **Training Data:** Constructed from tens of thousands of hours of device-level keyboard and mouse interaction trajectories.
- **Tuning Method:** Utilizes sparse-thinking instruction tuning to reduce redundant computation while preserving complex decision reasoning.
- **Policy Optimization:** Employs Temporal-Aware Group Relative Policy Optimization (TA-GRPO) to handle accumulated rollout errors and sparse rewards.
- **Inference Engine:** Features a cloud-edge inference engine (Streaming-vLLM) supporting concurrent execution and low online latency.
- **Performance:** Achieves solid generalization and operational efficiency comparable to skilled players in challenging 3D open-world games.
- **Scope:** Supports interaction across both conventional 2D graphical interfaces and complex 3D simulated worlds.

## Why it matters
Software engineers and data practitioners should care because Gamer provides a robust, generalist VLA model that solves the critical real-time inference bottleneck often faced when scaling AI agents across diverse digital and physical environments.
