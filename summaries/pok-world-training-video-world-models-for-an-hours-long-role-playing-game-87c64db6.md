---
title: "PokéWorld: Training Video World Models for an Hours-Long Role-Playing Game"
article: "pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.07628"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:12:22+00:00"
---

# Summary: PokéWorld: Training Video World Models for an Hours-Long Role-Playing Game

## Summary
POKÉLOGIC is a benchmark constructed from Pokémon Emerald gameplay to test long-context, history-dependent game logic in video world models. Standard training on short clips fails to maintain consistency over hours of play, leading to issues like incorrect partner recall and missed story events. The proposed POKÉ-WORLD recipe—a three-stage training process (pretraining, stateful training, and paired rollout training)—significantly improves performance, boosting partner recall from 31% to 91% and the history score from 1% to 86%.

## Key points
- **Benchmark:** POKÉLOGIC tests response to button inputs, persistence of past facts, and occurrence of story events in Pokémon Emerald.
- **Failure Mode:** Standard training fails on long-context logic, often generating the wrong place or failing to recall the correct partner.
- **POKÉ-WORLD Recipe:** A three-stage training method: (1) pretraining on short clips, (2) stateful training (carrying state through playthroughs), and (3) paired rollout training (practicing self-generated story events).
- **Stateful Training Detail:** Uses an auxiliary readout loss supervised by program-state annotations during training.
- **Paired Rollout Detail:** Allows the model to continue from its own frames using history pairs that require different outcomes.
- **Results:** POKÉ-WORLD improves partner recall from 31% to 91% and history score from 1% to 86% compared to standard training.
- **State Analysis:** Ablations show that place, partner, and story states localize to single recurrent heads, with some channels retaining facts for minutes.

## Why it matters
Software engineers and data practitioners working on video world models should care because this work provides a robust benchmark and a proven training methodology to overcome the limitations of current models in simulating long-running, complex interactive environments.
