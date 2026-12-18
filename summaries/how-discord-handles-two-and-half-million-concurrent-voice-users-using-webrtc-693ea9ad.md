---
title: "How Discord Handles Two and Half Million Concurrent Voice Users using WebRTC"
article: "how-discord-handles-two-and-half-million-concurrent-voice-users-using-webrtc-693ea9ad.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-handles-two-and-half-million-concurrent-voice-users-using-webrtc"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:17:13+00:00"
---

# Summary: How Discord Handles Two and Half Million Concurrent Voice Users using WebRTC

## Summary
Discord handles massive voice traffic, supporting up to 1000 concurrent speakers in a single group channel, primarily through a client-server architecture leveraging WebRTC. Key components include the Discord Gateway, Guilds server, and the specialized Discord Voice server, which utilizes a custom Selective Forwarding Unit (SFU). This robust system ensures seamless communication, prevents IP leaks, and allows for rapid failover mechanisms when servers crash or face DDoS attacks.

## Key points
- Communication is always multiparty, necessitating client-server networking over peer-to-peer for scalability.
- The client architecture supports Web, Standalone (Win/Mac/Linux), and Mobile (iOS/Android) platforms using WebRTC.
- Native apps utilize a custom C++ media engine built on WebRTC, allowing features like bypassing Windows auto-ducking and sending extra packet information.
- The backend relies on Elixir for its signaling servers (Gateway, Guilds, Voice).
- The Discord Voice server uses a homegrown C++ SFU to forward audio/video traffic and act as a bridge between native and browser applications.
- Connection setup involves the client connecting to a Gateway, then establishing a second WebSocket connection to the assigned Voice server.
- Failover procedures involve removing the failed server from `etcd` (service discovery), assigning a new server via the Guilds server, and notifying clients to reconnect.
- The custom implementation replaces standard DTLS/SRTP with faster Salsa20 encryption and implements silence detection for bandwidth savings.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a blueprint for building highly scalable, low-latency real-time communication systems capable of handling massive concurrent loads with built-in resilience and customization options.
