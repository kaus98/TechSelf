---
title: "Advancing Generative Recommendation Inference: our collaboration with NVIDIA on TensorRT LLM"
article: "advancing-generative-recommendation-inference-our-collaboration-with-nvidia-on-t-95b3a5ae.md"
source: "Spotify Engineering"
url: "https://engineering.atspotify.com/2026/10/advancing-generative-recommendation-inference-our-collaboration-with-nvidia-on-tensorrt-llm/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:04:29+00:00"
---

# Summary: Advancing Generative Recommendation Inference: our collaboration with NVIDIA on TensorRT LLM

## Summary
Spotify is advancing its personalized recommendations by shifting to real-time, LLM-powered inference across multiple user surfaces, presenting unique engineering challenges. Key methods explored include Beam Search, Candidate Scoring, and the highly successful Soft Token personalization approach. The collaboration with NVIDIA focused on integrating these features into TensorRT LLM, resulting in significant performance uplifts. These enhancements delivered material cost reductions, achieving up to 54% for beam search workloads and up to 7% for scoring workloads on the 1.7B Qwen3 variant.

## Key points
*   **Beam Search:** Used for candidate generation, initially deployed via vLLM, but suffered from CPU-side bottlenecks due to its implementation outside the core GPU engine.
*   **Candidate Scoring:** Achieved efficiently using SGLang via a candidate masking technique, allowing multiple candidates to be scored in a single request.
*
