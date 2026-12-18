---
title: "Native and Compact Structured Latents for 3D Generation"
article: "native-and-compact-structured-latents-for-3d-generation-75ac8956.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2512.14692"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:06:52+00:00"
---

# Summary: Native and Compact Structured Latents for 3D Generation

## Summary
This paper introduces O-Voxel, a new omni-voxel representation that encodes both geometry and appearance for 3D assets, addressing limitations in existing representations regarding complex topologies and detailed appearance. By leveraging O-Voxel within a Sparse Compression VAE, the authors achieve a native and compact structured latent space, demonstrated by encoding a fully textured asset at 10243 resolution into only $\sim$9.6K latent tokens. The outcome is the training of large flow-matching models (4B parameters) that generate high-quality, fully textured 3D assets with superior geometry and material fidelity while maintaining highly efficient inference times.

## Key points
- **O-Voxel:** A sparse, omni-voxel representation encoding both geometry ($\text{f}_{\text{shape}}$) and appearance ($\text{f}_{\text{mat}}$) for 3D assets.
- **Topology Handling:** O-Voxel robustly models arbitrary topology, including open, non-manifold, and fully-enclosed surfaces.
- **Appearance Detail:** It captures comprehensive surface attributes beyond texture color, including physically-based rendering (PBR) parameters like material opacity.
- **Compression:** The Sparse Compression VAE achieves a 16$\times$ spatial downsampling, encoding 10243 resolution into $\sim$9.6K latent tokens.
- **Generation Model:** Large flow-matching models with $\sim$4 billion parameters are trained in the learned latent space for 3D generation.
- **Inference Efficiency:** Generation is highly efficient, taking $\sim$3s for 5123 assets and $\sim$17s for 10243 resolution on an NVIDIA H100 GPU.
- **Bidirectional Conversion:** O-Voxel allows for instant, optimization-free conversion to and from raw 3D assets (e.g., mesh reconstruction in tens of milliseconds).
- **Advantage over SLAT:** The approach learns a *native* structured latent space directly from native 3D inputs, unlike methods relying on multiview 2D features.

## Why it matters
Software engineers and data practitioners working in 3D generation should care because this method provides a superior, compact, and natively structured latent space, enabling the creation of high-fidelity, fully textured 3D assets with unprecedented efficiency.
