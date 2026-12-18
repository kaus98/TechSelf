---
title: "Accelerating Self-Play Learning in Go"
article: "accelerating-self-play-learning-in-go-a54a74c0.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/accelerating-self-play-learning-in-go/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T09:57:11+00:00"
---

# Summary: Accelerating Self-Play Learning in Go

## Summary
The article details research on accelerating self-play learning in Go, motivated by successes seen in projects like AlphaZero. The team achieved strong or potentially superhuman levels of strength in their runs, which, while shorter than full runs, demonstrated significant improvements. These new techniques appear to accelerate learning by as much as a factor of 5 compared to Leela Zero, and can achieve expert-level play in just a day or two on a few GPUs.

## Key points
- The research was motivated by experiments with neural net training in Go, building upon ideas from AlphaGo and AlphaZero.
- A single full AlphaZero run required thousands of TPUs over several days, while Facebook's ELF OpenGo used two thousand GPUs for over a week.
- The new techniques accelerate learning by up to a factor of 5 compared to Leela Zero to reach a strong human professional level.
- Training from zero to moderate expert level (amateur-dan) on a 19x19 board can now be achieved in a day or two with a few GPUs.
- A single neural net can be trained to play well on a wide range of board sizes simultaneously with the right architecture.
- Adding score maximization as a secondary objective accelerates learning and helps the bot play well in handicap games.
- Resources provided include the paper, source code/trained nets (KataGo), and a live bot (kata-bot on OGS).

## Why it matters
Software engineers and data practitioners interested in reinforcement learning or deep learning can benefit from these acceleration techniques, as they allow for faster iteration and achieving high performance with less computational overhead.
