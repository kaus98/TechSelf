---
title: "CASTLE: training natural language search before the first real query"
article: "castle-training-natural-language-search-before-the-first-real-query-1b6d678a.md"
source: "Airbnb Engineering (Medium)"
url: "https://medium.com/airbnb-engineering/castle-training-natural-language-search-before-the-first-real-query-3818ef8b4828?source=rss----53c7c27702d5---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:45:35+00:00"
---

# Summary: CASTLE: training natural language search before the first real query

## Summary
CASTLE addresses the cold-start problem in Airbnb's natural language search by jointly generating synthetic queries and their corresponding relevance labels from de-identified booking data. The framework uses contrastive listing pairs (booked vs. viewed-but-not-booked) to ensure relevance labels are correct by construction, while combining template-based, few-shot, and attribute-grounded prompting maximizes query diversity. This approach achieved a KL divergence of 1.01 against real user queries, a 9.2× improvement over the best baseline, and garnered 91–93% agreement in human relevance evaluations.

## Key points
- **Problem:** Cold-start for natural language search requires generating queries and relevance labels before real user traffic exists.
- **Method:** CASTLE jointly generates synthetic data using contrastive listing pairs derived from booking sessions.
- **Contrastive Pairs:** A positive listing (booked) is paired with a negative listing (viewed but not booked) to implicitly encode preference.
- **Query Generation:** Three prompt variants are used: template-based, few-shot (using 500 seed queries), and attribute-grounded.
- **Distributional Alignment:** CASTLE's word-count distribution ($\sigma=2.48$) closely matches real users ($\sigma=2.49$), significantly outperforming baselines ($\sigma=0.99$).
- **Results (KL Divergence):** CASTLE achieved 1.01 against real user queries, a 9.2× improvement over the best baseline (Promptagator at 9.33).
- **Label Quality:** Human evaluators agreed with CASTLE's relevance assignments at 91–93% across three independent raters.
- **Extensions:** Includes a Virtual Judge (VJ) for long-tail intents and CASTLE-R for production use with initial traffic.

## Why it matters
Software engineers and data practitioners working on search, recommendation, or NLP systems should care because CASTLE provides a robust, data-driven methodology to bootstrap models effectively when initial user data is scarce. It offers a superior alternative to methods that address query generation and label assignment separately.
