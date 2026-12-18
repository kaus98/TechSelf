---
title: "SLA: Scaling Spatial-Language-Action Model via Continual Pre-training"
article: "sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.08373"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:17:49+00:00"
---

# Summary: SLA: Scaling Spatial-Language-Action Model via Continual Pre-training

## Summary
SLA, a Spatial-Language-Action Model, addresses the limitation of 2D-inherited spatial understanding in VLA models by integrating implicit spatial alignment during continual pre-training and subsequent post-training. The model jointly optimizes action prediction and alignment between intermediate visual embeddings and spatial representations from a frozen 3D perception model, utilizing heterogeneous robot datasets. Key components include feature-dependent gates for adaptive layer selection and probabilistic state dropout to enhance generalization. These efforts result in SLA achieving state-of-the-art performance across various benchmarks and improving the average success rate over the $\pi_{0.5}$ policy by 24.0 percentage points in eight real-world deployment conditions.

## Key points
- SLA is a Spatial-Language-Action Model that scales implicit spatial alignment via continual pre-training and maintains it during post-training.
- It jointly optimizes action prediction and alignment between intermediate visual embeddings and spatial representations from a frozen 3D perception model.
- The model is initialized from a pretrained $\pi_{0.5}$ policy and maintains architectural compatibility for direct reuse of pretrained VLA weights.
- Heterogeneous robot datasets are unified using consistent end-effector representations and coordinate conventions.
- An adaptive layer selection mechanism uses feature-dependent gates to aggregate visual embeddings from multiple VLA layers for spatial supervision.
- OmniVGGT is used as the external 3D perception foundation to leverage partially available depth and camera calibration alongside RGB observations.
- Probabilistic state dropout is introduced during training to mitigate overfitting to demonstration trajectories and encourage reliance on visual cues.
- SLA achieves state-of-the-art performance on RoboDojo-Real, RoboTwin 2.0 (Clean2Random), RoboCasa-Panda, and LIBERO-Plus.

## Why it matters
Software engineers and data practitioners working on robotics, embodied AI, and foundation models should care because SLA provides a scalable, transferable method to imbue VLA models with robust 3D spatial understanding without requiring complete sensor data or architectural overhaul.
