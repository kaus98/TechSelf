---
title: "ArcheOne-3D: Grounding Any 3D Object in the Wild"
article: "archeone-3d-grounding-any-3d-object-in-the-wild-14232cfc.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.19038"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:01:38+00:00"
---

# Summary: ArcheOne-3D: Grounding Any 3D Object in the Wild

## Summary
ArcheOne-3D is a 3D-native Multimodal Large Language Model (MLLM) designed to extend visual-language understanding from 2D to instruction-guided 3D object grounding. It takes an image and a natural-language instruction to directly output structured 3D bounding boxes, and can leverage depth input for enhanced spatial perception. The model was trained on ArcheOne-3D-Data, a large-scale dataset featuring 858K images, 4.69M 3D boxes, and 8.50M instruction-response pairs. Experiments show ArcheOne-3D achieves an overall 3D AP of 27.3% in-domain, and VLA models built upon it improve the RoboTwin2.0 success rate by 4.2%.

## Key points
- ArcheOne-3D is a 3D-native MLLM that grounds any 3D object in the wild using a unified multimodal instruction interface.
- It supports various grounding types, including category-free, category-aware, knowledge-guided, spatial-guided, label-prompted, and 2D box-prompted queries.
- The supporting dataset, ArcheOne-3D-Data, contains 858K images, 4.69M 3D boxes, and 8.50M instruction-response pairs.
- The model achieves an overall 3D AP of 27.3% in-domain evaluation, outperforming specialist models.
- Incorporating depth input boosts the metric to 66.4%.
- It demonstrates strong transferability, improving the RoboTwin2.0 success rate by 4.2% when used to initialize VLA policies.
- It addresses limitations of existing MLLMs (2D-centric) and specialized detectors (lack of instruction following).

## Why it matters
Software engineers and data practitioners working on embodied AI, autonomous systems, and spatial reasoning should care because ArcheOne-3D provides a powerful, instruction-driven foundation for moving beyond simple 2D object detection into complex, real-world 3D localization tasks.
