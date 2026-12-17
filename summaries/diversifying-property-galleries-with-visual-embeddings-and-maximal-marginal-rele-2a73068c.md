---
title: "Diversifying Property Galleries with Visual Embeddings and Maximal Marginal Relevance"
article: "diversifying-property-galleries-with-visual-embeddings-and-maximal-marginal-rele-2a73068c.md"
source: "Expedia Group Tech Blog"
url: "https://medium.com/expedia-group-tech/diversifying-property-galleries-with-visual-embeddings-and-maximal-marginal-relevance-30496035dac0?source=rss----38998a53046f---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:58:58+00:00"
---

# Summary: Diversifying Property Galleries with Visual Embeddings and Maximal Marginal Relevance

## Summary
This article details how Expedia Group diversified property image galleries by implementing Maximal Marginal Relevance (MMR) using custom scene-aware visual embeddings. The system balances an image's relevance against its similarity to already selected images, leading to galleries that show more unique aspects of a property. The chosen configuration ($\lambda=0.55$) resulted in a consistent increase in average gallery relevancy (from 0.60 to 0.65) while improving visual and scene diversity metrics compared to legacy handcrafted rules.

## Key points
- The core problem is that point-wise relevance scoring fails to address list-level semantic repetition in image galleries.
- The solution uses MMR to incrementally select images that maximize relevance while minimizing similarity to already chosen images.
- A lightweight projection network was trained on top of frozen OpenCLIP embeddings to create compact, 16-dimensional, scene-aware representations.
- The production architecture supports both offline (cached default) and online (contextual) serving paths via the Image Ranking Service.
- The MMR formula balances relevance ($\sigma_{ij}$) and similarity ($\text{sim}_{ij}$) using a tunable parameter $\lambda$ (set to 0.55).
- Offline testing showed the Exploratory MMR variant ($\lambda=0.55$) improved average relevancy from 0.60 to 0.65 while reducing overall embedding similarity from 0.46 to 0.41.
- Scene-aware embeddings outperformed pure CLIP embeddings in diversity, as shown by lower Jaccard similarities (Table 2).

## Why it matters
Software engineers and data practitioners working on recommender systems or content ranking should care because this provides a robust, low-latency, and interpretable framework for ensuring gallery diversity beyond simple relevance scoring.
