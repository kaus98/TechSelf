---
title: "Explore RTMS V2 - Zoom Developer Blog"
article: "explore-rtms-v2-zoom-developer-blog-49c3efc9.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/rtms-v2-release/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:06:42+00:00"
---

# Summary: Explore RTMS V2 - Zoom Developer Blog

## Summary
RTMS protocol version 2 (V2) introduces significant enhancements over the initial launch in June 2025, offering developers more control, stronger security, and greater customization for bringing live meeting and call content to users. Key features include optional payload encryption, the addition of SRT transport, and a more efficient protobuf wire format. These updates allow integrations to handle media delivery more reliably and securely, resulting in a more modular and configurable building experience.

## Key points
- **Optional Payload Encryption:** Media payloads can be encrypted before leaving the RTMS server, with key modes selectable (default per-media derived keys or direct master key).
- **SRT Transport:** SRT is now available as a transport option, ensuring stable media delivery across various network conditions.
- **Protobuf Wire Format:** Signaling, data handshake, and control/media messages can use protobuf instead of JSON, allowing for reduced payload size and faster parsing.
- **Per-User Video Subscriptions:** Setting `data_opt: 6` allows subscribing to individual participant video streams by `user_id`.
- **Globally Unique Event Codes:** Event codes now cover Meetings, Contact Center Voice, and Zoom Phone, providing precise event identification.
- **Upgrade Requirement 1:** Must send `protocol_version: 2` in signaling and data handshake requests.
- **Upgrade Requirement 2:** `server_urls` in the handshake response can return two comma-separated URLs (WSS or SRT) that must be parsed.
- **Upgrade Requirement 3:** V2 requires opening one WebSocket connection per media type (media\_type: 32 is no longer supported).

## Why it matters
Software engineers and data practitioners building integrations with Zoom should care because V2 provides the necessary tools to build robust, high-security, and highly customized applications that can adapt precisely to their specific use cases.
