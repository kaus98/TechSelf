---
title: "Getting Started With Voice AI: Choosing Your Path on Twilio"
article: "getting-started-with-voice-ai-choosing-your-path-on-twilio-7ce341dd.md"
source: "Twilio Blog"
url: "https://www.twilio.com/en-us/blog/developers/tutorials/building-blocks/getting-started-voice-ai"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:14:40+00:00"
---

# Summary: Getting Started With Voice AI: Choosing Your Path on Twilio

## Summary
Twilio offers four primary entry points for building Voice AI agents: Agent Connect, Conversation Relay, Media Streams, and Elastic SIP Trunking. Developers must decide on model type (Cascaded vs. Speech-to-Speech), control level (offloaded vs. self-built orchestration), and whether they are building or buying the agent. These paths allow engineers to choose the right level of abstraction, ranging from full orchestration by Twilio to direct raw audio streaming, enabling the creation of real-time phone agents or interactive NPCs.

## Key points
- **Decision Factors:** Model Type (Cascaded vs. S2S), Control (Offload vs. Self-build), and Existing Stack (Build vs. Buy).
- **Cascaded Model:** Uses STT $\rightarrow$ LLM $\rightarrow$ TTS, allowing easy inspection and deterministic control.
- **Speech-to-Speech (S2S) Models:** Take audio in and produce audio out directly, potentially offering better turn-recognition but less intermediate control.
- **Twilio Agent Connect (TAC):** Recommended starting point; hosts an SDK between the LLM and Twilio, handling orchestration while keeping agent logic decoupled.
- **Conversation Relay:** Handles voice orchestration (STT, TTS, interruptions) while providing a clean, text-based WebSocket loop for custom LLM control.
- **Media Streams:** Provides raw, bidirectional audio over WebSockets, acting as a real-time audio pipe, ideal for direct S2S integration.
- **Elastic SIP Trunking:** Connects an existing AI platform directly to PSTN connectivity via SIP routing.

## Why it matters
Software engineers and data practitioners should care because these paths dictate the complexity of their initial setup and the level of control they maintain over the AI agent's conversation flow, allowing them to choose the fastest route to production.
