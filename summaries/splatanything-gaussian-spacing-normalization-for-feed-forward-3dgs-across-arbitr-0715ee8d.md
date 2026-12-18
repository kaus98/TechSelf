---
title: "SplatAnything: Gaussian Spacing Normalization for Feed-forward 3DGS across Arbitrary Scenes"
article: "splatanything-gaussian-spacing-normalization-for-feed-forward-3dgs-across-arbitr-0715ee8d.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.08264"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:18:46+00:00"
---

# Summary: SplatAnything: Gaussian Spacing Normalization for Feed-forward 3DGS across Arbitrary Scenes

## Summary
SplatAnything introduces Gaussian Spacing Normalization (GSNorm) to address the ambiguity in Gaussian-scale supervision inherent in feed-forward 3DGS methods that rely on Radial Distance Normalization (RDNorm). GSNorm canonicalizes a robust scene-level statistic of Gaussian spacing, providing a consistent spatial reference for Gaussian attribute prediction across varying scene scales and camera configurations. The method achieves state-of-the-art performance, demonstrating particularly strong gains when tested under substantial variations in scene scale and viewpoint across a new systematic cross-dataset benchmark.

## Key points
- **Problem:** Prior feed-forward 3DGS methods use Radial Distance Normalization (RDNorm), which canonicalizes global radial distance but fails to consistently normalize the spacing between neighboring Gaussian centers (Gaussian spacing).
- **Solution:** SplatAnything proposes Gaussian Spacing Normalization (GSNorm) to canonicalize a robust scene-level statistic of Gaussian spacing.
- **GSNorm Calculation:** GSNorm computes Gaussian spacing over all valid observations and uses the median of this spacing as the scene-level normalization factor.
- **Benefit:** GSNorm provides a more consistent spatial reference for Gaussian-scale prediction, alleviating supervision ambiguity caused by scene scale and camera configuration variations.
- **Framework:** SplatAnything is a feed-forward 3DGS framework that predicts a 3D Gaussian representation from input images and optional camera poses.
- **Benchmark:** A systematic cross-dataset benchmark is established, covering diverse datasets, scene scales, image resolutions, camera configurations, and input-view sparsity.
- **Performance:** Extensive experiments show state-of-the-art performance, especially under large scene and viewpoint shifts.
- **Spacing Metric:** Local Gaussian spacing is characterized using the geometric mean of horizontal ($\frac{D_i(u)}{f_{x,i}}$) and vertical ($\frac{D_i(u)}{f_{y,i}}$) spacings.

## Why it matters
Software engineers and data practitioners working on large-scale 3D reconstruction and NeRF/3DGS systems should care because SplatAnything provides a robust, generalized framework that significantly improves reconstruction quality across diverse, real-world scenes without requiring per-scene optimization.
