---
title: "Osprey: Open Sourcing our Rule Engine"
article: "osprey-open-sourcing-our-rule-engine-903f783d.md"
source: "Discord Engineering"
url: "https://discord.com/blog/osprey-open-sourcing-our-rule-engine"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:59:38+00:00"
---

# Summary: Osprey: Open Sourcing our Rule Engine

## Summary
Osprey is an open-sourced safety rules engine developed by Discord in partnership with ROOST and internet.dev, designed to allow teams to investigate real-time platform activities and deploy dynamic rules with minimal engineering overhead. It processes actions through rules written in SML, utilizing UDFs, Features, and Effects, and outputs results to an Apache Druid cluster. This enables rapid threat response and provides a unified investigation workflow via the Osprey UI.

## Key points
- **Core Functionality:** Ingests Actions (via GRPC or Message Queue) and runs them through Rules written in SML, expandable with UDFs.
- **Data Components:** Actions are the input events; Features are global variables (like `UserId`); Entities are persistent units (like Users) that can have Effects applied to them.
- **Rule Language (SML):** Based on Python, it allows for simple yet powerful rule definitions with static validation capabilities.
- **System Architecture:** Comprises an Osprey Coordinator managing a fleet of Rules Workers, which use ETCD to distribute rules.
- **Output & Investigation:** Results are sent to Output Sinks, notably publishing to a Kafka queue feeding the Apache Druid cluster.
- **Osprey UI:** Provides a real-time platform for querying trends, viewing event streams, and deep-diving into Entities and their associated Effects.
- **Adaptability:** Supports a continuous feedback loop where investigation insights directly inform new rules.

## Why it matters
Software engineers and data practitioners building platform safety, moderation, or fraud detection systems should care because Osprey provides a battle-tested, open-source framework to rapidly build, deploy, and iterate on real-time threat detection logic.
