---
title: "How Discord Seamlessly Upgraded Millions of Users to 64-Bit Architecture"
article: "how-discord-seamlessly-upgraded-millions-of-users-to-64-bit-architecture-9725e2f0.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-seamlessly-upgraded-millions-of-users-to-64-bit-architecture"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:22:08+00:00"
---

# Summary: How Discord Seamlessly Upgraded Millions of Users to 64-Bit Architecture

## Summary
Discord successfully transitioned millions of users to a 64-bit architecture, moving beyond its initial 32-bit foundation to better support resource-intensive gaming environments. This migration was achieved by integrating smart logic into the existing updater, allowing clients to seamlessly adopt the 64-bit build upon updating. The outcome shows slightly increased memory usage, but significantly reduced crash rates and lower CPU utilization across the user base.

## Key points
- Discord started as a web app and was wrapped using Electron to gain desktop features like the In-Game Overlay.
- The move to 64-bit was necessary because 32-bit applications have a hard memory usage restriction, which can cause crashes when running alongside demanding games.
- The transition was implemented by adding architecture detection logic to the 32-bit client's updater.
- The process required disabling certain features, such as standard delta updates, to guarantee correct file migration during the transition.
- A version bump of +100 was applied to the 64-bit build to ensure it was always detected as "newer" by the 32-bit updater.
- Telemetry confirmed that 64-bit clients show lower crash rates and decreased CPU usage compared to 32-bit clients.
- The transition was rolled out to 100% of 64-bit Windows machines.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust, seamless architectural migration strategy using existing deployment pipelines. It provides a real-world case study on managing versioning conflicts and feature limitations during a major platform upgrade.
