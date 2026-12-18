---
title: "SO-Arena: Benchmarking the Capability Spectrum and Reliability of System One Models"
article: "so-arena-benchmarking-the-capability-spectrum-and-reliability-of-system-one-mode-3c46f4cb.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.15777"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:17:59+00:00"
---

# Summary: SO-Arena: Benchmarking the Capability Spectrum and Reliability of System One Models

## Summary
SO-Arena is a new benchmark designed to characterize the capability spectrum and decision reliability of System One models across 11 domains and five capability families. It employs evidence-grounded evaluation, fine-grained difficulty assessment, and realistic interactive testing, while also measuring decision stability and missing-answer recognition. Evaluations on 21 models showed that while the top two System Two references led capability, reliability did not follow the same ranking, with the best System One model ranking seventh in reliability. These findings emphasize that capability and reliability must be viewed as complementary dimensions for a complete view of System One model strengths and limitations.

## Key points
- SO-Arena comprises 2,919 tasks across 11 domains and 5 capability families.
- Evaluation includes evidence-grounded assessment, fine-grained difficulty tiers, and realistic interactive evaluation in sandboxes.
- Decision reliability is assessed via decision stability under controlled option-set changes and missing-answer recognition.
- The benchmark supports three output formats: Categorical selection (choice), Binary judgment (noul), and Ordinal assessment (score).
- Evaluations across 21 models revealed substantial capability differences across domains and difficulty levels.
- The top two System Two models led the capability leaderboard, while GLiDE and KnowLine-31B were the top System One performers.
- Reliability does not align with capability; JevAny-27B achieved the highest reliability among System One models despite ranking eleventh in capability.

## Why it matters
Software engineers and data practitioners should care because SO-Arena provides a systematic view of model strengths beyond simple accuracy, allowing them to select models based on both peak performance and consistent decision-making reliability.
