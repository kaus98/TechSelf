---
title: "Distilling Long-Tail User Behavior into Scalable Embeddings for Job Search - Indeed Engineering Blog"
article: "distilling-long-tail-user-behavior-into-scalable-embeddings-for-job-search-indee-a3140fa6.md"
source: "Indeed Engineering"
url: "https://engineering.indeedblog.com/blog/2026/06/distilling-long-tail-user-behavior-into-scalable-embeddings-for-job-search/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:58:48+00:00"
---

# Summary: Distilling Long-Tail User Behavior into Scalable Embeddings for Job Search - Indeed Engineering Blog

## Summary
Indeed built a User Behavior Modeling (UBM) system to bridge the gap between rich, long-term user histories and the low-latency demands of production ranking systems in job search. UBM uses deep sequence models to process raw user behavior (searches, clicks, applies) offline, distilling each user's history into a compact, fixed-length embedding. The unified single-sequence design significantly improved results, leading to multi-percent lifts across high-traffic surfaces by allowing direct cross-event pattern learning.

## Key points
- UBM mines long-term user behavior using deep sequence models and distills it into compact user embeddings for online consumption.
- The system supports a "one producer, many consumers" pattern, allowing existing production models to use the embedding with minimal serving changes.
- The architecture evolved from a multi-sequence design (separate encoders per action type) to a unified single-sequence design.
- The unified design merges all events into one timeline, using an explicit event-type embedding at each step.
- Training benefits from caching jobs in a side table, achieving over $100\times$ faster training on TB-scale data.
- Daily batch inference refreshes embeddings by sliding the input sequence forward as new events arrive.
- The unified single-sequence model provided substantial gains, increasing relative ROC-AUC on the CTR target from $\sim+1.6\%$ to $\sim+3.5\%$.

## Why it matters
Software engineers and data practitioners working on large-scale recommendation and ranking systems should care because this methodology provides a scalable way to inject deep, complex behavioral context into existing, latency-sensitive production models without requiring a full architectural overhaul.
