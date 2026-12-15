---
title: "Cloudflare Cuts DNS Build Delay and Memory Use with Targeted Zone Builds"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/cloudflare-targeted-dns-builds/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Mark Silvester"
published: "2026-12-14"
fetched_at: "2026-12-15T11:06:07+00:00"
tags: ["cloudflare targeted dns builds", "Development", "Architecture & Design", "DevOps", "Infrastructure Optimisation", "Performance", "DNS"]
---

# Cloudflare Cuts DNS Build Delay and Memory Use with Targeted Zone Builds

_Original: https://www.infoq.com/news/2026/12/cloudflare-targeted-dns-builds/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Cloudflare Cuts DNS Build Delay and Memory Use with Targeted Zone Builds

[DevOps](https://www.infoq.com/Devops/)

[QCon AI Boston (July 8-9, 2027): The AI prototype worked. What happens in production?](https://boston.qcon.ai/?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qaiboston27 )

Dec 14, 2026 2 min read

by

- [Mark Silvester](https://www.infoq.com/profile/Mark-Silvester/)

#### Follow us on

Cloudflare has extended its DNS Zone Builder to handle some zone-setting changes without rebuilding the entire zone. A planner identifies which records or shared metadata need updating, and a unified scheduler combines queued work for the same zone. Cloudflare reported that peak working-set memory fell 85%, from 79 GiB to 12 GiB, while average use fell from 49 GiB to 7 GiB.

The Zone Builder prepares data for Cloudflare's authoritative DNS servers and writes it to [Quicksilver](https://blog.cloudflare.com/quicksilver-v2-evolution-of-a-globally-distributed-key-value-store-part-1/), its distributed key-value store. Cloudflare introduced [per-record builds in 2022](https://blog.cloudflare.com/dns-build-improvement/), but zone settings could still trigger a full rebuild. For example, enabling Universal SSL can change certificate authority authorisation (CAA) records at the zone apex without affecting records elsewhere in the zone.

In a [2 November engineering post](https://blog.cloudflare.com/dns-targeted-zone-builds/), Cloudflare engineer Alex Fattouche explained the bottleneck: "However, the number of events was never the real problem." The event producer now identifies changed fields and includes their old and new values when available. The planner uses that information to choose the smallest safe build. Before executing it, the Zone Builder re-reads current settings and publication state, since both may have changed while the event was queued.

The scheduler merges queued work for the same zone but tracks Kafka acknowledgements separately. Builds can finish out of order, but the committed offset advances only when all earlier messages on that partition have finished. A restart can therefore replay completed work. As Fattouche wrote, "We deliberately choose repeated work over losing a change."

Cloudflare tested targeted and full builds against the same database state and compared the keys covered by the targeted build byte for byte. A mirror processed production events but wrote to a separate Quicksilver environment, and a comparer sampled 20% of zones. Cloudflare rolled out the scheduler by zone name so that two schedulers would not write to the same shared metadata key.

In a 24-hour measurement, 92.95% of builds avoided a full rebuild, including existing record-only work and purges. Cloudflare estimated that full builds fell by about 40%. In a side-by-side comparison on the same events, the largest p99 delay spike fell from 14.6 minutes to 1.21 minutes. Later, shorter rebuild intervals and a smaller buffer for replica lag brought the median from about 7.7 to 3.3 seconds. Both measures stop at the Quicksilver write, before global distribution.

A [Hacker News discussion](https://news.ycombinator.com/item?id=50337558) raised the question of when memory savings justify the engineering effort. Cloudflare kept full builds because they reconstruct the desired state without knowing what changed and are cheap for small zones. For zones above a fixed record-count threshold, a full build cannot finish in memory, so the system rebuilds the apex, shared metadata and names identified by queued events instead.

## About the Author

#### **Mark Silvester**
