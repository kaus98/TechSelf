---
title: "Learning From Structure: Discord’s Entity-Relationship Embeddings"
article: "learning-from-structure-discord-s-entity-relationship-embeddings-3033c8f3.md"
source: "Discord Engineering"
url: "https://discord.com/blog/learning-from-structure-discords-entity-relationship-embeddings"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:44:06+00:00"
---

# Summary: Learning From Structure: Discord’s Entity-Relationship Embeddings

## Summary
Discord's Entity-Relationship Embeddings (DERE) are a mechanism that pre-trains meaningful vector representations for entities like users, guilds, and games, moving beyond simple text embeddings. DERE utilizes an unsupervised contrastive learning technique trained on billions of entities and tens of billions of relationships, structured as head-relation-tail (h, r, t) triplets. This allows ML engineers to rapidly build models and generate insights, leading to applications like improved game similarity and quest recommendations.

## Key points
- DERE represents entities (users, guilds, games, etc.) as vectors, similar to LLM token embeddings.
- It relies solely on social graph-based features and relationships within the platform (e.g., "Nelly $\to$ is\_friend $\to$ Clyde").
- The core training method is unsupervised contrastive learning on (h, r, t) triplets.
- Training involves two embedding lookups and a scoring function (e.g., dot product) to transform entities into a shared space.
- Positive examples are existing edges; negative examples are constructed on-the-fly by corrupting positive edges.
- The loss function used is triplet margin loss, optimizing related entities to be close and unrelated ones to be far apart.
- Evaluation metrics include link prediction accuracy (top 1, 10, 50), overall loss, AUC, and MRR.
- DERE can be used for fine-tuning, classifiers, nearest neighbor lookups, and ranking/recommendations.

## Why it matters
Software engineers and data practitioners should care because DERE provides a powerful, pre-trained foundation that drastically reduces overhead when building ML models on Discord's massive graph data. It enables rapid iteration across diverse downstream tasks, from categorization to game discovery.
