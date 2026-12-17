---
title: "Evolving our calendar assistant Reclaim to be AI-native without starting over"
article: "evolving-our-calendar-assistant-reclaim-to-be-ai-native-without-starting-over-f60d451f.md"
source: "Dropbox Tech Blog"
url: "https://dropbox.tech/machine-learning/evolving-calendar-assistant-reclaim-to-be-ai-native"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:06:13+00:00"
---

# Summary: Evolving our calendar assistant Reclaim to be AI-native without starting over

## Summary
Reclaim, the calendar assistant, evolved to be AI-native by building an agent platform that connects natural-language requests with existing scheduling logic without a full rebuild. This platform allows AI agents to interpret open-ended user goals and propose calendar changes, which are then routed through a consistent system of "Schedule Actions." The outcome is a unified experience where users can review proposed changes in Preview Mode before they are committed to the actual calendar.

## Key points
- Reclaim previously handled changes via direct user actions or automated background scheduling.
- The new AI path introduces agents that interpret natural language requests, which can be ambiguous (e.g., "make time for this tomorrow").
- The agent platform provides models with relevant calendar details and controlled access to Reclaim's features via a loop.
- All actors (user, automated scheduler, agent) rely on the same internal "Schedule Action" type for consistency.
- Preview Mode allows users to review AI-suggested changes in a temporary calendar view before they are finalized.
- The automated scheduler was reworked as a pure function to enable fast, repeatable calculations for Preview Mode.
- The system supports Model Context Protocol (MCP) both internally (agent loop) and externally (via Reclaim's MCP server).
- By owning the agent loop and tools, Dropbox can quickly adopt new model provider capabilities.

## Why it matters
Software engineers and data practitioners should care because this provides a scalable, non-fragmented framework for integrating advanced AI capabilities into existing, complex systems. It demonstrates how to evolve a product by layering AI intelligence on top of a robust, shared core logic.
