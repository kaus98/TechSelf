---
title: "Automating Kerberos Keytab Rotation at Uber"
article: "automating-kerberos-keytab-rotation-at-uber-19345e2c.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/automating-kerberos-keytab-rotation-at-uber/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:29:03+00:00"
---

# Summary: Automating Kerberos Keytab Rotation at Uber

## Summary
Uber automated the rotation of over 100,000 Kerberos keytabs across various critical systems using a custom solution built around its Secret Management Platform (SMP) and Keytab Distribution Pipeline (KDP). The primary challenges addressed were managing the scale and complexity of rotation across thousands of nodes, and preventing service disruption due to immediate key version (kvno) invalidation. The outcome is a robust, failure-domain-aware automation that safely orchestrates keytab rotation without human intervention, minimizing authentication failures during the transition.

## Key points
- The system manages over 100,000 Kerberos keytabs across tens of thousands of workloads.
- Keytabs are distributed using Uber's internal SMP, which tracks metadata and rotation policies (N days).
- KDP integrates with SMP, using a modified Kerberos Bridge to handle generation, rotation, and deletion requests.
- The Keytab Manager component resides alongside the Kerberos KDC and uploads the latest keytab to the Secret Store.
- During AS\_REQ rotation, safety is ensured by predicting TGT 1 remaining time via audit logs and fetching the new keytab every 30 seconds.
- During AP\_REQ rotation, the server keytab temporarily contains both the previous and current kvno to decrypt tickets during the transition phase.
- The automation logic is tailored based on KDP metadata identifying whether an application acts as a client, server, or both.
- Measures like minimizing the blast radius are taken, especially for single keytab principals running on thousands of nodes.

## Why it matters
Software engineers and data practitioners working with large-scale Kerberos deployments should care because this architecture provides a blueprint for achieving highly available, hands-off credential lifecycle management at massive scale.
