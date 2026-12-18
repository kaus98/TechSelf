---
title: "It's all about the angle: Your photos, re-composed"
article: "it-s-all-about-the-angle-your-photos-re-composed-358b884e.md"
source: "Google Research Blog"
url: "https://research.google/blog/its-all-about-the-angle-your-photos-re-composed/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:26:25+00:00"
---

# Summary: It's all about the angle: Your photos, re-composed

## Summary
A new approach, integrated into Google Photos' Auto frame feature, allows users to re-imagine photos from new perspectives by interpreting the original image as a 3D scene. This method uses machine learning to estimate the scene's spatial layout and then employs generative AI to intelligently fill in and create content from the new viewpoint. The outcome is an authentic, re-composed version of the original photo, fixing the limitations of fixed perspectives without traditional cropping or zooming.

## Key points
- The method interprets a 2D photo as a 3D scene, inferring the original camera position.
- It consists of two stages: (1) 3D scene and camera estimation, and (2) generative inpainting and retouching.
- The 3D estimation model is specifically configured to reconstruct human bodies and faces to preserve identity.
- Classical 3D rendering generates an initial view, but a generative latent diffusion model fills in the "holes" (uncaptured background areas).
- Classifier guidance with regional scaling is used during inference to preserve original content while allowing creative filling.
- ML models automatically detect subject positions and 3D orientation to compute ideal framing parameters.
- The system automatically adjusts camera intrinsics to correct perspective distortions, especially in wide-angle shots.
- The feature is now available in Google Photos as a single-action enhancement within Auto frame.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust, two-stage generative pipeline for novel view synthesis, moving beyond simple image manipulation to true 3D scene understanding.
