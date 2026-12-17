---
title: "Image replacement in Canva designs using reverse image search - Canva Engineering Blog"
article: "image-replacement-in-canva-designs-using-reverse-image-search-canva-engineering--39499127.md"
source: "Canva Developers Blog (Engineering)"
url: "https://www.canva.dev/blog/engineering/image-replacement-in-canva-designs-using-reverse-image-search/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:34:45+00:00"
---

# Summary: Image replacement in Canva designs using reverse image search - Canva Engineering Blog

## Summary
Canva developed a scalable similar-image replacement system to automate the process of swapping images in designs, which is crucial for maintaining a high-quality media library. The system evaluates several image embedding models, ultimately selecting DINOv2 as the most suitable approach for its strong performance in preserving subject, background, and emotion. The implementation utilizes an external vector database and resulted in a 4.5x increase in image replacement speed during initial designer pilots.

## Key points
- The system models image similarity using a hierarchy: subject $\rightarrow$ color/tone $\rightarrow$ positioning/background $\rightarrow$ emotion, alongside aspect ratio.
- Requirements included searching over 150 million images, IP-safety, metadata filtering, and extensibility.
- Initial candidates included the recommendation engine, perceptual hash system, and text-to-image search, but image embeddings were chosen as the core representation.
- Five models were tested: DINOv2, CLIP, ViTMAE, DreamSim, and CaiT.
- The final choice, DINOv2, performed best in evaluation, though it was weaker with text, symbols, and cartoons.
- An external vector database was chosen over in-memory storage to handle the 150M image library cost-effectively and allow real-time updates.
- The feature is integrated into the Template Assistant, displaying the top 8 suggestions for designers.
- Initial pilots showed a 4.5x increase in image replacement speed compared to regular search.

## Why it matters
Software engineers and data practitioners working on media platforms or design tools should care because this demonstrates a robust, multi-faceted approach to solving complex visual similarity problems at scale. It provides a blueprint for selecting and deploying the right machine learning model and database infrastructure for high-quality image replacement.
