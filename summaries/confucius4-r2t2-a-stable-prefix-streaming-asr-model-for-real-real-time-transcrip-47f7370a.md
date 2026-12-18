---
title: "Confucius4-R2T2: A Stable-Prefix Streaming ASR Model for Real Real-Time Transcription"
article: "confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.06043"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:56:07+00:00"
---

# Summary: Confucius4-R2T2: A Stable-Prefix Streaming ASR Model for Real Real-Time Transcription

## Summary
Confucius4-R2T2 is a stable-prefix streaming ASR model designed to ensure that once a token is emitted, it is never revised, thereby eliminating output instability (flicker) in real-time transcription. The model was trained by post-training Qwen3-ASR-1.7B on 1,500 hours of Chinese and English audio while freezing the audio encoder. The key innovation is the Longest Stable Prefix (LSP) concept, which allows conversion from a full-context model to a stable-prefix streaming one without architectural changes. The outcome is a model that achieves near full-context accuracy and low latency while guaranteeing stable text output.

## Key points
- **Model:** Confucius4-R2T2, a stable-prefix streaming ASR model.
- **Training:** Post-training Qwen3-ASR-1.7B on 1,500 hours of Chinese and English audio.
- **Architecture:** Retains the pre-trained audio encoder and its bidirectional processing (not causalized or masked).
- **Novel Concept:** Longest Stable Prefix (LSP), which is proven to be monotone, consistent with full-audio output, and maximal among earlier outputs.
- **Method:** LSP learning, a two-stage training recipe that converts a full-context model to a stable-prefix streaming model using LSP labels.
- **Properties:** The stability is purely behavioral and orthogonal to accuracy and latency.
- **Performance:** Achieves state-of-the-art recognition accuracy (approaching full-context quality) and low latency.
- **Configurability:** Supports configurable chunk sizes from 80 ms to 2 s without retraining.

## Why it matters
Software engineers and data practitioners building real-time voice agents, live captioning systems, or machine translation pipelines should care because this model provides a practical path to achieving guaranteed output stability alongside high accuracy and low latency.
