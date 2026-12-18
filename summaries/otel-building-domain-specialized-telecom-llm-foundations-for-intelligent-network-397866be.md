---
title: "OTel: Building Domain-Specialized Telecom LLM Foundations for Intelligent Networks"
article: "otel-building-domain-specialized-telecom-llm-foundations-for-intelligent-network-397866be.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2608.15436"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:07:38+00:00"
---

# Summary: OTel: Building Domain-Specialized Telecom LLM Foundations for Intelligent Networks

## Summary
Open Telco (OTel) is an open telecom AI resource providing a unified foundation for building domain-specialized LLMs, encompassing derived datasets and 30 full-parameter post-trained baselines. The resource was built from a source corpus of over 1.1 million raw training points, which were rigorously cleaned down to 326,767 high-confidence examples across four task-specific datasets. OTel fine-tuning significantly boosts performance across all model types, achieving 93.5% NDCG@10 for embedding retrieval, 0.952 MRR@10 for reranking, and 88.2% correctness for language models.

## Key points
- OTel provides four derived datasets: OTel-Embedding, -Reranker, -LLM, and -Safety.
- The source corpus includes data from 3GPP specifications, GSMA documents, O-RAN materials, IETF RFCs, and industry papers.
- A rigorous multi-stage cleaning pipeline reduced 1.1 million raw points to 326,767 high-confidence examples.
- OTel releases 30 full-parameter baselines across embedding (22M to 8B), rerankers (0.6B to 8B), and LLMs (270M to 32B).
- Fine-tuning improves embedding retrieval to 93.5% NDCG@10 and reranking to 0.952 MRR@10.
- The largest LLM baseline, OTel-LLM-27B-IT, achieves 88.2% correctness.
- The resource is released as a reproducible starting point, allowing community expansion.
- The community has already downloaded the models over 16 million times as of May 3, 2026.

## Why it matters
Software engineers and data practitioners working in the telecom domain should care because OTel provides the necessary unified training infrastructure to move beyond fragmented benchmarks and build robust, domain-specific AI systems directly.
