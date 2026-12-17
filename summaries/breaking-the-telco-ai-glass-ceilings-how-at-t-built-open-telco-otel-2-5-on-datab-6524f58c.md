---
title: "Breaking the Telco AI Glass Ceilings: How AT&T Built Open Telco (OTel) 2.5 on Databricks"
article: "breaking-the-telco-ai-glass-ceilings-how-at-t-built-open-telco-otel-2-5-on-datab-6524f58c.md"
source: "Databricks Engineering"
url: "https://www.databricks.com/blog/breaking-telco-ai-glass-ceilings-how-att-built-open-telco-25-databricks"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:37:35+00:00"
---

# Summary: Breaking the Telco AI Glass Ceilings: How AT&T Built Open Telco (OTel) 2.5 on Databricks

## Summary
AT&T developed Open Telco (OTel) 2.5, an open-sourced family of telecom foundation models, to overcome the limitations of generic AI models in the telco domain. The project processed over 3 trillion tokens of training data, incorporating synthetic and curated knowledge from standards bodies and operational traces. This effort, supported by Databricks, resulted in four core models (Embedding, Reranker, Decision, LLM) that are hardware- and software-agnostic, enabling industry-wide adoption.

## Key points
- OTel 2.5 includes four core models: OTel-2.5-Embedding-740M, OTel-2.5-Reranker-1B, OTel-2.5-Decision-26B-A4B, and OTel-2.5-LLM-30B.
- Training utilized over 3 trillion tokens processed from open and frontier models (e.g., Nemotron Ultra, Gemma4 31B).
- The approach leveraged Databricks' platform, featuring Unity Gateway for governed access and cost visibility across multiple providers.
- Data sources included specialized telecom knowledge (3GPP, ETSI, etc.), operational network traces, and generic datasets.
- Training was executed on serverless AI Runtime GPUs across various clouds (Azure, AWS) and on-premises hardware.
- The platform allows researchers to use their own code and container images, scaling from single to 64+ GPUs by changing a single configuration setting.
- Unity Catalog governs the training data, container image, and every model output, ensuring lineage and observability.

## Why it matters
Software engineers and data practitioners should care because OTel 2.5 provides a pre-built, open-source, and highly governed solution for domain-specific AI in telecommunications. This allows teams to build reliable, context-aware AI agents without being locked into a single vendor's stack.
