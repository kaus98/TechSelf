---
title: "Lumine 2: An Open Generalist Agent for Completing Full-Length AAA Games"
article: "lumine-2-an-open-generalist-agent-for-completing-full-length-aaa-games-e2f51c26.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.02332"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:05:37+00:00"
---

# Summary: Lumine 2: An Open Generalist Agent for Completing Full-Length AAA Games

## Summary
Lumine 2 is an open generalist agent capable of completing full-length modern AAA games in real time while generalizing across both seen and unseen worlds. It achieves this by utilizing a Sliding-And-Sawtooth Hybrid (SASH) inference engine to manage a two-timescale memory (24-second recent history and multi-minute episodic history) on a single RTX 5090 GPU. The agent successfully completed Cyberpunk 2077 in 23.7 hours and Marvel’s Spider-Man 2 in about 23 hours, notably finishing the unseen Phantom Liberty expansion.

## Key points
- Operates directly from raw pixels to keyboard and mouse actions.
- Employs a Sliding-And-Sawtooth Hybrid (SASH) inference engine for memory management.
- Features a two-timescale memory: 24-second recent history and multi-minute episodic history.
- Trained on over 10,000 hours of gameplay across 134 games.
- Completed Cyberpunk 2077 in 23.7 hours and Marvel’s Spider-Man 2 in $\sim$23 hours.
- Successfully completed the unseen Cyberpunk 2077: Phantom Liberty expansion.
- Generalizes to over 30 additional games, including World of Warcraft and Black Myth: Wukong.
- The primary bottleneck is shifting from low-level control to multimodal memory and in-context learning.

## Why it matters
Software engineers and data practitioners should care because Lumine 2 provides a state-of-the-art, open-weights foundation for multimodal intelligence in continuous environments. It demonstrates that long-horizon, generalist AI agents are achievable and deployable on consumer hardware.
