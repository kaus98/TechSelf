---
title: "When Does Temporal Grounding Help Video Reasoning?"
article: "when-does-temporal-grounding-help-video-reasoning-991d4a9c.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.37452"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:25:19+00:00"
---

# Summary: When Does Temporal Grounding Help Video Reasoning?

## Summary
This paper investigates "grounding reliance," which is whether a model's answer truly depends on the visual evidence from its own predicted time span. The authors introduce ReliaNeedle, a controlled benchmark, and ReGAP, an annotation-free metric, revealing that most existing Temporally Grounded Reasoning (TGR) models rely less on their predicted spans than their pretrained backbones do. The study finds that better temporal grounding improves accuracy only when the model is trained to rely on its predictions, which can be enhanced using the RelyGen data pipeline and specific training recipes.

## Key points
- **Grounding Reliance:** Measures the extent to which a model's answer depends on its own predicted video span.
- **ReliaNeedle:** A controlled, needle-in-a-haystack benchmark where answers require evidence inside the annotated span.
- **ReGAP:** An annotation-free metric comparing confidence change after deleting the predicted span versus deleting a random segment of equal length.
- **Weak Reliance:** Most TGR models rely less on their predicted spans than their pretrained backbones, even when achieving high accuracy.
- **RelyGen:** An automatic pipeline that annotates VideoQA pairs with necessary and sufficient evidence spans, creating an evidence-certified set (EviCe).
- **Training Methods:** Supervised Fine-Tuning (SFT) followed by GRPO rewarded solely for temporal grounding improves both reliance and accuracy.
- **Key Finding:** Temporal grounding improves accuracy *only* for high-reliance models.

## Why it matters
Software engineers and data practitioners working with video-language models should care because this work provides concrete metrics (ReGAP) and data curation methods (RelyGen) to ensure that high accuracy truly reflects meaningful temporal understanding, not just lucky prediction.
