---
title: "ManyUp: Multi-View Any Feature Upsampling"
article: "manyup-multi-view-any-feature-upsampling-49b5c07e.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.10935"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:06:31+00:00"
---

# Summary: ManyUp: Multi-View Any Feature Upsampling

## Summary
ManyUp is a feature-agnostic framework designed to jointly upsample and aggregate multi-view features from any frozen Visual Foundation Model (VFM) in a single feed-forward pass, addressing coarse resolution and cross-view inconsistency. It achieves this by extending local 2D window attention to a 3D multi-view neighborhood, using explicit geometric bridges from 3D pointmaps to guide attention to the K-nearest patches across all views. This method consistently outperforms prior baselines across 2D and 3D tasks, matching or surpassing recent self-supervised 3D foundation models under 3D linear probing.

## Key points
- **Framework:** ManyUp is a lightweight, feature-agnostic system for joint upsampling and aggregation of multi-view VFM features.
- **Mechanism:** Extends local 2D window attention to a 3D multi-view neighborhood.
- **Guidance:** Explicitly utilizes 3D pointmaps from geometric foundation models as a geometric bridge across views.
- **Attention Pruning:** Restricts cross-attention to the K-nearest patch tokens in 3D space across all views, reducing overhead.
- **Geometric Cues:** Guides attention using 3D Rotary Positional Embeddings (3D RoPE) and 3D patch extent (via covariance).
- **Generality:** Serves as a zero-shot upsampler for unseen VFMs without per-backbone fine-tuning.
- **Performance (2D):** Outperforms single-view and multi-view baselines on open-vocabulary segmentation, mask transfer, and cross-view correspondence.
- **Performance (3D):** Yields substantial gains in 3D part segmentation, part-aware grasping, and robot manipulation policy learning, matching/surpassing 3D linear probing results.

## Why it matters
Software engineers and data practitioners working with 2D Vision Foundation Models (VFMs) for 3D scene understanding should care because ManyUp provides a ready-to-use, highly generalizable method to lift features to fine-grained, view-consistent 3D representations without requiring extensive model adaptation.
