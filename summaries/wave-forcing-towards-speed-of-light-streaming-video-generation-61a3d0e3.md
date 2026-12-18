---
title: "Wave Forcing: Towards Speed-of-Light Streaming Video Generation"
article: "wave-forcing-towards-speed-of-light-streaming-video-generation-61a3d0e3.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.00859"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:23:15+00:00"
---

# Summary: Wave Forcing: Towards Speed-of-Light Streaming Video Generation

## Summary
Wave Forcing (WF) is proposed to enable continuous, high-quality streaming video generation by redesigning the generation, training, and execution processes for multi-step denoising. WF utilizes a causal wavefront, allowing newer, noisier video chunks to condition on earlier, cleaner chunks before their denoising is complete, achieving 1F1C (one output chunk per concurrent forward round after pipeline fill). Experiments on Wan2.1-T2V-1.3B show that 5-step WF matches Rolling Forcing quality while boosting Dynamic Degree, and the system achieves 134.8 end-to-end FPS on eight H200 GPUs.

## Key points
- **Wave Forcing (WF):** Codesigns generation, training, and execution for continuous video output with multi-step denoising.
- **Causal Wavefront:** Newer chunks condition on earlier, cleaner chunks via chunk-wise causal attention, enabling overlapped execution.
- **1F1C Goal:** Achieved by distributing staggered denoising and cache-refresh stages across full-model replicas.
- **Wave Runtime (WaveRT) & Wave Parallelism (WP):** Implements early K/V delivery and communication–computation overlap for efficient execution.
- **Training Procedure:** Three stages: mixed-noise initialization, motion supervision (teacher guidance), and causal adaptation using self-generated history.
- **Quality Results (5-step WF):** Comparable to Rolling Forcing, achieving higher Dynamic Degree (e.g., 94.44 on short videos) and better Subject Preservation (97.10 vs. 92.75).
- **Efficiency Results (4-step WF):** Achieves 147.6 DiT FPS and 134.8 end-to-end FPS on eight H200 GPUs, yielding 7.07$\times$ throughput over single-GPU baseline.
- **WP Throughput:** Delivers up to 2.53$\times$ throughput compared to the faster context-parallel baseline across six model scales (1.3B–14B) under Sage+W8A8.

## Why it matters
Software engineers and data practitioners working on real-time video generation should care because WF provides a path to achieve speed-of-light streaming quality, significantly boosting throughput and temporal consistency over traditional chunk-wise autoregressive methods.
