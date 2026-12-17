---
title: "How Google Duplex evolved to also call businesses for you in Gemini"
article: "how-google-duplex-evolved-to-also-call-businesses-for-you-in-gemini-064d8fb5.md"
source: "Google Research Blog"
url: "https://research.google/blog/how-google-duplex-evolved-to-also-call-businesses-for-you-in-gemini/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:23:49+00:00"
---

# Summary: How Google Duplex evolved to also call businesses for you in Gemini

## Summary
Google Duplex, which pioneered natural voice conversations with local businesses in 2018, has evolved into a unified conversational infrastructure powered by Gemini and integrated into Tasks in Gemini. The system has progressed from narrow, task-specific models to handling unbounded, multi-constraint requests across various Google products. This evolution allows Duplex to autonomously call businesses for users, handling real-world chores like making reservations, and is now supporting comprehensive workflows within the Gemini App.

## Key points
- Duplex was initially introduced in 2018 to handle natural voice conversations with local businesses.
- The architecture evolved through three eras: Pre-LLM closed-domain models, Early generative/hybrid stacks (using LaMDA in 2022), and the current unified stack using Gemini.
- Key capabilities include automatically verifying merchant info (used over one trillion times in Search/Maps).
- Features rolled out include Pixel Call Assist, Call Screen, and Hold for Me across Pixel generations.
- The system handles complex tasks by prompting with free-text descriptions, enabling generalization to new verticals.
- Technical hurdles addressed include pragmatic grounding for real-world intent and achieving sub-second latency in noisy acoustic setups.
- Duplex ensures businesses remain in control, allowing opt-out via settings or verbal command.
- Tasks in Gemini now supports workflows like analyzing utility bills and processing transactions via the Agent Payments Protocol using Gemini 4 models.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a mature, scalable pattern for integrating frontier LLMs (Gemini) into low-latency, real-world telephony tasks. It provides a blueprint for building agentic systems that move beyond simple Q&A to complex, goal-directed interactions.
