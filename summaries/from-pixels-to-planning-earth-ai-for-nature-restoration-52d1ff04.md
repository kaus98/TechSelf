---
title: "From pixels to planning: Earth AI for nature restoration"
article: "from-pixels-to-planning-earth-ai-for-nature-restoration-52d1ff04.md"
source: "Google Research Blog"
url: "https://research.google/blog/from-pixels-to-planning-earth-ai-for-nature-restoration/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:12:41+00:00"
---

# Summary: From pixels to planning: Earth AI for nature restoration

## Summary
A high-resolution deep learning framework was developed to reveal fine-scale ecological features, such as hedgerows and copses, that are often missed by standard satellite detection. This research transforms initial pixel-based maps into an actionable, vectorized dataset for the UK, covering over 130,000 km². The outcome is a precise inventory that allows landowners and conservationists to measure and expand these crucial features, providing a pathway to address climate and biodiversity crises without sacrificing food security.

## Key points
- The framework reveals fine-scale features like hedgerows and copses, which are critical for carbon storage and biodiversity.
- The process moves from a high-resolution raster map to an actionable vector dataset for the UK.
- The AI model was fine-tuned using the Remote Sensing Foundations’ (RSF) Vision-Transformer (ViT) Backbone, pre-trained on over 300 million global satellite images.
- A dual-layer labeling system utilizing submeter imagery and 1-meter LiDAR data was used to capture both ground-level and above-ground features.
- A scalable algorithm merges geometries across S2-cell tile borders to ensure feature completeness.
- The Polsby–Popper compactness score was applied to programmatically classify features (e.g., linear woody features defined by a score $< 0.5$).
- Google Earth Engine was leveraged to process thousands of S2 cells in parallel, enabling nationwide scale.

## Why it matters
Software engineers and data practitioners should care because this methodology provides a robust blueprint for handling complex spatial topology, semantic classification, and computational scale in large-scale geospatial AI projects. It offers a functional tool for nature recovery planning across working lands.
