---
title: "Learning Heterogeneous Tactile Representation for General Dexterous Manipulation"
article: "learning-heterogeneous-tactile-representation-for-general-dexterous-manipulation-9ed27105.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.12806"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:04:33+00:00"
---

# Summary: Learning Heterogeneous Tactile Representation for General Dexterous Manipulation

## Summary
LingBot-Touch is a tactile foundation model designed to unify representations across heterogeneous tactile sensors, such as piezoresistive, magnetic, and visuotactile sensors, by removing sensor-specific physics. The model yields plug-and-play tactile tokens that enhance dexterity across various policy paradigms, including diffusion policy and VLA models. Extensive testing across simulation and real-world hardware demonstrated that this representation substantially benefits complex manipulation tasks while maintaining high computational efficiency.

## Key points
- **Unified Representation:** Achieves a unified representation across piezoresistive, magnetic, and visuotactile sensors, which is extensible to new sensor types without retraining.
- **Plug-and-Play Tokens:** Tactile tokens seamlessly integrate into policy models (e.g., Diffusion Policy, $\pi_{0.5}$, LingBot-VLA).
- **Corpus Scale:** Utilizes a 5,000-hour corpus, comprising 464K episodes and 1.33 billion frames.
- **Architecture:** Employs a shared Haptic Transformer trained with Tactile-JEPA (a latent-prediction objective).
- **Canonical Space:** Maps every sensor's taxels into a canonical fingertip space.
- **Performance Gains:** On 26 real-world tasks, adding the frozen encoder raised success rates by 14 to 26 percentage points for various policies.
- **Simulation Success:** Achieved 69% success rate across twelve dexterous tasks in simulation using RL on LingBot-Touch features.
- **Transferability:** Successfully transfers to an unseen magnetic sensor model, outperforming FTP-1 on five probing tasks.

## Why it matters
Software engineers and data practitioners working on embodied AI and robotics should care because LingBot-Touch provides a standardized, high-performing, and easily extensible backbone for integrating diverse tactile data into downstream manipulation models.
