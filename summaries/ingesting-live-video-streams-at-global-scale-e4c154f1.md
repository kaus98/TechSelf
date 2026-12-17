---
title: "Ingesting Live Video Streams at Global Scale"
article: "ingesting-live-video-streams-at-global-scale-e4c154f1.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2022/04/26/ingesting-live-video-streams-at-global-scale/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:36:14+00:00"
---

# Summary: Ingesting Live Video Streams at Global Scale

## Summary
Twitch addressed the challenge of efficiently utilizing its global compute and networking resources to meet growing demand while reducing operational costs by replacing static routing with the proprietary Intelligest system. Intelligest intelligently distributes live video ingest traffic from Points of Presence (PoPs) to origins, achieving 100% compute resource utilization during peak times. Furthermore, by integrating real-time monitoring via Capacitor (compute) and The Well (network), the system can dynamically adapt routing decisions to handle unexpected traffic surges and origin failures.

## Key points
- Twitch operates nearly a hundred Points of Presence (PoPs) connected to a private backbone network, feeding streams to global origin data centers.
- The initial architecture used HAProxy statically routing streams to a single origin per PoP, leading to inefficient resource utilization due to cyclical traffic patterns.
- Intelligest replaces HAProxy, consisting of an Intelligest media proxy (data plane) in each PoP and an Intelligest Routing Service (IRS) controller in AWS.
- IRS makes routing decisions to maximize compute resource utilization, solving an optimization problem based on historical traffic demand.
- The initial solution was static, requiring offline optimization, which couldn't handle real-time fluctuations.
- Real-time routing was achieved by having IRS query Capacitor (monitoring compute resources) and The Well (monitoring backbone network status).
- IRS uses a randomized greedy algorithm for dynamic routing, enabling automatic failover to unaffected origins during failures.
- The architecture supports multiple media transport protocols (e.g., RTMP, WebRTC) via the media proxy.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a scalable, intelligent approach to dynamic resource allocation in large-scale distributed systems, moving beyond static configuration to real-time optimization and self-healing capabilities.
