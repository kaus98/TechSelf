---
title: "ML based ranking using Nrtsearch"
article: "ml-based-ranking-using-nrtsearch-8d4eb894.md"
source: "Yelp Engineering Blog"
url: "https://engineeringblog.yelp.com/2026/09/ml-ranking-with-nrtsearch.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:52:47+00:00"
---

# Summary: ML based ranking using Nrtsearch

## Summary
Yelp extended Nrtsearch by integrating an Inference Plugin, embedding ML-based ranking directly into the search layer to eliminate the need for a separate scoring service. This new flow allows Nrtsearch to perform model inference internally after retrieving candidate IDs and extracting features, significantly reducing latency and serialization overhead compared to the previous standalone inference service. This capability supports critical Yelp applications like Search, Ads, and Home Feed by enabling faster and more relevant results through models like XGBoost and neural networks.

## Key points
- The Inference Plugin embeds ML models directly into Nrtsearch, replacing the need for a standalone scoring service.
- The new flow involves Nrtsearch searching, calling the plugin to extract features, and then scoring the document with the ML model internally.
- The plugin supports integration with Yelp's ML platform, allowing custom modular scoring and multi-model execution.
- It offers two modes: a built-in generic ML scorer (using Lucene expressions) or a fully custom Java modular scorer.
- Deployment is streamlined: models can be updated on individual nodes without restarting the cluster, or custom scorers trigger a rolling restart.
- The system leverages MLeap and MLflow for model management and utilizes a built-in TensorFlow-based model server on replica nodes.
- Monitoring is achieved by exposing Prometheus metrics for tracking latencies and error rates of the ML models.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a highly scalable, low-latency, and flexible framework for deploying and iterating on ML ranking models directly within the search engine infrastructure.
