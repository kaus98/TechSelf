---
title: "How LLMs See a Picture"
article: "how-llms-see-a-picture-caea7164.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/how-llms-see-a-picture"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:24:59+00:00"
---

# Summary: How LLMs See a Picture

## Summary
Multimodal language models extend LLMs beyond text by integrating visual information, requiring systems to extract and connect visual data to linguistic meaning. This process involves converting images into numerical patches, encoding them using a vision encoder (like ViT), and then using a connector to make these visual features compatible with the LLM's input space. The final transformer combines this visual evidence with the textual query to generate a contextually informed response.

## Key points
- **Transformer Foundation:** LLMs process text by converting tokens into numerical embeddings, allowing the transformer architecture to understand relationships between these representations.
- **Image Handling:** Images are broken down into small, grid-aligned "patches," and these pixel values are transformed into patch embeddings.
- **Vision Encoder Role:** The vision encoder (e.g., ViT) processes these patch embeddings through transformer layers, using attention mechanisms to build contextual "visual features."
- **Positional Information:** Positional embeddings are combined with patch embeddings to help the model learn spatial relationships within the image.
- **Connector Function:** A connector (often a projection layer or small neural network) bridges the gap between the visual features and the LLM's expected input dimensions.
- **Integration:** The projected visual embeddings and text embeddings enter a shared transformer sequence, allowing the model to base its response on both inputs.

## Why it matters
Software engineers and data practitioners should care because this architecture explains how modern multimodal AI systems function, enabling them to build applications that interpret visual data alongside text queries.
