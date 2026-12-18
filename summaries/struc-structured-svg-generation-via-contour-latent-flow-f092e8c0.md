---
title: "StruC: Structured SVG Generation via Contour Latent Flow"
article: "struc-structured-svg-generation-via-contour-latent-flow-f092e8c0.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.15910"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:19:07+00:00"
---

# Summary: StruC: Structured SVG Generation via Contour Latent Flow

## Summary
StruC is an image-conditioned SVG generation method that models an SVG using a spatially structured contour representation, coupling the learning of shape, paint assignments, and drawing order. It represents structure via coarse contour occupancy across ordered layers, and geometry/appearance via local contour fragments sampled along the contours. Experiments on the SVG-Stack dataset show StruC outperforms baselines in structural recovery and editability while maintaining strong raster fidelity and efficient inference.

## Key points
- StruC represents an SVG using coarse contour occupancy across ordered layers (Structure).
- Contour geometry is described by spatially sampled on-contour points, decoupling geometry from curve parameterizations.
- Local contour fragments carry geometry and appearance attributes, which are encoded into local latents.
- The generation process involves two stages: predicting coarse contour support, then generating local content conditioned on this support and the image.
- A VAE and image-conditioned flow model are used to learn the latent space and generate the latents for each stage.
- Local content latents decode into ordered on-contour points with appearance attributes in fine cells.
- These points are assembled into polylines and fitted with piecewise cubic Bézier curves for SVG export.
- The method is a successful adaptation of structured latent learning to SVG generation.

## Why it matters
Software engineers and data practitioners working on vector graphics, image processing, or generative models should care because StruC provides an end-to-end pipeline that achieves state-of-the-art structural quality and editability when converting raster images to editable SVGs.
