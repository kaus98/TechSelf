---
title: "Introducing TabFM: A zero-shot foundation model for tabular data"
article: "introducing-tabfm-a-zero-shot-foundation-model-for-tabular-data-c1ef3664.md"
source: "Google Research Blog"
url: "https://research.google/blog/introducing-tabfm-a-zero-shot-foundation-model-for-tabular-data/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:25:15+00:00"
---

# Summary: Introducing TabFM: A zero-shot foundation model for tabular data

## Summary
TabFM is a new foundation model designed for tabular data classification and regression, leveraging the zero-shot capability of in-context learning (ICL) to simplify predictive workflows. It eliminates the need for manual hyperparameter tuning and complex feature engineering by framing prediction as an ICL problem, allowing high-quality predictions in a single forward pass. Benchmarking on TabArena across 38 classification and 13 regression datasets shows TabFM consistently outperforms heavily tuned, industry-standard algorithms.

## Key points
- TabFM reframes tabular prediction as an ICL problem, bypassing traditional model training for new tasks.
- The architecture is a hybrid design combining elements from TabPFN and TabICL.
- Key mechanisms include alternating row and column attention, row compression, and Transformer operation on compressed embeddings.
- The model is pre-trained entirely on hundreds of millions of synthetic datasets generated via structural causal models (SCMs).
- Evaluation was conducted on TabArena, spanning datasets from 700 to 150,000 samples.
- Two configurations were tested: out-of-the-box TabFM and TabFM-Ensemble (which incorporates cross features and SVD).
- TabFM is now available on Hugging Face, GitHub, and natively within Google Cloud BigQuery.

## Why it matters
Software engineers and data practitioners should care because TabFM drastically reduces the overhead of deploying predictive models, allowing them to generate accurate results instantly via simple forward passes or SQL queries in BigQuery.
