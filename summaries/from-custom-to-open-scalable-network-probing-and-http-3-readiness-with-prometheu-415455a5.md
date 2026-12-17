---
title: "From Custom to Open: Scalable Network Probing and HTTP/3 Readiness with Prometheus"
article: "from-custom-to-open-scalable-network-probing-and-http-3-readiness-with-prometheu-415455a5.md"
source: "Slack Engineering"
url: "https://slack.engineering/from-custom-to-open-scalable-network-probing-and-http-3-readiness-with-prometheus/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:11:47+00:00"
---

# Summary: From Custom to Open: Scalable Network Probing and HTTP/3 Readiness with Prometheus

## Summary
Slack faced a critical observability gap when rolling out HTTP/3, as existing SaaS tools and the internal Prometheus Blackbox Exporter (BBE) lacked native QUIC probing capabilities. An intern, Sebastian Feliciano, solved this by open-sourcing QUIC support for BBE, utilizing the `quic-go` library. This effort resulted in a unified view of HTTP/1.1, HTTP/2, and HTTP/3 metrics in Grafana, enabling more reliable alerting and easier performance correlation.

## Key points
- Slack uses a hybrid network measurement approach combining commercial SaaS and custom internal tools.
- The shift to HTTP/3 (built on QUIC/UDP) broke existing monitoring tools that couldn't probe the new endpoints.
- The internal Prometheus Blackbox Exporter (BBE) lacked native support for QUIC.
- Sebastian Feliciano implemented and open-sourced QUIC support for BBE using `quic-go`.
- The implementation maintained BBE's existing configuration patterns for composability.
- An in-house system was architected to utilize the new upstream features before official merges.
- Operational improvements include a unified "single pane of glass" view in Grafana.
- Future work includes adding Server Name Indication (SNI) routing tests and end-to-end path visualization.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how proactive open-source contributions can solve critical, cutting-edge observability gaps for protocols like HTTP/3. It provides a blueprint for ensuring monitoring keeps pace with infrastructure migration.
