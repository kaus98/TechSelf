---
title: "AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?"
article: "aaaworld-how-far-are-we-from-generating-aaa-games-with-a-single-prompt-63f03328.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.38800"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:50:19+00:00"
---

# Summary: AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?

## Summary
AAAWorld is a human-grounded benchmark featuring 1,001 Steam-referenced games across 15 primary and 42 secondary genres, designed to evaluate game generation beyond simple runnability. It uses a *play-before-judge* protocol to measure Reference Attainment (RA), the percentage of quality achieved relative to a reference game. In the main study, GPT-6 Astra achieved the highest RA across all three OpenCode tiers, and multi-round human feedback proved superior to Reward-driven Self-Improvement (Obj-RSI) across both playability bottlenecks and overall experience.

## Key points
- AAAWorld comprises 1,001 games across 15 primary and 42 secondary genres.
- Evaluation uses a *play-before-judge* protocol, recording gameplay recordings and inputs alongside human ratings.
- Reference Attainment (RA) is the key metric, measuring percentage of quality relative to the reference game.
- Efficient Elimination Evaluation (EEE) is proposed for narrowing comparisons in Easy, Medium, and Hard tasks.
- GPT-6 Astra achieved the highest RA in all three OpenCode tiers and outperformed Opus 5.5 on Easy and Medium.
- Multi-round analysis showed human-in-the-loop player feedback outperformed Obj-RSI at Round 4 by up to 8.92 RA points.
- The trained Game Reviewer Agent (GRA-35B) achieved 83.26% accuracy when scoring shared human replays.
- Programmatic Auto scores correlate weakly with human consensus across the 979 versions ($\rho=0.174$).

## Why it matters
Software engineers and data practitioners working on generative AI for games should care because AAAWorld provides a robust, human-validated standard for measuring true experiential quality, not just functional code execution.
