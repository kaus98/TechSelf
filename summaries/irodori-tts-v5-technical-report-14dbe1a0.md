---
title: "Irodori-TTS v5 Technical Report"
article: "irodori-tts-v5-technical-report-14dbe1a0.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.20156"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:04:36+00:00"
---

# Summary: Irodori-TTS v5 Technical Report

## Summary
Irodori-TTS v5 is an open Japanese text-to-speech model built on a diffusion transformer trained with flow matching, generating continuous latents from an audio VAE. This single model supports zero-shot voice cloning (up to 120 seconds), voice design from free-form descriptions, style control, in-text tags, and recording continuation. On the Joyo Kanji Yomi Benchmark: Parakeet Edition, it achieved a reading accuracy of 95.1% without reference audio, and its four-step distilled version maintains high accuracy and speaker similarity.

## Key points
- The model uses a diffusion transformer (DiT) trained with flow matching to generate continuous audio-VAE latents.
- It supports five conditions: Text, Speaker Reference audio, Voice caption (design), Style caption (delivery), and Preceding audio (continuation).
- The audio VAE is a variant of Semantic-DACVAE-Japanese-32dim, reducing latent dimensions to 32 per frame.
- The DiT attends jointly to all encoded conditions, allowing for flexible control masking.
- A Duration Predictor estimates the output length from the text, handling variable-length utterances up to 60 seconds.
- Two types of tags are supported: free-form tags (e.g., \[soft breathy giggle\]) and scoped tags (e.g., \<slow\>).
- A MeanFlow-distilled model allows for fast four-step generation without classifier-free guidance.
- The model resolves context-dependent kanji readings internally, requiring no phonemizer.

## Why it matters
Software engineers and data practitioners working with Japanese TTS can leverage Irodori-TTS v5 for high-quality, expressive speech generation with minimal setup. Its comprehensive control mechanisms and high benchmark performance make it a powerful, versatile open-source tool.
