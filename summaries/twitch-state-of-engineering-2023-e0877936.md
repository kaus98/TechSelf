---
title: "Twitch State of Engineering 2023"
article: "twitch-state-of-engineering-2023-e0877936.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:32:34+00:00"
---

# Summary: Twitch State of Engineering 2023

## Summary
Twitch's engineering teams build the infrastructure that supports its mission of empowering live interactive communities, handling over 2.5 million average active viewers and 1.3 trillion yearly minutes watched. Key systems include low-latency video distribution, event-driven services, and personalization ML, all working to ensure a seamless 24/7 experience. The outcome is a highly engaging platform where streamers and viewers can connect instantly and interact continuously.

## Key points
- **Video:** Operates one of the world's largest, low-latency live video distribution systems, involving global Edges and Origins.
- **Transcoding:** Converts incoming RTMP streams into HLS-compliant variations, recently prototyping an ASIC-based server achieving 10x scale.
- **Event Bus:** An internal platform publishing $\sim$1660 events per second to SNS, simplifying real-time event workflows.
- **EventSub:** Allows third-party apps to receive real-time notifications, primarily via webhooks, managed through DynamoDB.
- **API Gateway (Helix):** Powers the API used by over 25K third-party applications to integrate with features like Chat, Bits, and Drops.
- **Community Discovery ML:** Personalizes experiences across Twitch, including scheduling relevant streams based on time zone and UTC offset.
- **Community Insights:** Ingests over 10 million events per minute to power analytics like average viewers and follower counts.

## Why it matters
Software engineers and data practitioners should care because the architecture demonstrates complex, globally distributed, real-time systems design patterns (e.g., Replication Trees, Event-Driven Architecture) at massive scale.
