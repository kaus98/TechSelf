---
title: "Code Any Shape: Feedforward 3D Program Generation from a Single Image"
article: "code-any-shape-feedforward-3d-program-generation-from-a-single-image-691b7da1.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.11712"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:55:32+00:00"
---

# Summary: Code Any Shape: Feedforward 3D Program Generation from a Single Image

## Summary
Code-Any-Shape is a vision-language model designed for feedforward 3D program generation, enabling the creation of structured, editable 3D shapes from a single input image in one pass. It utilizes GeoFunc, a unified general-purpose geometry language, and is trained on CAS-600K, a corpus of 617K image-3D-code triplets across five domains. The model achieves state-of-the-art performance, recovering 80.7% of shapes within a Chamfer Distance of 0.02, while operating at roughly 200 times the cost of iterative agent-based methods.

## Key points
- **Code-Any-Shape:** A VLM that generates image-aligned 3D programs in a single forward pass.
- **GeoFunc:** A unified functional geometry language built on Blender, featuring 86 words across 11 families.
- **CAS-600K:** A large-scale corpus of 617K image-3D-code triplets spanning 19.8K categories across five domains.
- **CAS-Bench:** The accompanying evaluation benchmark for diverse 3D program generation.
- **Methodology:** Trained via supervised fine-tuning and reinforcement learning with hierarchical execution-grounded rewards.
- **Performance:** Achieves 80.7% shape recovery within a Chamfer Distance of 0.02.
- **Efficiency:** Matches iterative render-and-compare agents at less than 1/200th of the cost.
- **Domains:** Covers mechanical parts, architecture & furniture, household & personal items, equipment & vehicles, and organic & natural forms.

## Why it matters
Software engineers and data practitioners working in 3D content creation should care because Code-Any-Shape offers a highly efficient, general-purpose method to generate editable, programmatic 3D assets directly from images, bypassing costly iterative search loops.
