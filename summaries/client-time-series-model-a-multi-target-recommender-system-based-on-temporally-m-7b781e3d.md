---
title: "Client Time Series Model: a Multi-Target Recommender System based on Temporally-Masked Encoders | Stitch Fix Technology – Multithreaded"
article: "client-time-series-model-a-multi-target-recommender-system-based-on-temporally-m-7b781e3d.md"
source: "Stitch Fix Technology"
url: "https://multithreaded.stitchfix.com/blog/2022/10/14/client-time-series-model/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:46:53+00:00"
---

# Summary: Client Time Series Model: a Multi-Target Recommender System based on Temporally-Masked Encoders | Stitch Fix Technology – Multithreaded

## Summary
The Client Time Series Model (CTSM) is a novel, sequence-based recommender system that estimates the probability $p(\text{sale})$ for any client purchasing any item. It unifies client and item representations using a single, evolving client embedding processed by a Temporally-Masked Encoder (TME). CTSM significantly improves recommendation quality by explicitly modeling the time dimension of client interactions, leading to benefits across KPIs, resource consumption, maintenance, and development speed.

## Key points
- **Unified Client Embedding:** A single, non-static hidden state represents the client, updated with every interaction, allowing for seamless integration across different prediction domains.
- **Item Embedding:** Constructed using an EmbeddingBag approach by summing up embeddings of item features, and is used consistently across all prediction contexts.
- **Temporally-Masked Encoder (TME):** A faster and superior alternative to a standard transformer, it computes weights once for the sequence, performing a backwards-looking weighted sum.
- **Gated Updates:** The TME output is combined with a GRU-style gate to update the client hidden state, combining RNN sequentiality with Transformer parallelization.
- **Time-Safe Design:** By processing events chronologically, CTSM avoids the pitfall of past observations being informed by future events.
- **Instant Reflection:** The model efficiently handles real-time updates (Updates) and predictions (Targets), allowing recommendations to reflect recent client actions instantly.
- **Training/Inference:** At inference, only post-training client events need to be passed; all prior history is in the client embeddings.
- **Validation:** A/B tests across Womens, Mens, Kids, US, UK, Fix, and Freestyle channels confirmed improvements in KPIs, resource use, maintenance, and development velocity.

## Why it matters
Software engineers and data practitioners should care because CTSM provides a highly maintainable, unified framework that drastically reduces system complexity while offering superior predictive performance compared to previous tabular models.
