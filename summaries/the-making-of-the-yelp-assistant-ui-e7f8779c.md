---
title: "The making of the Yelp Assistant UI"
article: "the-making-of-the-yelp-assistant-ui-e7f8779c.md"
source: "Yelp Engineering Blog"
url: "https://engineeringblog.yelp.com/2026/09/the-making-of-the-yelp-assistant-ui.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:25:51+00:00"
---

# Summary: The making of the Yelp Assistant UI

## Summary
Yelp Assistant, Yelp's first large-scale consumer-facing LLM use, guides users to submit high-quality project requests by asking clarifying questions before sending them to businesses. The development faced challenges due to evolving technology and the constraints of mobile deployment, leading the team to adopt a hybrid UI approach. This architecture combines native UI elements with a server-driven UI (SDUI) powered by Yelp's CHAOS framework, allowing for rapid iteration and a seamless user experience.

## Key points
- Yelp Assistant connects users with local professionals by asking questions until all necessary information is gathered.
- The initial version was built using SwiftUI for iOS, but the team moved toward a Server-Driven UI (SDUI) to mitigate deployment time costs.
- The solution utilizes Yelp's multi-platform CHAOS framework, which dictates what the client shows and what happens on interaction.
- A hybrid model was chosen, where the top bar and input bar are native-driven, while the chat content area is server-driven.
- The architecture separates view and data, allowing the client to fetch a view template that is later hydrated by conversation data.
- Conversation state is managed via `datasets`, where each entry is a `MessageEvent`.
- The chat loop is reactive and turn-based, involving optimistic updates upon user input.
- Key `MessageEvent` types include `user_message`, `typing_indicator`, `bot_message`, `link_message`, and `quick_replies`.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust pattern for building modern, rapidly evolving chat applications by combining the performance of native UI with the agility of SDUI. It provides a blueprint for managing complex, stateful, turn-based interactions.
