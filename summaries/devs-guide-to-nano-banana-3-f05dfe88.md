---
title: "Devs guide to Nano Banana 3"
article: "devs-guide-to-nano-banana-3-f05dfe88.md"
source: "Google Cloud Developers & Practitioners Blog"
url: "https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:56:56+00:00"
---

# Summary: Devs guide to Nano Banana 3

## Summary
Nano Banana 3 is now available to developers in Gemini for business via the API, introducing production-focused controls for image generation and editing. Key features include generating high-resolution assets with transparent backgrounds, precise editing using binary masks, and outputting editable layered SVGs. These capabilities allow for complex workflows like multi-reference compositing and direct upscaling to 8K, enabling developers to build sophisticated AI-powered applications.

## Key points
- Available via the Interactions API, with existing `generateContent` integrations supporting `gemini-nano-banana-3`.
- Supports higher resolution and flexible dimensions, including generating images with transparent backgrounds.
- Offers precision editing via bounded binary masks, decomposing flat images into layers, and creating editable layered SVGs.
- Supports tool-grounded image generation using `interactions.GoogleSearch` for "web\_search" or "image\_search".
- Enables video-to-image generation by accepting YouTube URLs or Cloud Storage/local video URIs.
- Supports multi-reference image generation for consistent subjects across multiple input images.
- Image editing workflows include chat-based iterative refinement, mask-based editing (requiring opaque base images), and soft-mask editing.
- Direct upscaling is supported for "2K", "4K", or "8K", with options to save large outputs directly to Cloud Storage via `delivery`="uri".

## Why it matters
Software engineers and data practitioners should care because Nano Banana 3 provides the necessary production-grade controls to move beyond simple image generation into complex, controllable, and highly editable visual asset pipelines.
