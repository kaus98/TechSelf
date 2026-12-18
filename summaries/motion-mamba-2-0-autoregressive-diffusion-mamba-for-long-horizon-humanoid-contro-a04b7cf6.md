---
title: "Motion Mamba 2.0: Autoregressive Diffusion Mamba for Long-Horizon Humanoid Control"
article: "motion-mamba-2-0-autoregressive-diffusion-mamba-for-long-horizon-humanoid-contro-a04b7cf6.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.29897"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:08:54+00:00"
---

# Summary: Motion Mamba 2.0: Autoregressive Diffusion Mamba for Long-Horizon Humanoid Control

## Summary
Motion Mamba 2.0 is a Mamba-based root–body diffusion architecture designed for long-horizon, real-time controllable motion generation, addressing limitations in bounded attention and repeated denoising overhead. It integrates local attention with resumable recurrent states and a Persistent Content Memory (PCM) to dynamically update content slots from compressed motion history. Evaluations on retargeted HiPHI show accurate terminal control over rollouts up to 39.52 seconds, and the optimized execution reduces median complete-window latency to 276.14 ms, achieving a 6.138$\times$ median paired speedup.

## Key points
- **Architecture:** Motion Mamba 2.0 utilizes a root–body diffusion decomposition, combining local attention with a resumable Mamba branch in both denoisers.
- **Persistent Content Memory (PCM):** PCM maps compressed Mamba state summaries, state changes, and text-conditioned features into dynamically updated content slots accessible by local attention.
- **Inference Optimization:** The execution scheme employs CUDA Graph replay, fused kernels, and execution-flow simplification to enhance efficiency.
- **Long-Horizon Performance:** On retargeted HiPHI, the model achieves accurate terminal control over rollouts up to 39.52 seconds.
- **Speedup:** On an RTX 4090, the optimized execution yields a median paired speedup of 6.138$\times$ (reducing latency from 1685.35 ms to 276.14 ms).
- **Short-Horizon Performance:** Strong spatial control and text–motion matching are retained on BONES Seed and retargeted HumanML3D.
- **Real-World Validation:** On a Unitree G1, the system demonstrated sequential text-guided action composition and achieved 94% full-task success across 100 trials.

## Why it matters
Software engineers and data practitioners working on robotics, interactive animation, or large-scale sequence modeling should care because this architecture provides a highly efficient and context-aware solution for generating long, controllable motion sequences in real-time.
