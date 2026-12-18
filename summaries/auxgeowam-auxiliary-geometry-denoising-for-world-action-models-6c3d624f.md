---
title: "AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models"
article: "auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.21728"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:52:24+00:00"
---

# Summary: AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models

## Summary
AuxGeoWAM enhances World Action Models (WAMs) by introducing an auxiliary geometry denoising task to constrain the relative 3D positions of the gripper, object, and target. This method uses a Geometry Diffusion Transformer (Geometry DiT) to denoise XYZ point maps conditioned on visual features, mitigating errors from target estimation. In simulation, AuxGeoWAM achieves 99.25% success on LIBERO and 93.17% on RoboTwin 2.0, and on hardware, it reaches 75.0% success across four real-world tasks.

## Key points
- **Auxiliary Geometry Denoising:** Adds a training-only Geometry DiT to denoise current and future XYZ point maps.
- **Architecture:** Operates within a Mixture-of-Transformers (MoT) framework, with one-way attention from geometry to video features.
- **Training Scheme:** Geometry DiT attends to visual features, but video/action streams do not attend to geometry tokens.
- **Deployment:** Geometry DiT is removed, allowing the backbone to generate actions using original inputs without explicit depth/XYZ measurement.
- **Simulation Results:** Achieves 99.25% success on LIBERO and 93.17% on RoboTwin 2.0 using Fast-WAM-Joint.
- **Hardware Results:** Achieves 75.0% success on four real-world pick-and-place tasks, 22.5 percentage points above the strongest baseline.
- **Generalization:** Outperforms Fast-WAM-Joint by 6.35 points on LIBERO-Plus and 6.80 points on RoboTwin Random scenes (Clean-only training).
- **Attention Control:** Specific attention masks are used; for Fast-WAM-Joint, future blocks attend to all video/geometry blocks.

## Why it matters
Software engineers and data practitioners working on robotic manipulation models should care because AuxGeoWAM provides a robust way to inject reliable 3D geometric supervision during training without burdening the inference loop with noisy depth reconstruction.
