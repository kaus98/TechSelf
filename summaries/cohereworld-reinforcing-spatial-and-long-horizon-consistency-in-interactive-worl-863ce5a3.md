---
title: "CohereWorld: Reinforcing Spatial and Long-Horizon Consistency in Interactive World Models"
article: "cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.02452"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:55:55+00:00"
---

# Summary: CohereWorld: Reinforcing Spatial and Long-Horizon Consistency in Interactive World Models

## Summary
CohereWorld is a reinforcement learning post-training framework designed to enhance spatial and long-horizon consistency in interactive video world models, which often suffer from scene identity and geometry drift during exploration. It introduces two key complementary rewards: the Cross-Action Branch Consistency Reward and the Long-Horizon Loop Consistency Reward, forming a three-level reward structure. The framework progresses through stagewise training (warm-up $\rightarrow$ cross-action $\rightarrow$ loop) and achieves leading consistency results on the newly introduced CohereBench, alongside improved subject and background consistency on VBench.

## Key points
- **Framework:** CohereWorld is an RL post-training framework applied after initial model training.
- **Consistency Rewards:** Utilizes two complementary rewards:
    - **Cross-Action Branch Consistency:** Aligns jointly visible scene content across noise-matched action branches from a shared history.
    - **Long-Horizon Loop Consistency:** Evaluates scene recovery at pose-matched revisits along closed camera trajectories.
- **Reward Levels:** Forms a three-level framework: Action Following/Visual Quality, Cross-Action Consistency, and Loop Consistency.
- **Training Progression:** Stagewise training moves from action-and-quality warm-up to cross-action training, and finally to loop training.
- **Evaluation Tool:** Introduces CohereBench to systematically evaluate cross-action and multi-horizon loop consistency.
- **Evaluation Metrics:** Includes Cross-Action (Branch Consistency, Geometric Consistency), Single-Loop (Endpoint, Path, Tracking), and Repeated-Loop (Cross-Cycle, Phase Consistency) evaluations.
- **Results:** Achieves leading cross-action and multi-horizon loop consistency on CohereBench and improved subject/background consistency on VBench.

## Why it matters
Software engineers and data practitioners working with interactive video generation models should care because CohereWorld provides a robust, post-training method to ensure generated scenes remain geometrically and semantically consistent across extended exploration, without requiring architectural overhauls.
