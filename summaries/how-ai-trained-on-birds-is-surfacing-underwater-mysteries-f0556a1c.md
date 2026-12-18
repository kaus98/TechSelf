---
title: "How AI trained on birds is surfacing underwater mysteries"
article: "how-ai-trained-on-birds-is-surfacing-underwater-mysteries-f0556a1c.md"
source: "Google Research Blog"
url: "https://research.google/blog/how-ai-trained-on-birds-is-surfacing-underwater-mysteries/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:15:50+00:00"
---

# Summary: How AI trained on birds is surfacing underwater mysteries

## Summary
Perch 2.0, a bioacoustics foundation model trained primarily on terrestrial bird vocalizations, demonstrates 'killer' performance when applied to underwater acoustic challenges. Despite lacking underwater training data, it performs well as an embedding model for transfer learning across marine tasks, such as classifying whale vocalizations. The model consistently ranks as the top or second-best performer across various datasets and sample sizes when evaluated using a few-shot linear probe. This success suggests that features learned from terrestrial sounds are highly transferable to marine environments, enabling efficient scientific insights.

## Key points
- Perch 2.0 is a bioacoustics foundation model trained mainly on birds and terrestrial animals.
- It was evaluated using a few-shot linear probe on marine tasks like distinguishing baleen whale species and killer whale subpopulations.
- Evaluation datasets included NOAA PIPAN, ReefSet, and DCLDE.
- Performance was measured using the Area Under the Receiver-Operating Characteristic Curve ($\text{AUC\_ROC}$).
- Perch 2.0 consistently achieved top or second-best performance compared to models like Perch 1.0, SurfPerch, AVES-bird, AVES-bio, and BirdNet v2.3.
- Transfer learning involves using the pre-trained model to generate embeddings, which are then fed into a simple logistic regression classifier.
- The model's strong performance is attributed to large-scale training and the necessity to learn detailed acoustic features to distinguish similar sounds (e.g., bird "coos").

## Why it matters
Software engineers and data practitioners should care because Perch 2.0 provides a highly efficient, pre-trained starting point for building custom bioacoustics classifiers for new or rare audio data with minimal training effort. This capability allows for rapid, scalable deployment of AI solutions in ecological monitoring.
