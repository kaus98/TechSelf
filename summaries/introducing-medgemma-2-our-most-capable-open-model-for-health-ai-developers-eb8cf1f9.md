---
title: "Introducing MedGemma 2: Our most capable open model for health AI developers"
article: "introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers-eb8cf1f9.md"
source: "Google Research Blog"
url: "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:38:51+00:00"
---

# Summary: Introducing MedGemma 2: Our most capable open model for health AI developers

## Summary
MedGemma 2, built on Gemma 4, is Google's most capable open model for health AI developers, offering native medical tool calling and grounding capabilities in two sizes: 26B MoE and E4B. It excels in complex workflows like accessing EHRs, generating clinical code, and citing sources, showing significant performance gains over Gemma 4 across various benchmarks. This model is available for deployment across diverse infrastructures, enabling developers to build sophisticated, real-world healthcare applications.

## Key points
- Built on Gemma 4, MedGemma 2 adds native medical tool calling and grounding.
- Available in two sizes: 26B MoE (4B active per token) and E4B.
- Capabilities include 2D imaging, clinical audio (via MedASR or native in E4B), text/FHIR records, and agentic tool calling.
- On MedAgentBench, MedGemma 2 improves relative accuracy over Gemma 4 by 6% (26B MoE) and 9% (E4B).
- On AgentEHR, E4B achieves over 2.5x the F1 score compared to Gemma 4.
- The 26B MoE size is suited for high-throughput servers (e.g., 80GB+ GPU).
- The E4B size is ideal for mobile/edge devices (e.g., 24GB GPU or mobile CPU/TPU).
- Deployment supports Hugging Face Transformers, vLLM, Ollama, Unsloth, llama.cpp, and MLX.

## Why it matters
Software engineers and data practitioners in health AI should care because MedGemma 2 provides a highly capable, flexible, and open foundation model ready to power complex, production-grade clinical applications across any infrastructure.
