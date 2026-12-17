---
title: "De-identifying text at scale: How Airbnb protects personal data in AI training"
article: "de-identifying-text-at-scale-how-airbnb-protects-personal-data-in-ai-training-b7a88abd.md"
source: "Airbnb Engineering (Medium)"
url: "https://medium.com/airbnb-engineering/de-identifying-text-at-scale-how-airbnb-protects-personal-data-in-ai-training-32f3ff8ff7d0?source=rss----53c7c27702d5---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:53:43+00:00"
---

# Summary: De-identifying text at scale: How Airbnb protects personal data in AI training

## Summary
Airbnb protects personal data by using Presidio, an open-source library, to de-identify text from messages, reviews, and support chats before it enters ML model training. The system employs an Analyzer to detect PII spans and an Anonymizer to replace them with realistic simulated data. This process ensures that PII is removed and replaced with useful, consistent fake values, which is critical for maintaining data utility during model training. The outcome is a dataset where PII is masked with high fidelity, allowing models to train effectively without leakage.

## Key points
- **Foundation:** Used Presidio, an open-source library, for PII detection and obfuscation.
- **Deployment:** De-identification runs in-process within the calling pipeline, avoiding a central service bottleneck.
- **Analyzer:** Detects PII spans using various recognizers (pattern-based and NER-based).
- **Pattern Recognizers:** Use regex combined with context-word lists; Airbnb added phrase matching for better specificity.
- **NER Recognizers:** Replaced default spaCy with GLiNER (and tested GLiNER2) for more precise detection of PERSON and LOCATION.
- **Configurability:** Detection thresholds and entity scope are set per recognizer and consumer to tailor the output.
- **Anonymizer:** Resolves entity overlaps and applies operators to replace spans.
- **Realistic Replacement:** Primarily uses the `faker` library to generate plausible fake values instead of simple placeholders.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a robust, modular, and customizable framework for ensuring data privacy at scale. It allows for fine-grained control over *how* data is protected, balancing privacy needs with the necessity of maintaining data utility for downstream ML tasks.
