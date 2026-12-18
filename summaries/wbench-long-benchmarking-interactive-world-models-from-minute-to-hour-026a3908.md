---
title: "WBench-Long: Benchmarking Interactive World Models from Minute to Hour"
article: "wbench-long-benchmarking-interactive-world-models-from-minute-to-hour-026a3908.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.05396"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:23:25+00:00"
---

# Summary: WBench-Long: Benchmarking Interactive World Models from Minute to Hour

## Summary
WBench-Long is a new benchmark evaluating interactive world models over long interaction horizons, featuring 840 sessions across 120 environments ranging from one minute to one hour. The evaluation protocol utilizes equal-duration inverse-action scripts, local motion estimation, and gated revisit verification to accurately measure performance. Analysis of 17 models revealed three key failure modes missed by shorter benchmarks, including generation limits within minutes and significant drops in revisit success over longer intervals.

## Key points
- WBench-Long comprises 840 first-person navigation sessions across 120 environments.
- Evaluation uses equal-duration inverse-action scripts to standardize movement across models.
- Local motion estimation is employed to mitigate accumulated pose estimation drift over long trajectories.
- Gated revisit verification ensures that only valid departures and endpoints are compared, excluding stationary/collapsed rollouts.
- Three failure modes were identified: models hitting native generation limits (nearly half within 10 minutes), rising rotation error late in hour-long runs, and difficulty recovering previously seen places.
- Even the strongest model achieves only 19.39% revisit success beyond 10 minutes.
- Six out of nine models generating continuously for an hour show a statistically significant rise in rotation error on identical commands.
- Six distinct session archetypes (e.g., Roam, Excursion, Stress) are incorporated to diversify motion patterns.

## Why it matters
Software engineers and data practitioners working on generative AI for navigation should care because WBench-Long reveals that short-session metrics severely underestimate the challenges of sustained control and spatial memory in world models.
