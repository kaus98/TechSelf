---
title: "Loxi-Edit: Real-Time Reference-Guided Character Replacement for Live Video Streams"
article: "loxi-edit-real-time-reference-guided-character-replacement-for-live-video-stream-96c1ca0f.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.12697"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:05:26+00:00"
---

# Summary: Loxi-Edit: Real-Time Reference-Guided Character Replacement for Live Video Streams

## Summary
Loxi-Edit is a 1.3B four-step autoregressive diffusion model designed for real-time character replacement in live video streams, faithfully preserving motion and scene. Key innovations include Dual-Stream Asymmetric Attention (DSAA) and Stage-Local Forcing (SLF), which allow the first step of each pipeline stage to read history one denoising step cleaner than its query without extra passes. On four RTX PRO 6000 GPUs, Loxi-Edit achieves 41 FPS with a mean steady-state latency of 397 ms per frame on a 24 fps input stream, yielding high MLLM-Scores (4.397/4.372) and a 64.4% first-choice share in a blind study.

## Key points
- **Model:** Loxi-Edit, a 1.3B four-step autoregressive diffusion model.
- **Core Mechanism:** Replaces a performer in live video using a single reference image while maintaining motion and scene consistency.
- **Dual-Stream Asymmetric Attention (DSAA):** Each frame query attends to the reference, first target frame (sink), causal target window, and only the time-aligned driving latent.
- **Stage-Local Forcing (SLF):** Enables the first step of each pipeline stage to use history one denoising step cleaner than its query, avoiding extra forward passes.
- **Cross-Timestep Fine-Tuning (CTFT):** Trains the model to utilize the cleaner history provided by SLF by jointly training on two copies of the target sequence.
- **Performance:** Sustains 41 FPS at 480 × 832 on four RTX PRO 6000 GPUs, with 397 ms mean steady-state latency on a 24 fps stream.
- **Results:** Achieves MLLM-Scores of 4.397 (short-video) and 4.372 (long-video), and a 64.4% first-choice share in a blind study.
- **Data Pipeline:** Utilizes a progressive synthetic data pipeline to generate training pairs by animating two characters in one scene.

## Why it matters
Software engineers and data practitioners working on real-time video processing, generative AI, and streaming content creation should care because Loxi-Edit provides a state-of-the-art, highly efficient solution for character replacement under strict latency constraints.
