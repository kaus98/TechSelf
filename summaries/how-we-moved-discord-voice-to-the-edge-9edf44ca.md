---
title: "How We Moved Discord Voice to the Edge"
article: "how-we-moved-discord-voice-to-the-edge-9edf44ca.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-we-moved-discord-voice-to-the-edge"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:33:31+00:00"
---

# Summary: How We Moved Discord Voice to the Edge

## Summary
Discord migrated its voice and video traffic to Cloudflare's edge network, moving from a limited set of about 30 global data centers to over 300 Points of Presence (PoPs). This shift has resulted in significant quality improvements, with 70% of regions showing year-over-year gains, and Frankfurt seeing a 34% drop in ping averages and a 42% drop in packet loss. The migration required building new systems to handle Cloudflare's dynamic nature, including a specialized discovery service and adapting to host recycling, leading to a slower, more deliberate rollout process.

## Key points
- Migrated voice/video traffic to Cloudflare's edge network, which operates in over 300 cities compared to the previous 30+ hyperscaler regions.
- Initial tests showed that local PoPs could worsen mixed-region calls due to call hosting placement, necessitating a shift from pure coverage to smarter placement logic.
- The rollout process was influenced by peering analysis (e.g., in Rotterdam), ensuring Cloudflare had network headroom with major ISPs before traffic was shifted.
- A custom discovery service was built to handle hosts that dynamically appear and disappear on Cloudflare, storing registrations in Valkey.
- The initial deployment density of four workers per host was limited by NIC queue contention in US East, causing packet loss of 1.5–2%.
- The density was temporarily reduced to two workers per host as a fix, before being globally set to eight workers by late September.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how migrating to a distributed edge network requires deep architectural changes beyond simple traffic redirection, specifically around host lifecycle management and network path validation.
