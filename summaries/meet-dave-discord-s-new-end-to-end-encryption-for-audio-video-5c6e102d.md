---
title: "Meet DAVE: Discord’s New End-to-End Encryption for Audio & Video"
article: "meet-dave-discord-s-new-end-to-end-encryption-for-audio-video-5c6e102d.md"
source: "Discord Engineering"
url: "https://discord.com/blog/meet-dave-e2ee-for-audio-video"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:50:50+00:00"
---

# Summary: Meet DAVE: Discord’s New End-to-End Encryption for Audio & Video

## Summary
Discord is launching DAVE, its new end-to-end encryption (E2EE) protocol for audio and video calls, beginning with DMs, Group DMs, voice channels, and Go Live streams. The DAVE protocol ensures that only participants can access the media content, as Discord itself never knows the media encryption keys. This implementation leverages WebRTC encoded transforms and Messaging Layer Security (MLS) for scalable, private conversations, aiming for a low initial time-to-media of a few hundred milliseconds.

## Key points
- DAVE protocol is released via a whitepaper and open-source library for transparency.
- The protocol was audited by Trail of Bits for both design and implementation.
- E2EE A/V keys are unique per call and per group within a call, changing when members join or leave.
- DAVE utilizes WebRTC encoded transform API with a codec-aware send-side transform.
- Key exchange is managed using Messaging Layer Security (MLS) for group-based key updates.
- Call state is verified using an "epoch authenticator," displayed as a Voice/Stream Privacy Code.
- Identity verification uses ECDSA P256 key pairs, allowing for out-of-band verification via a Verification Code.
- The protocol is designed to be compatible with existing Discord safety features, though messages remain unencrypted.

## Why it matters
Software engineers and data practitioners should care because DAVE provides a robust, auditable, and scalable blueprint for implementing E2EE for real-time media streams. It offers a high-performance solution that balances strong privacy guarantees with seamless user experience.
