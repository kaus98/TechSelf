---
title: "Cloudflare Cuts DNS Build Delay and Memory Use with Targeted Zone Builds"
article: "cloudflare-cuts-dns-build-delay-and-memory-use-with-targeted-zone-builds-e4b9aa8e.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/cloudflare-targeted-dns-builds/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:47:35+00:00"
---

# Summary: Cloudflare Cuts DNS Build Delay and Memory Use with Targeted Zone Builds

## Summary
Cloudflare has enhanced its DNS Zone Builder to perform targeted builds, updating only necessary records or shared metadata instead of rebuilding the entire zone. This optimization resulted in a significant reduction in resource consumption, with peak working-set memory dropping by 85% (from 79 GiB to 12 GiB) and average use decreasing from 49 GiB to 7 GiB. The system achieved this by using a planner to select the smallest safe build and a scheduler to merge queued work, leading to substantial performance gains.

## Key points
- The Zone Builder now handles zone-setting changes without a full zone rebuild.
- A planner identifies necessary updates (records or shared metadata) and a scheduler combines queued work for the same zone.
- Peak working-set memory fell by 85% (79 GiB $\rightarrow$ 12 GiB), and average memory fell from 49 GiB to 7 GiB.
- The system uses per-record builds (introduced in 2022) but now avoids full rebuilds for most zone settings.
- The event producer provides changed fields along with old and new values for the planner to use.
- 92.95% of builds avoided a full rebuild over a 24-hour measurement.
- The largest p99 build delay spike decreased from 14.6 minutes to 1.21 minutes.
- Full builds are retained for small zones or when targeted builds cannot finish in memory.

## Why it matters
Software engineers and data practitioners working with large-scale DNS infrastructure should care because this optimization drastically reduces memory footprint and build latency. It demonstrates a powerful pattern of targeted processing over monolithic rebuilds, which is highly applicable to distributed systems.
