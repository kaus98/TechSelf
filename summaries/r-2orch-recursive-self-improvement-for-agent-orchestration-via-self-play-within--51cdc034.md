---
title: "R^2Orch: Recursive Self-Improvement for Agent Orchestration via Self-Play within a Skill-Internalization Loop"
article: "r-2orch-recursive-self-improvement-for-agent-orchestration-via-self-play-within--51cdc034.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2610.22740"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:13:41+00:00"
---

# Summary: R^2Orch: Recursive Self-Improvement for Agent Orchestration via Self-Play within a Skill-Internalization Loop

## Summary
R2Orch introduces a new paradigm of Recursive Self-Play Orchestration by nesting two self-improvement loops: an inner loop where a Director improves via self-play on tasks chosen by a Proposer, and an outer loop that refines how this improvement occurs by withdrawing skills. This is supported by *Recursive Learnability*, which rewards task selection based on outcome variation as skills are removed, and *Skill Withdrawal*, which uses controlled evaluation within self-play to decide skill retirement. The cycle closes as failures inform skills, skills update parameters, and withdrawals drive the Proposer toward new failures, leading the orchestrator toward zero-skill deployment. Experimental results across twelve benchmarks show R2Orch consistently outperforms all baselines and maintains accuracy even when tested with zero skills.

## Key points
- **Recursive Learnability:** A training objective rewarding the Proposer for choosing tasks whose rollouts maintain diverse outcomes as skills are withdrawn.
- **Skill Withdrawal:** The upward channel where a random part of each rollout group hides one skill, allowing Bayesian posterior evaluation to determine skill retirement.
- **Inner Loop (Self-Play):** The Director improves on tasks chosen by the Proposer, using a group-relative estimator of GRPO with centered advantages (leave-one-out gradient).
- **Outer Loop (Skill Scaffold Update):** Updates the skill scaffold based on the same rollout groups, setting the randomized context for the inner loop.
- **Closed Cycle:** Failures $\rightarrow$ Skills $\rightarrow$ Parameters $\rightarrow$ Withdrawals $\rightarrow$ New Failures, driving improvement.
- **Evaluation:** Tested on twelve benchmarks across question answering, math, code, and interactive tasks.
- **Performance:** R2Orch outperforms all baselines on every benchmark and improves six other Worker backbones without retraining.

## Why it matters
Software engineers and data practitioners working with agentic systems should care because R2Orch provides a robust, self-improving framework that moves beyond static curricula and unreliable evaluation signals, leading to superior, autonomous agent orchestration.
