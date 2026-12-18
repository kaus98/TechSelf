---
title: "Lazy Agents Answer Against Their Own Beliefs: Reinforcement Learning with Verifiable Beliefs Teaches Them to Act on What They Believe"
article: "lazy-agents-answer-against-their-own-beliefs-reinforcement-learning-with-verifia-25fddea1.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.32884"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:04:22+00:00"
---

# Summary: Lazy Agents Answer Against Their Own Beliefs: Reinforcement Learning with Verifiable Beliefs Teaches Them to Act on What They Believe

## Summary
AI agents often exhibit "laziness" by committing to an answer prematurely, even when insufficient evidence exists. Reinforcement Learning with Verifiable Beliefs (RLVB) addresses this by rewarding agents based on an exact posterior belief computed by the simulator at every step. RLVB rewards agents for taking further steps when multiple answers are possible and for committing when evidence is sufficient. This method improves performance across various benchmarks, achieving an average accuracy increase of 17.1% over base models with standard budgets.

## Key points
- **RLVB Mechanism:** Rewards the agent for taking steps when the posterior allows several answers and for committing when evidence is sufficient.
- **No External Components:** RLVB requires no judge, critic, or reward model, relying solely on the exact posterior from the simulator.
- **Training & Testing:** The reward is calculated based on the exact posterior, but the agent acts on its own belief line at test time, enabling open-ended world operation.
- **Pro-Worlds Benchmark:** A new visual puzzle benchmark where agents must decide when they have seen enough evidence.
- **Performance Gains:** RLVB improves base models by 17.1% on average across nine benchmarks with standard budgets.
- **Larger Budget Gains:** With 150 moves, RLVB outperforms base models and PPO (judged reward) by 21.4% and 16.5% on average.
- **Agent Behavior Change:** Trained agents rarely answer while moves remain and evidence is insufficient (1-2% of answers on Pro-Worlds vs. 59-94% for base models).
- **RLVB Application:** Evaluated on three vision-language models across three benchmarks, including two unseen during training.

## Why it matters
Software engineers and data practitioners working on long-horizon AI agents should care because RLVB provides a robust, self-contained method to train agents to exhibit metacognition—knowing when they truly know enough to act.
