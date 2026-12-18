---
title: "Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model"
article: "speak-early-commit-late-an-anchor-producer-architecture-for-thinking-while-speak-9de817ed.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.12517"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:18:11+00:00"
---

# Summary: Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model

## Summary
The Sophon-Realtime v2 model implements an Anchor-Producer (EP) architecture to solve the conflict between needing to reply quickly and needing time for reasoning in full-duplex voice models. This system allows the "anchor" to speak freely while the "executive producer" (EP) reasons concurrently, governed by a "commitment policy" that prevents premature verdicts. This architecture alone boosts spoken accuracy from 83.1% to 97.6% and cuts retractions from 11.6% to 2.2% with only a 0.34s delay, and the full structure raises Big Bench Audio from 52.7% to 97.6% (+44.9 points).

## Key points
- The system uses a single 27B model on one GPU to concurrently act as the Anchor, the EP, and the judge.
- The **commitment policy** dictates that the anchor can speak freely but must wait for EP support before stating a verdict or number.
- The **pacing** mechanism ensures the anchor writes its next clause only when the queued speech is about to run out, optimizing compute use for the EP.
- The structure alone increases Big Bench Audio accuracy from 52.7% to 97.6% (+44.9 points) across all four question types.
- The released 29B system scores 97.1% on Big Bench Audio, surpassing every OpenAI realtime model on the public leaderboard.
- Training involves clause-level teacher rollouts (ensuring the anchor only speaks arrived reasoning) and group-relative training for the EP.
- The structure provides the largest gains in multi-step logic, counting, and spatial tracking (20–50 points).
- The architecture costs 16.8 points on IFEval due to constraints related to written format.

## Why it matters
Software engineers and data practitioners working on real-time voice assistants should care because this architecture provides a high-performing, unified solution that significantly improves accuracy and responsiveness compared to direct answering or thinking-first methods.
