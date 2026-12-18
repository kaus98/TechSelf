---
title: "360°-JEPA: Latent Prediction Is All You Need"
article: "360-jepa-latent-prediction-is-all-you-need-65e50ac1.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.22573"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:00:16+00:00"
---

# Summary: 360°-JEPA: Latent Prediction Is All You Need

## Summary
360°-JEPA demonstrates that latent prediction alone is sufficient to adapt plain, pretrained visual encoders to master 360° panoramic geometry without specialized spherical architectures or task-specific pseudo-labels. The method involves predicting momentum-teacher representations along aligned physical rays, achieving significant gains such as more than doubling polar semantic retention and boosting depth accuracy by over 10 points on DINOv3-L after processing 85k panoramas in just 1-1.5 GPU-hours. The key finding is that predicting already visible rays across rotated frames drives the majority of the performance gain by suppressing projection-induced feature drift.

## Key points
- **Method:** 360°-JEPA uses latent prediction by having a student ViT predict the dense representation of a complete panorama from a masked, rotated ERP panorama, using an EMA teacher.
- **Prediction Types:** Two instantiations are used: continuous prediction ($\text{360}^\circ\text{-JEPA-C}$) and probabilistic prediction ($\text{360}^\circ\text{-JEPA-P}$).
- **Performance on DINOv3-L:** Achieves over double polar semantic retention (e.g., $19.72 \to 46.78$ mIoU) and lifts linear depth ($\delta_1$) by $>10.94$ points.
- **Geometric Insight:** Predicting visible rays across frames drives tilt robustness, accounting for $+13.06$ of the $+13.65$-point rotated mIoU gain.
- **Generality:** The recipe improves rotated segmentation across 15 of 16 diverse pretrained backbones and scales monotonically across DINOv3 capacities up to 6.7B parameters.
- **Benchmarking:** Introduces $\text{360RepBench}$ to evaluate frozen representations across 14 perception, geometric, and restoration tracks.
- **Dataset:** Utilizes $\text{PanoEnhance-10K}$, a 30,000-pair dataset for deraining, dehazing, and denoising.
- **Efficiency:** One pass over 85k panoramas requires only 1-1.5 GPU-hours and maintains the original inference cost.

## Why it matters
Software engineers and data practitioners working with omnidirectional vision or panoramic datasets should care because this method provides a simple, plug-and-play way to adapt existing foundation models to spherical data without complex architectural overhauls or expensive multi-task training pipelines.
