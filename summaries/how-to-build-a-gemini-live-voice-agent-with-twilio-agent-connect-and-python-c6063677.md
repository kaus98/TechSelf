---
title: "How to Build a Gemini Live Voice Agent with Twilio Agent Connect and Python"
article: "how-to-build-a-gemini-live-voice-agent-with-twilio-agent-connect-and-python-c6063677.md"
source: "Twilio Blog"
url: "https://www.twilio.com/en-us/blog/developers/tutorials/build-gemini-live-voice-agent-twilio-connect-python"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:28:17+00:00"
---

# Summary: How to Build a Gemini Live Voice Agent with Twilio Agent Connect and Python

## Summary
This tutorial details building a Python-based Gemini Live Voice Agent using Twilio Agent Connect, resulting in an inbound appointment concierge for the fictional Northstar Service Center. The system achieves full-duplex audio, barge-in support, and integrates Python tools to check and book appointments. The key outcome is a seamless, low-latency voice experience where the agent can naturally handle caller interruptions and execute business logic.

## Key points
- The agent is powered by Gemini 3.8 Live and connects via a custom Twilio Agent Connect provider.
- Full-duplex audio is managed by converting phone audio (8 kHz $\mu$-law) to Gemini input (16 kHz PCM) and Gemini output (24 kHz PCM) back to Twilio (8 kHz $\mu$-law).
- Barge-in support is implemented by resetting the outgoing audio state and sending a Twilio `clear` event when Gemini detects an interruption.
- Python tools (`check_appointment_availability`, `book_demo_appointment`) are exposed to Gemini via the `@function_tool` decorator.
- The architecture involves Twilio Agent Connect as the channel layer and the custom provider as the audio/logic adapter.
- The system provides a live web dashboard tracking transcripts, tool activity, and call state.
- Audio conversion is handled statefully in `TwilioGeminiAudioBridge` to prevent audio artifacts like clicks and gaps.

## Why it matters
Software engineers and data practitioners should care because this provides a robust, production-ready blueprint for deploying high-quality, interactive voice AI agents without needing to manage raw audio streams manually.
