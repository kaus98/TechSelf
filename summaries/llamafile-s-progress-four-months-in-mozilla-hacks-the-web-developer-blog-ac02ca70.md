---
title: "Llamafile’s progress, four months in – Mozilla Hacks - the Web developer blog"
article: "llamafile-s-progress-four-months-in-mozilla-hacks-the-web-developer-blog-ac02ca70.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2024/04/llamafiles-progress-four-months-in/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:46:32+00:00"
---

# Summary: Llamafile’s progress, four months in – Mozilla Hacks - the Web developer blog

## Summary
Llamafile has seen significant progress over four months, becoming one of Mozilla's top three most-favorited GitHub repositories and offering the easiest and fastest way to run open LLMs on personal hardware. The v0.8 release introduced support for the latest models and major performance boosts, including a 10x improvement in prompt evaluation speed via new matrix multiplication kernels. Key advancements include the introduction of tinyBLAS for seamless NVIDIA and AMD GPU support, substantial CPU optimizations, and enhanced compatibility with the latest open models.

## Key points
- **tinyBLAS:** A new, efficient linear algebra library that simplifies NVIDIA acceleration (no CUDA install needed on Windows) and adds full support for AMD GPUs.
- **CPU Performance:** 84 new matrix multiplication kernels increased prompt evaluation performance by 10x compared to the previous release.
- **Raspberry Pi Optimization:** Llamafile is optimized for the Raspberry Pi 5, achieving prompt evaluation speeds of up to 80 tokens/sec for models like Rocket-3B.
- **Model Support:** Supports the very latest models, including Meta's LLaMA 3 (8B-Instruct and 70B-Instruct), Grok, Mixtral 8x22B, and Command-R.
- **Ease of Use:** Users can now create their own llamafiles with a single command: `llamafile-convert [model.gguf]`.
- **API Server:** Inherits OpenAI-compatible API endpoints from llama.cpp, allowing open models to be a drop-in replacement for OpenAI.
- **Ecosystem Integration:** Has been adopted by projects like Open Interpreter, and support has been added to LangChain and LlamaIndex.

## Why it matters
Software engineers and data practitioners should care because llamafile provides a highly optimized, open-source, and hardware-agnostic platform to run state-of-the-art LLMs locally. This allows developers to easily build applications that leverage private, fast, and accessible AI models without relying solely on cloud APIs.
