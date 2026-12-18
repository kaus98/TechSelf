---
title: "EvalOpt: Evolving Evaluators for Open-Ended Tasks with Human Feedback"
article: "evalopt-evolving-evaluators-for-open-ended-tasks-with-human-feedback-8ad35293.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.02431"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:00:28+00:00"
---

# Summary: EvalOpt: Evolving Evaluators for Open-Ended Tasks with Human Feedback

## Summary
EvalOpt is a framework designed for self-evolving evaluators in open-ended tasks, combining disagreement-based preference mining with depth-first evaluator evolution while keeping the base model weights fixed. Across 19 domains, it achieved 69.6% held-out decisive-pair accuracy, surpassing the strongest baseline, GEPA, by 5.5 percentage points. The framework maintains an improvement direction even after unsuccessful revisions, guiding further refinement until a diagnostic decision or resource limit is met.

## Key points
- Combines disagreement-based preference mining with depth-first evaluator evolution.
- Operates on an agentic evaluator ($\text{E}_\theta$) with fixed base-model weights ($\text{M}$).
- Revisions the evaluator's configuration ($\theta$), including prompts, tool use, component connections, and scoring rules.
- Achieves 69.6% held-out decisive-pair accuracy across 19 domains.
- Exceeds the initial Seed evaluator by 8.0 percentage points and GEPA by 5.5 points.
- On four analysis domains, it reaches 72.1% accuracy, compared to 68.2% (fixed patience) and 67.4% (history-based search).
- Mined feedback raises accuracy from 70.3% to 72.1% on four domains at 100 revealed input groups.
- Blinded judgments favor EvalOpt-guided outputs at tie-aware rates of 60.8% (critique-guided) and 59.1% (reward-guided).

## Why it matters
Software engineers and data practitioners working on generative models should care because EvalOpt provides a robust, feedback-efficient method to automatically improve evaluation procedures beyond simple metric tuning. This allows for more reliable assessment of complex, open-ended outputs without needing to retrain the entire base model.
