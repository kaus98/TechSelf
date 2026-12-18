---
title: "MetroMesh: City Mesh Generation from Sparse Aerial Views via Geometry-Anchored Masked Voxel Completion"
article: "metromesh-city-mesh-generation-from-sparse-aerial-views-via-geometry-anchored-ma-0f48ee8b.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.13005"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:07:16+00:00"
---

# Summary: MetroMesh: City Mesh Generation from Sparse Aerial Views via Geometry-Anchored Masked Voxel Completion

## Summary
MetroMesh generates complete, textured city meshes from sparse aerial views by leveraging a 3D generative model prior, addressing limitations of per-scene optimization and unobserved region completion. The method uses Masked Voxel Completion to learn how to recover masked voxel tokens, enabling the filling of gaps behind tall buildings. On three unseen cities, MetroMesh reduced the Chamfer distance by 26–66% compared to the best baseline in the extremely sparse setting, and its distilled variant runs 1.2–2.0× faster than 2DGS.

## Key points
- Generates complete textured city meshes from sparse aerial views, unlike 2DGS (collapsed geometry) or GenRecon (floating artifacts).
- Utilizes Masked Voxel Completion (MVC) to train the voxel model to recover unobserved tokens, filling gaps behind buildings.
- Employs a geometry-anchored shortcut to feed the noisy latent and observed geometry to the decoder.
- Geo-Semantic Conditioning provides the voxel model with a point cloud and image features for metric scale placement.
- The city is generated in overlapping chunks of a fixed metric size.
- Achieves a 26–66% reduction in Chamfer distance over the best baseline on unseen cities under sparse input.
- The distilled variant, MetroMesh-Fast, runs 1.2–2.0× faster than 2DGS.

## Why it matters
Software engineers and data practitioners working on autonomous driving, urban planning, or digital twins should care because MetroMesh provides a highly efficient, complete, and metric-scale method for generating city geometry from limited aerial imagery.
