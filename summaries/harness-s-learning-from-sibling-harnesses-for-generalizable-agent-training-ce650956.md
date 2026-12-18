---
title: "Harness-S: Learning from Sibling Harnesses for Generalizable Agent Training"
article: "harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.04277"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:02:38+00:00"
---

# Summary: Harness-S: Learning from Sibling Harnesses for Generalizable Agent Training

## Summary
Harness-S introduces a method to selectively rescue failures of a base execution system by leveraging specialized "sibling harnesses" and transferring these capabilities into a single policy that remains effective under the original harness. The process involves Directional Harness Evolution to build a fixed Sibling Harness Pool, followed by Complementary Harness Rescue Training where an Adaptive Harness Router selects Top-k auxiliary harnesses for failed tasks. Across AppWorld, SWE-Gym, and DBBench, the trained policy substantially outperforms policy-only training when returned to the base harness.

## Key points
- **Harness-S** aims to transfer capabilities from sibling harnesses into a single policy effective under the original harness.
- **Directional Harness Evolution** creates a reusable, fixed *Sibling Harness Pool* by developing variants along distinct repair directions from a base harness ($H_0$).
- **Complementary Harness Rescue Training** uses the pool when initial attempts under $H_0$ fail, generating fresh rollouts under selected auxiliary harnesses.
- The **Adaptive Harness Router** selects Top-k variants using *Harness Behavior Profiles* and voting across multiple LLMs.
- **Policy-aware profile re-anchoring** refreshes the routing evidence as the policy learns to account for nonstationarity.
- The method addresses three properties of harness evolution: *Locality* (targeted repairs), *Complementarity* (mutual error recovery), and *Nonstationarity* (changing utility).
- Rank-1 routing provides additional gains at the same executor rollout count.
- The trained policy demonstrates improved performance under $H_0$ compared to policy-only training across benchmark suites.

## Why it matters
Software engineers and data practitioners working with LLM agents should care because Harness-S provides a robust mechanism to enhance agent performance by integrating diverse execution strategies without sacrificing the benefits of the original system setup.
