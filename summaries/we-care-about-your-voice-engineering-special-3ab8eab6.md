---
title: "We Care About Your Voice (Engineering Special)"
article: "we-care-about-your-voice-engineering-special-3ab8eab6.md"
source: "Discord Engineering"
url: "https://discord.com/blog/we-care-about-your-voice-engineering-special"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:49:33+00:00"
---

# Summary: We Care About Your Voice (Engineering Special)

## Summary
Over the last four months, Discord engineers implemented significant backend voice chat infrastructure improvements using a three-pronged approach: creating a curator, leveling up the infrastructure, and enhancing client technology. These changes aim to make the voice experience smoother, reducing issues like robo voice and disconnects. The outcome is a more resilient and stable voice chat experience that users will likely not notice, allowing for seamless operation.

## Key points
- **Curator:** Detects and removes unhealthy servers by inspecting network data returned from servers.
- **Curator Functionality:** Allows for manual blacklisting of bad servers, providers, and regions by Discord engineers.
- **Draining Feature:** The curator enables servers to be marked as "draining," allowing current users to finish sessions before an update takes the server offline.
- **Infrastructure Leveling:** Improvements include adding more providers and data centers across most regions, increasing server capacity, and consolidating servers in some regions.
- **Failover Improvement:** The backend now has greater flexibility to seamlessly move users to healthier servers when issues arise with a provider or data center.
- **Client Technology:** The client is now more resilient to spotty internet, quickly resuming connections without losing voice traffic during network changes or short outages.

## Why it matters
Software engineers and data practitioners should care because this showcases robust, high-impact backend engineering practices (curation, redundancy, resilience) applied to a critical user-facing service. It demonstrates how subtle infrastructure improvements lead to massive perceived quality gains.
