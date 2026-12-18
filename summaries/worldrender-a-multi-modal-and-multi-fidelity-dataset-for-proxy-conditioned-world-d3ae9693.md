---
title: "WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling"
article: "worldrender-a-multi-modal-and-multi-fidelity-dataset-for-proxy-conditioned-world-d3ae9693.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.11702"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:26:12+00:00"
---

# Summary: WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling

## Summary
WorldRender is a comprehensive, open-source dataset designed for proxy-conditioned world modeling, pairing RGB videos with proxies at three fidelity levels (fine, medium, coarse) across 461 game maps. The dataset includes aligned ground-truth modalities like depth, normals, and optical flow, and features 3,699 local revisit trajectories to enforce appearance memory. By training models on WorldRender, a geometry-guided memory mechanism is employed, resulting in high-quality videos that surpass state-of-the-art models in revisit consistency.

## Key points
- WorldRender contains 461 game maps with pixel-aligned RGB videos.
- Proxies are provided at three levels of detail: fine, medium, and coarse, and come in colored and white-box formats.
- Each sequence is aligned with ground-truth depth, normals, optical flow, and material buffers.
- The dataset includes 3,699 local revisit trajectories for appearance memory training.
- A geometry-guided memory mechanism uses rendered proxy depth to trace surfaces back to historical cameras.
- This memory tracing avoids sampling errors from sparse forward projection and eliminates the need for depth estimation on generated frames.
- A comprehensive benchmark is introduced to evaluate appearance memory across scenes and revisit intervals (short, medium, long).

## Why it matters
Software engineers and data practitioners working on generative video world models should care because WorldRender provides the necessary scale, multi-fidelity proxies, and structured revisit data to train models that exhibit long-term, consistent appearance memory.
