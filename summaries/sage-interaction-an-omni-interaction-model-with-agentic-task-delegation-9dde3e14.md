---
title: "Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation"
article: "sage-interaction-an-omni-interaction-model-with-agentic-task-delegation-9dde3e14.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.02084"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:15:26+00:00"
---

# Summary: Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation

## Summary
Sage-Interaction is an omni interaction model that integrates full-duplex communication with agentic task delegation via asynchronous background execution. It was trained using a role-playing multi-agent system and an asymmetric audio-video objective, achieving a state-of-the-art aggregate score of 80.73 on FD-Bench V1.5 with a 1.29-second turn-taking latency. This model excels in real-time interaction and task delegation, demonstrating strong performance on streaming video understanding as well.

## Key points
- Combines full-duplex communication with agentic task delegation through asynchronous background execution.
- Trained using a role-playing multi-agent system grounded in real-world scenarios (e.g., travel planning, scientific calculation).
- Introduces an asymmetric objective for audio-video supervision to account for denser audio and sparser video signals.
- Achieves an aggregate score of 80.73 on FD-Bench V1.5 for full-duplex audio evaluations.
- Exhibits a turn-taking latency of 1.29 seconds on FD-Bench V1.
- Achieves state-of-the-art delegation F1 on Daily Delegation with a 1.02-second time-to-speech latency.
- The inference system uses a coordinated frontend-backend architecture for real-time interaction and task offloading.
- Training data includes 51.2k duplex audio instances and 877.2k video annotation instances.

## Why it matters
Software engineers and data practitioners working on next-generation conversational AI should care because Sage-Interaction provides a state-of-the-art, open-source framework for building assistants capable of handling complex, long-running tasks without sacrificing real-time responsiveness.
