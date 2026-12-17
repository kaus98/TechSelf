---
title: "Kinference Adds Policy-Driven Inference Control to Kubernetes"
article: "kinference-adds-policy-driven-inference-control-to-kubernetes-bc498681.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/kinference-kubernetes/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:43:06+00:00"
---

# Summary: Kinference Adds Policy-Driven Inference Control to Kubernetes

## Summary
Kinference, an open-source inference control plane from Buoyant, has reached general availability to address the need for unified, policy-driven control over self-hosted generative AI models on Kubernetes. It sits atop the vLLM inference engine, providing routing, load balancing, and policy enforcement for models running in private environments. Kinference allows clients to hit a single endpoint while intelligently mapping traffic across various vLLM instances, leading to significant performance gains in benchmarks. The platform achieves median time to first token reduction by 95% and median end-to-end latency reduction by 45% on a shared-prefix workload in testing.

## Key points
*   Kinference is an open-source inference control plane built on top of the vLLM inference engine.
*   It provides routing, load balancing, and policy-driven control for self-hosted inference on Kubernetes.
*   It allows clients to use a single OpenAI- and Anthropic-compatible endpoint to access a fleet of vLLM instances.
*   Key capabilities include load balancing aware of each worker's KV cache, a declarative policy language, semantic prompt classification, and cloud bursting.
*   Load balancing scores workers based on GPU queue depth, historical performance, and KV cache state.
*   Benchmarks showed a 95% median reduction in time to first token and 45% median reduction in end-to-end latency on a shared-prefix workload.
*   The platform is released under the Apache 2.0 license, with the latest version being v0.1.0-alpha.8.
*   Features like token rate limiting and semantic classification are listed as still in development.

## Why it matters
Software engineers and data practitioners building private AI infrastructure should care because Kinference offers a plug-and-play solution to manage diverse, competing AI workloads efficiently within Kubernetes. It solves the problem that standard Kubernetes load balancing ignores the unique state (KV cache) of individual inference replicas.
