---
title: "AmphionLive: An Open-Source Full-Duplex Voice Interaction Agent"
article: "amphionlive-an-open-source-full-duplex-voice-interaction-agent-4d3e8df4.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.13684"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:01:24+00:00"
---

# Summary: AmphionLive: An Open-Source Full-Duplex Voice Interaction Agent

## Summary
AmphionLive is an open-source, full-duplex voice interaction agent that pairs a fast, always-on frontend with an asynchronous backend LLM agent to handle real-time conversation and tool calls. The system processes interleaved speech and text, and the AmphionLive-1.0-9B model achieves low latency (1.00s turn-taking) while leading open models on tool use across various benchmarks. This release provides the dataset, models (1.7B, 4B, 9B), and an agent harness, enabling concurrent listening, speaking, and tool execution.

## Key points
- **Interaction Model:** Pairs a fast, always-on spoken frontend with an asynchronous backend LLM agent for real-time interaction.
- **Data Corpus:** **EmiliaDuplex** provides 55.8k generated hours of multilingual two-channel dialogue, noted as the first public corpus for interaction models with asynchronous delegation.
- **Model Suite:** **AmphionLive-1.0** includes 1.7B, 4B, and 9B models adapted from public text LLMs using lightweight single-node LoRA training.
- **Architecture:** Operates on an 80 ms parallel clock, allowing decisions (listen, speak, tool-call, yield) on any frame, unlike 1s-chunked models.
- **Performance (FDB v1.0):** AmphionLive-1.0-9B achieves 1.00s turn-taking latency with a 4.2% early cut-in rate.
- **Performance (FDB v3):** AmphionLive-1.0-9B leads open models in Tool-use Pass@1 at 52%.
- **Key Features:** Supports interleaved speech/text (code, identifiers, corrections) and concurrent execution of speaking, tool calling, and listening.
- **Open Release:** Provides the dataset, models, and an agent harness compatible with DeepSeek Harness, Pi, Claude Code, and Codex CLI.

## Why it matters
Software engineers and data practitioners working on conversational AI, agents, and real-time assistants should care because AmphionLive offers a complete, high-performing, and open-source stack ready for immediate integration into complex, low-latency applications.
