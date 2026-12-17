---
title: "How Form3 stayed up through Google Cloud's London outage"
article: "how-form3-stayed-up-through-google-cloud-s-london-outage-22c40c6f.md"
source: "Cockroach Labs Blog"
url: "https://www.cockroachlabs.com/blog/form3-google-cloud-london-outage/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:23:18+00:00"
---

# Summary: How Form3 stayed up through Google Cloud's London outage

## Summary
On October 20, 2026, a power failure in Google Cloud's europe-west2-b zone caused a major outage lasting over six hours, affecting services like card payments and court hearings. Form3, an account-to-account payments platform, maintained its service availability during this incident, experiencing only a small latency spike. This resilience was achieved through a multi-cloud architecture built on CockroachDB, which allowed the system to self-heal automatically without human intervention.

## Key points
- The outage occurred in Google Cloud's europe-west2-b zone, running from 07:00 to after 13:00 London time.
- Form3's availability target is "five nines" (roughly five minutes of downtime per year).
- Form3 runs across AWS, Microsoft Azure, and Google Cloud, with a region in each cloud and three availability zones per region (nine zones total).
- A single logical CockroachDB cluster spans all nine zones, ensuring no single zone or cloud holds a majority of any range's replicas.
- When the GCP zone failed, the Raft consensus group maintained consistency, and the system rebalanced in under a minute.
- The only visible impact was a small latency spike caused by leaseholders moving to surviving replicas.
- The architecture allowed payments to flow as expected during the incident window with minimal customer impact.

## Why it matters
Software engineers and data practitioners should care because this demonstrates that a multi-cloud, distributed database architecture (like CockroachDB) can provide robust, automated resilience necessary to meet stringent availability SLAs during major cloud provider failures.
