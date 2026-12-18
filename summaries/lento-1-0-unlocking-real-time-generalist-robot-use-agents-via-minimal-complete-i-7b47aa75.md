---
title: "Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces"
article: "lento-1-0-unlocking-real-time-generalist-robot-use-agents-via-minimal-complete-i-7b47aa75.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.18627"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:04:59+00:00"
---

# Summary: Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces

## Summary
Robot-use agents (RUAs) built on large vision-language models (VLMs) are generally capable but suffer from high latency due to verbose coding and API overhead. By analyzing the Agent-Robot Interface (ARI), the study identified an inverted-U trade-off favoring a Minimal-Complete ARI (Min ARI), which centers control on core capabilities like semantic-spatial grounding, 3D relative motion, and closed-loop self-correction. Lento 1.0, built on Qwen3.8-27B at this Min ARI, achieves a remarkable 0.89 s network-excluded real-world end-to-end latency when paired with RUAInfer. This outcome demonstrates that focusing on core, generalized primitives enables real-time, zero-shot transfer across diverse physical and simulated environments, significantly outperforming proprietary models like GPT-6 Astra.

## Key points
- The Agent-Robot Interface (ARI) analysis revealed an inverted-U bias-variance trade-off, favoring a Minimal-Complete ARI (Min ARI) near expressivity saturation.
- The Min ARI ($\text{I}_{\star}$) reduces manipulation to three core capabilities: semantic-spatial grounding, 3D relative motion, and closed-loop self-correction.
- Lento 1.0 is an open-weight RUA based on Qwen3.8-27B, trained purely in simulation via SFT on $\approx 6.6\text{k}$ closed-loop trajectories.
- Lento operates with compact, structured inputs/outputs, emitting short, canonical Python cells without explicit Chain-of-Thought (CoT).
- RUAInfer is the serving system that enables real-time performance by combining multi-model cloud acceleration and collaborative cloud-edge acceleration.
- Lento achieves a 0.89 s network-excluded real-world end-to-end latency, which is over $10\times$ faster than GPT-6 Astra.
- Across eight simulation benchmarks (including six zero-shot unseen splits), Lento outperforms open-weight RUAs and surpasses GPT-6 Astra on average.

## Why it matters
Software engineers and data practitioners working on embodied AI should care because Lento 1.0 provides a blueprint for achieving real-time performance in generalist agents by strategically constraining the interface. This approach allows for superior generalization and speed compared to unconstrained, large-model deployments.
