---
title: "Part 1: Simulation-first AI experimentation for ads at Grab"
article: "part-1-simulation-first-ai-experimentation-for-ads-at-grab-2954b5c8.md"
source: "Grab Engineering"
url: "https://engineering.grab.com/part-1-ads-simulation-blogpost"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:00:56+00:00"
---

# Summary: Part 1: Simulation-first AI experimentation for ads at Grab

## Summary
Grab uses an offline ads simulator to accelerate and de-risk AI experimentation for its ad delivery system, allowing hypotheses to be tested against historical data before live traffic exposure. The simulator replays historical ad opportunities, applying candidate bidding, ranking, and pacing strategies to measure business and user guardrails. This "simulation-first" approach filters promising candidates, reducing the search space for focused live A/B tests, which increases the velocity of improvement in the ads ecosystem.

## Key points
- The ads system is a complex decisioning problem involving inferring intent, predicting engagement, and balancing advertiser/platform revenue.
- The simulator replays historical opportunities, applying candidate logic and probabilistically generating user responses.
- The workflow allows filtering candidates that perform well only in narrow slices, shortlisting stable ideas for live testing.
- Fidelity is maintained via mechanism-level checks (validating deterministic components) and outcome-level checks (comparing aggregated metrics).
- **Use Case 1 (Mix-Ranking):** The simulator evaluates the parameter $\alpha$ to balance ad vs. organic candidates, narrowing the search space for live testing.
- **Use Case 2 (Budget Pacing):** It compares the baseline Proportional-Integral-Derivative (PID) controller against Primal-Dual Adaptive Pacing (PDAP) under historical conditions.
- The simulator is modular, allowing independent configuration of sampling, bidding, ranking, pricing, and metrics.

## Why it matters
Software engineers and data practitioners working on large-scale ad tech systems should care because this framework allows them to test a vast number of hypotheses safely and efficiently before committing valuable live traffic to potentially suboptimal changes.
