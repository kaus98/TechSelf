---
title: "Maco-RL: Scaling Agent Capabilities with Mixed-Task Reinforcement Learning"
article: "maco-rl-scaling-agent-capabilities-with-mixed-task-reinforcement-learning-4a3306a3.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.34703"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:06:18+00:00"
---

# Summary: Maco-RL: Scaling Agent Capabilities with Mixed-Task Reinforcement Learning

## Summary
Maco-RL is a framework designed to effectively scale Mixed-Task Reinforcement Learning (MixRL) by addressing challenges in stability, compute allocation, and continual domain expansion. It utilizes a quota-based scheduler for asynchronous rollouts and introduces Tri-Buffer Sampling (TBS) to manage compute across different mastery levels. Experiments show that Maco-RL raises Qwen3.5-27B's overall score from 43.6 to 60.1 with continual expansion, achieving performance comparable to Qwen3.8-27B and outperforming single-task RL with less compute.

## Key points
- Maco-RL employs a quota-based scheduler for asynchronous rollouts across multiple task domains to stabilize training and balance gradient contributions.
- Tri-Buffer Sampling (TBS) allocates compute among samples using three buffers: Frontier (exploration), Reinforcement (occasional successes), and History (replaying earlier stages).
- The framework supports progressive scaling by incrementally adding both task instances and new task types (e.g., Code repair, Terminal operations, Office automation, Feature development).
- Maco-RL enables Qwen3.5-27B to reach a frontier comparable to Qwen3.8-27B, with an additional +5.7 push.
- The approach outperforms single-task RL while requiring less compute for policy updates.
- The system integrates asynchronous rollout generation with gradient mixing for efficient and stable joint policy updates.

## Why it matters
Software engineers and data practitioners working with large LLM agents should care because Maco-RL provides a practical, compute-efficient method to significantly boost general agent capabilities through direct MixRL.
