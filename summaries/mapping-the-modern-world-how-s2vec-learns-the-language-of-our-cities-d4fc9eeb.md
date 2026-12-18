---
title: "Mapping the modern world: How S2Vec learns the language of our cities"
article: "mapping-the-modern-world-how-s2vec-learns-the-language-of-our-cities-d4fc9eeb.md"
source: "Google Research Blog"
url: "https://research.google/blog/mapping-the-modern-world-how-s2vec-learns-the-language-of-our-cities/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:29:41+00:00"
---

# Summary: Mapping the modern world: How S2Vec learns the language of our cities

## Summary
S2Vec is a self-supervised framework that converts complex geospatial data of the built environment into general-purpose embeddings, allowing AI to understand urban characteristics globally. It achieves this by rasterizing the world using S2 Geometry partitioning and then learning representations via Masked Autoencoding (MAE). In evaluations, S2Vec showed competitive performance against baselines in socioeconomic prediction, particularly excelling in zero-shot geographic adaptation, though environmental tasks benefit from multimodal fusion.

## Key points
- S2Vec transforms complex geospatial data into general-purpose embeddings to predict socioeconomic and environmental patterns.
- The process involves two steps: S2 Geometry partitioning (hierarchical cell division) and Feature rasterization (counting features within cells).
- It utilizes Masked Autoencoding (MAE) to learn embeddings without relying on manually crafted labels.
- The model learns contextual logic and scale by reconstructing masked "patches" of the built environment.
- S2Vec performed best individually in zero-shot geographic adaptation tasks (e.g., predicting US median income).
- Multimodal fusion (combining S2Vec with image embeddings) generally outperformed single-modality approaches.
- For environmental tasks (like tree cover), S2Vec performs best when combined with satellite imagery embeddings.
- Performance was measured across interpolation (random splits) and zero-shot geographic adaptation (extrapolation) using MSE loss.

## Why it matters
Software engineers and data practitioners should care because S2Vec provides a scalable, general-purpose method to ingest and analyze complex geospatial data, moving beyond niche, hand-crafted models. This enables deeper, data-driven understanding of urban health and environmental impact across the globe.
