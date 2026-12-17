---
title: "How DeepL keeps closest-exit routing during maintenance with AWS Cloud WAN"
article: "how-deepl-keeps-closest-exit-routing-during-maintenance-with-aws-cloud-wan-9d9efbd0.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/how-deepl-keeps-closest-exit-routing-during-maintenance-with-aws-cloud-wan/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:21:18+00:00"
---

# Summary: How DeepL keeps closest-exit routing during maintenance with AWS Cloud WAN

## Summary
DeepL, a Language AI company with a global infrastructure across multiple AWS Regions, uses AWS Cloud WAN and Direct Connect to maintain low-latency, closest-exit routing even when a single link is undergoing maintenance. By applying an AS\_PATH prepend on the link being maintained, only the traffic for that specific Region is rerouted to another location, while all other Regions retain their local exit. This method avoids the convergence gap associated with route withdrawal, ensuring seamless traffic flow during maintenance.

## Key points
- DeepL operates across multiple AWS Regions (e.g., `eu-west-1`, `us-east-1`) connected via AWS Cloud WAN and a global Direct Connect gateway.
- In steady state, closest-exit behavior is achieved by default, with traffic exiting via the nearest Direct Connect location.
- Path selection on the Direct Connect gateway prioritizes the highest BGP local preference, while the core network edge prioritizes the shortest AS\_PATH.
- To drain a link, an on-premises AS\_PATH prepend on the affected link makes its path longer than peer paths learned across the core network.
- This targeted AS\_PATH prepend allows only the affected Region's core network edge to change its exit decision, preserving local exits for others.
- The process is completed by optionally lowering the BGP local preference on the affected link to encourage return traffic to other locations.
- The drain requires at least two prepends; DeepL uses five for added margin.
- The maintenance drain involves a 7-step process, including validating steady state and reversing the changes.

## Why it matters
Network architects and cloud platform teams operating hybrid connectivity at scale should care because this pattern allows for granular, per-Region traffic engineering during maintenance without impacting the routing decisions of other connected regions.
