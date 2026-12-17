---
title: "You’ve Got (Too Much) Mail: Behind the Scenes of the 3/25/26 Voice Outage"
article: "you-ve-got-too-much-mail-behind-the-scenes-of-the-3-25-26-voice-outage-cd2364db.md"
source: "Discord Engineering"
url: "https://discord.com/blog/behind-the-scenes-of-the-3-25-26-voice-outage"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:44:52+00:00"
---

# Summary: You’ve Got (Too Much) Mail: Behind the Scenes of the 3/25/26 Voice Outage

## Summary
Voice and video on Discord experienced major degradation from 12:13 PDT to 15:30 PDT due to a cascading outage triggered by a configuration update during a Kubernetes migration. This update caused 17% of session management servers to shut down simultaneously, overwhelming downstream systems like the gateway service and the voice syncers. The outcome was users being unable to join calls, experiencing connection issues, and a prolonged period of degraded service before recovery.

## Key points
- The outage began at 12:13 PDT and lasted until 15:30 PDT, resulting in users seeing an "Awaiting Endpoint" message.
- The root cause was an accidental configuration update during a Kubernetes migration for Elixir services.
- The update caused 17% of Discord's session management servers to shut down ungracefully.
- The session service uses GenServer processes and process monitors to track session health.
- The gateway service experienced memory spikes in the `us-east1-b` zone due to the flood of reconnection requests.
- The voice syncers service was overloaded by the mass session exits and subsequent reconnection attempts.
- The voice syncers service relies on an internal library called *Holster* for connection pooling, which introduced bottlenecks.
- The incident demonstrated how a load spike can propagate through multiple hops in a distributed system.

## Why it matters
Software engineers and data practitioners should care because this incident provides a real-world case study of cascading failure in distributed systems, highlighting the dangers of sudden load and the importance of resilient service design.
