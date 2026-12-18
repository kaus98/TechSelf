---
title: "Factorized MLLM Embeddings for Composed Image Retrieval"
article: "factorized-mllm-embeddings-for-composed-image-retrieval-d928a8fb.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.05193"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:00:39+00:00"
---

# Summary: Factorized MLLM Embeddings for Composed Image Retrieval

## Summary
FactEmbed addresses the underutilization of compositional understanding in Multimodal Large Language Models (MLLMs) for Composed Image Retrieval (CIR) by decoupling query comprehension from embedding generation. It introduces factorized latents that simulate intended visual modifications via an intermediate target imagination objective, encouraging semantic grounding before creating discriminative representations. The method optimizes a factor-level contrastive loss and distills representations into the MLLM's deeper layers, resulting in superior performance across CIR benchmarks.

## Key points
- **Method:** Introduces Factorized MLLM Embeddings (FactEmbed) to decouple compositional query comprehension from embedding generation.
- **Mechanism:** Employs a set of factorized latents that simulate intended visual modifications via an intermediate target imagination objective.
- **Supervision:** Uses a factor-level InfoNCE objective on the latents and distills representations into the MLLM's deeper attention layer.
- **Inference Efficiency:** Produces two representations in one forward pass: a global embedding from the `[EOS]` token and a reranking vector from mean-pooled latents.
- **Reranking:** Utilizes mean-pooled factorized latents to rerank short candidate lists, boosting precision while maintaining fast global recall.
- **CIR Goal:** Retrieves a target image ($I_t$) given a reference image ($I_r$) and a modification text ($T$).
- **Advantage over Direct Mapping:** Explicitly decomposes the query into factors, allowing the model to isolate modified vs. preserved visual attributes.

## Why it matters
Software engineers and data practitioners working on multimodal retrieval systems should care because FactEmbed provides a state-of-the-art, efficient framework for handling complex, compositional queries within MLLMs. It allows for both fast global retrieval and fine-grained reranking using a single forward pass.
