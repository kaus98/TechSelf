---
title: "OmniFlatten: An End-to-end GPT Model for Seamless Voice Conversation"
article: "omniflatten-an-end-to-end-gpt-model-for-seamless-voice-conversation-f2a69435.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2410.17799"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:07:03+00:00"
---

# Summary: OmniFlatten: An End-to-end GPT Model for Seamless Voice Conversation

## Summary
OmniFlatten is a novel End-to-End GPT-based model designed for seamless, low-latency full-duplex spoken conversation. It achieves this capability through a multi-stage progressive post-training scheme that adapts a text LLM backbone without architectural modification. The training involves modality alignment, half-duplex dialogue learning, and full-duplex dialogue learning, all unified by a data flattening operation. The outcome demonstrates that OmniFlatten generates dialogues with reasonable quality, showing improvements in modality alignment and full-duplex capabilities.

## Key points
- **OmniFlatten:** A novel End-to-End GPT-based model for full-duplex conversation.
- **Architecture:** Adapts a text LLM backbone without structural modifications or computationally intensive pre-training.
- **Training Scheme:** Multi-stage progressive post-training:
    1. Modality alignment (via ASR and TTS tasks).
    2. Half-duplex dialogue learning.
    3. Full-duplex dialogue learning.
- **Data Standardization:** A "flattening operation" unifies training across different modalities and tasks.
- **Full-Duplex Training:** Utilizes three streams of data (User speech/text, Assistant speech/text) segmented and flattened into a single sequence.
- **Half-Duplex Training:** Uses four streams (User speech/text in Turn N-1, Assistant speech/text in Turn N) flattened by speaker turns.
- **Evaluation:** Dialogue quality is evaluated using high-performing LLMs, alongside turn-taking performance and run-time efficiency.

## Why it matters
Software engineers and data practitioners working on conversational AI should care because OmniFlatten provides a simple, efficient, and high-performing framework for building natural, low-latency full-duplex dialogue systems directly on top of existing GPT models.
