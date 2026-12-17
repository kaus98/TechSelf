---
title: "Llamafile v0.8.14: a new UI, performance gains, and more – Mozilla Hacks - the Web developer blog"
article: "llamafile-v0-8-14-a-new-ui-performance-gains-and-more-mozilla-hacks-the-web-deve-103b749c.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2024/10/llamafile-v0-8-14-a-new-ui-performance-gains-and-more/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:46:41+00:00"
---

# Summary: Llamafile v0.8.14: a new UI, performance gains, and more – Mozilla Hacks - the Web developer blog

## Summary
Llamafile v0.8.14 introduces a new, colorful command-line chat interface that provides a simpler experience than the previous web-based UI. Key improvements include the faster *Llamafiler* API server (with embeddings running three times faster) and significant performance boosts across various hardware. These updates make Llamafile one of the fastest ways to run complex local AI applications, supporting models up to 405 billion parameters.

## Key points
- **New UI:** A colorful, fast, and simple command-line chat interface is now the default upon launching a Llamafile.
- **Llamafiler:** A new, reliable, and faster OpenAI-compatible API server is being built, with the embeddings endpoint already shipped.
- **Performance Gains:** Pre-fill speed saw dramatic improvements, such as Intel Core i9 going from 100 to 400 tokens/second (4x).
- **Model Support:** Support has been added for dozens of new models, including Llama 3.2 1B/3B and the "frontier model" Llama 3.1 405B.
- **Whisperfile:** A new executable, Whisperfile, turns whisper.cpp into a multi-platform tool for easy speech-to-text conversion.
- **API Status:** Llamafiler is set to become the default API server once the completions endpoint is complete.

## Why it matters
Software engineers and data practitioners should care because these updates provide a faster, more streamlined, and more capable foundation for building sophisticated local AI applications.
