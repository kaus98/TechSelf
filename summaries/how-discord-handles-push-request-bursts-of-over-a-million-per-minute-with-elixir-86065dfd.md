---
title: "How Discord handles push request bursts of over a million per minute with Elixir’s GenStage"
article: "how-discord-handles-push-request-bursts-of-over-a-million-per-minute-with-elixir-86065dfd.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-handles-push-request-bursts-of-over-a-million-per-minute-with-elixirs-genstage"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:16:58+00:00"
---

# Summary: How Discord handles push request bursts of over a million per minute with Elixir’s GenStage

## Summary
Discord's push notification system faced significant slowdowns and halts due to burst notifications, particularly after reaching over 25,000 concurrent users. The bottleneck was identified as sending requests to Google's Firebase Cloud Messaging via XMPP, which limits pending requests to 100 per connection. By implementing two GenStage features—back-pressure and load-shedding—across two stages (Push Collector and Pusher), Discord successfully managed these bursts, resulting in a doubling of pushes per second during testing.

## Key points
- The system bottleneck was sending push requests to Firebase Cloud Messaging via XMPP, which limits pending requests to 100 per connection.
- The architecture uses two GenStage stages: the Push Collector (producer) and the Pusher (consumer).
- **Back-pressure** is implemented via GenStage's demand functionality, ensuring the Pusher only requests the maximum number of requests it can handle from the Push Collector.
- **Load-shedding** is handled by specifying a `buffer_size` in the Push Collector; when the buffer fills, the Collector sheds incoming requests.
- The system successfully handled a real incident where pushes per second more than doubled, with the buffer peaking and shedding requests around the 17:50:00 mark.
- The implementation ensures that the Pusher never demands too much, and the Push Collector never sends a request unless asked for.

## Why it matters
Software engineers and data practitioners working on high-throughput, event-driven systems should care because GenStage provides built-in, robust mechanisms (back-pressure and load-shedding) to prevent system overload during traffic bursts.
