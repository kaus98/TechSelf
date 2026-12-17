---
title: "Commitment tuning: Training reasoning models without annotated rationales"
article: "commitment-tuning-training-reasoning-models-without-annotated-rationales-964880bd.md"
source: "Google Research Blog"
url: "https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:50:08+00:00"
---

# Summary: Commitment tuning: Training reasoning models without annotated rationales

## Summary
*J**Q* introduces a family of post-training losses indexed by a commitment parameter $q$ (between 0 and 1) that unifies Supervised Fine-Tuning (SFT) and Reinforcement Learning from Verifiable Rewards (RLVR). By dynamically amplifying training signals on difficult examples, commitment tuning allows models to learn complex reasoning from input-output pairs alone, bypassing the need for annotated rationales. Experiments show that setting $q$ high enough enables fast escape from cold start, while lower $q$ provides noise robustness, demonstrating a critical phase transition in training performance.

## Key points
- **$J^{q}$ Loss Family:** Unifies SFT and RLVR using the Tsallis $q$-logarithm, indexed by commitment $q \in [0, 1]$.
- **$q=0$ (RLVR):** Loss maximizes success probability, equivalent to reinforcement learning on verifiable rewards.
- **$q=1$ (SFT):** Objective is the log-likelihood of the correct answer, marginalizing the reasoning trace.
- **Commitment Mechanism:** $q$ sets a per-example gradient amplification factor, upweighting examples the model currently deems unlikely.
- **SFT before RL:** Standard practice is necessary because high commitment ($q \approx 1$) escapes cold start fast, while low commitment ($q \approx 0$) is noise-robust but escapes slowly.
- **GARL Algorithm:** Trains in one stage from input-output pairs by amplifying the RL gradient by the per-example factor.
- **Phase Transition:** For Qwen 3 0.6B, GARL escapes cold start for $q \ge 0.75$, showing a sharp threshold rather than gradual improvement.
- **Noise Robustness:** Lower commitment resists label noise; for Qwen 3 0.6B on FinQA, $q=0.75$ drops only $\le 3\%$ under 20% noise, compared to $12-29\%$ drop at $q=1$.

## Why it matters
Software engineers and data practitioners working on reasoning models (especially in robotics or science where traces are complex) should care because this method allows training models effectively from simple question-answer pairs without the costly annotation bottleneck.
