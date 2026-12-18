---
title: "WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On"
article: "wearact-streaming-high-quality-and-interactive-video-virtual-try-on-37c9ec94.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.13700"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:11:43+00:00"
---

# Summary: WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On

## Summary
WearAct is a novel streaming, high-quality, and interactive virtual try-on framework designed to mimic real-world garment interaction during video streaming. It utilizes an efficient pipeline to create interaction-rich training triplets and employs a multi-task training paradigm alongside event-guided streaming reinforcement learning. The framework achieves state-of-the-art performance, notably achieving an Overall score of 91.12 on the new WearAct-Bench, while demonstrating superior garment response to user actions.

## Key points
- **Framework:** WearAct provides streaming, high-quality, and interactive video virtual try-on.
- **Pipeline:** An efficient pipeline constructs training triplets from a source video, garment image, and target video with interaction-rich content.
- **Training Paradigm:** A multi-task training paradigm is used, including WearAlign to supervise the first frame with image try-on results.
- **Interaction Optimization:** Event-guided streaming reinforcement learning explores forked rollouts near interaction events and calculates rewards considering future trajectories.
- **Benchmark:** WearAct-Bench was introduced to evaluate garment fidelity, long-term consistency, and interaction correctness.
- **Performance (Overall):** Achieved 91.12 Overall score on WearAct-Bench at 720p, surpassing the strongest commercial streaming system's 84.\*84.
- **Performance (Interaction):** Demonstrated a garment response to user actions of 3.57, compared to at most 2.\*85 for baselines.
- **Real-time Capability:** WearAct runs in real time, achieving an end-to-end per-frame latency of 537 ms under continuous input.

## Why it matters
Software engineers and data practitioners working on real-time generative video models should care because WearAct provides a comprehensive, state-of-the-art solution that successfully integrates high fidelity with crucial interactive capabilities.
