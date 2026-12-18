---
title: "Open Vision Banana: A Fully Open Recipe for Generative Visual Perception"
article: "open-vision-banana-a-fully-open-recipe-for-generative-visual-perception-9cd0776a.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.15844"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:10:39+00:00"
---

# Summary: Open Vision Banana: A Fully Open Recipe for Generative Visual Perception

## Summary
Open Vision Banana (OVB) presents a fully open and reproducible recipe for transforming pretrained image generators into unified multi-task perception systems by framing tasks as conditional image editing. Starting from 4B and 9B parameter open-weight models and utilizing 2.1M–3.8M public training pairs, OVB surpasses Vision Banana's reported Cityscapes zero-shot performance (73.9 vs. 69.9 mIoU) and achieves competitive results on other tasks. The key outcome is the release of the complete pipeline, code, and checkpoints, alongside a novel test-time scaling method called "legend ensembling," which further boosts performance without retraining.

## Key points
- OVB adapts pretrained image generators into unified multi-task perception systems by generating RGB images that are then processed by deterministic, task-specific readouts.
- The recipe is fully open, releasing the data pipeline, training code, and model checkpoints.
- Training utilizes a rectified-flow objective on public data, mixing perception data with replay data from text-to-image, image-editing, and identity-reconstruction datasets.
- For semantic segmentation, color mapping is performed using RGB triplets, hex codes, or color names, with specific procedures for handling subsets and negative classes.
- A novel test-time scaling method, "legend ensembling," segments an image under multiple color legends and fuses results via majority vote, improving Cityscapes mIoU by up to 8.7 points on the 9B model.
- OVB models surpass Vision Banana on Cityscapes zero-shot performance (73.9 vs. 69.9 mIoU) and come close on referring and reasoning segmentation.
- Geometry tasks (Depth and Surface Normals) are encoded using affine-invariant inverse depth and linear mapping to RGB channels, respectively.
- Training involves 100K steps on 19 epochs, using AdamW, FSDP, and bf16 autocast.

## Why it matters
Software engineers and data practitioners should care because OVB provides a standardized, reproducible blueprint for building powerful, general-purpose visual perception models using readily available open-weight image generators. It offers immediate, state-of-the-art performance benchmarks and novel techniques like legend ensembling that can be directly implemented.
