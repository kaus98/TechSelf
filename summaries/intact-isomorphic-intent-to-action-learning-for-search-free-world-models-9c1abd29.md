---
title: "INTACT: Isomorphic Intent-to-Action Learning for Search-Free World Models"
article: "intact-isomorphic-intent-to-action-learning-for-search-free-world-models-9c1abd29.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2607.26056"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:04:14+00:00"
---

# Summary: INTACT: Isomorphic Intent-to-Action Learning for Search-Free World Models

## Summary
INTACT introduces a method to learn an executable latent intent space directly from reward-free, action-labeled trajectories, bypassing expensive online search during deployment. It trains a single shared intent-to-action operator using two complementary intents: a physically grounded local transition ($\mathbf{z}_{t+1} - \mathbf{z}_t$) and a future goal ($\mathbf{z}_g - \mathbf{z}_t$). Across four visual-control tasks, INTACT achieves 95.61% macro success with search-free control after just one epoch, reducing planner-side latency by about 300$\times$ compared to CEM-based control.

## Key points
- **INTACT Core:** Learns an executable latent intent space from action-labeled trajectories using a shared intent-to-action operator.
- **Dual Intents:** Utilizes a local transition intent ($\mathbf{z}_{t+1} - \mathbf{z}_t$) and a detached goal intent ($\mathbf{z}_g - \mathbf{z}_t$) for supervision.
- **Direct Mode:** Maps a visual goal directly to an action plan without search.
- **Search-Free Performance:** Achieves 95.61% macro success with search-free control after one epoch.
- **Latency Reduction:** Reduces planner-side latency by $\sim$300$\times$ relative to CEM-based control.
- **Local Verification:** Optional local verification raises success to 96.58% using only 384 candidates (vs. 9,000 in baseline).
- **Training Efficiency:** Reaches 96.58% macro success on the four-task LeWM suite with only 1/10 of LeWM's training epochs.
- **Generalization:** Achieves 60% success on unseen real-robot scenes without real-world fine-tuning.

## Why it matters
Software engineers and data practitioners working on model-based reinforcement learning or planning should care because INTACT drastically improves deployment efficiency by replacing costly online search with direct, learned action generation. This allows for faster, more robust control policies, especially in complex, high-dimensional environments.
