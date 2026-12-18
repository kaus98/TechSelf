---
title: "What a Forecasting Leaderboard Can Establish: Resolution Reporting for Zero-Shot Time-Series Models"
article: "what-a-forecasting-leaderboard-can-establish-resolution-reporting-for-zero-shot--ef4ef6b4.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.31619"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:24:48+00:00"
---

# Summary: What a Forecasting Leaderboard Can Establish: Resolution Reporting for Zero-Shot Time-Series Models

## Summary
Vernier is a tool introduced to quantify the "resolution" of forecasting leaderboards, which measures the smallest difference a board can detect. For GIFT-Eval, the board resolves 6.8 rank places against a median gap of 0.91, and its top ten spans fewer than two resolvable steps. The tool also reveals that rules ranking against the pool can reverse 43 untouched top-ten pairs across four boards, and shortening history can increase error by up to 15%. This allows practitioners to understand the true discriminatory power and stability of leaderboard rankings.

## Key points
- **Vernier Functionality:** Computes the board's resolution (smallest detectable difference), identifies which entries are separated from the leader, and tests if the order depends on other submissions.
- **GIFT-Eval Metrics:** Resolves 6.8 rank places against a median gap of 0.91, with its top ten spanning fewer than two resolvable steps.
- **General Board Performance:** For boards with 15 to 39 data sources, resolution is 3.6 to 19 times the median gap.
- **BOOM Exception:** BOOM, with 2,554 series, is the only board where the top ten is fully resolved, with a resolution of 0.63 times its median gap.
- **Pool Dependence:** On four boards, pool-dependent rules reversed 43 untouched top-ten pairs in one update out of seven.
- **History Impact:** Shortening history to 512 steps raised the error of three of four open models, with one increase of 15%.
- **Resolution Definition:** Resolution is the smallest true difference detected by a 5% test with 80% power, calculated as the median over neighbouring top-ten pairs.

## Why it matters
Software engineers and data practitioners should care because Vernier moves beyond simple ranking scores to quantify the statistical certainty and stability of leaderboard placements. This allows for informed decisions on which models are truly state-of-the-art and how robust those claims are.
