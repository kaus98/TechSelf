---
title: "Experimenting with local alt text generation in Firefox Nightly – Mozilla Hacks - the Web developer blog"
article: "experimenting-with-local-alt-text-generation-in-firefox-nightly-mozilla-hacks-th-2539fb90.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2024/05/experimenting-with-local-alt-text-generation-in-firefox-nightly/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:06:24+00:00"
---

# Summary: Experimenting with local alt text generation in Firefox Nightly – Mozilla Hacks - the Web developer blog

## Summary
Firefox 130 will introduce an experimental feature to automatically generate alt-text for images using a fully private, on-device AI model, initially within the built-in PDF editor. The implementation leverages small, Transformer-based models (like a Distilled GPT-2 combined with a ViT encoder) that are compact enough to run efficiently on consumer hardware. The outcome is the potential to provide users with better image accessibility without sending sensitive data to a remote server, offering significant privacy and resource efficiency benefits.

## Key points
- Firefox 130 will feature experimental local alt-text generation within the PDF editor, aiming for general browsing availability.
- The feature uses compact, Transformer-based models (e.g., 182M parameter model) for on-device image analysis.
- Models like BLIP or ViT trained on COCO/Flickr30k are used, often combined with a text decoder like GPT-2.
- The implementation utilizes the ONNX runtime and the Transformers.js library within Firefox Nightly.
- A custom model caching layer is implemented to serve models from internal servers and store them in IndexedDB within an isolated web worker.
- The architecture extends Firefox Translations, running inference in a separate process for stability.
- The chosen model is a fine-tuned ViT + DistilGPT-2 combination, derived from an existing popular model.
- Running inference locally provides benefits like privacy (no data sent to the server) and resource efficiency.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a practical, privacy-preserving approach to deploying sophisticated AI inference directly in the browser. It provides a blueprint for integrating custom, efficient ML models into web applications.
