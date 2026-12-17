---
title: "Shipyard: How We Built Slack’s Next-Generation EC2 Platform"
article: "shipyard-how-we-built-slack-s-next-generation-ec2-platform-11534a78.md"
source: "Slack Engineering"
url: "https://slack.engineering/shipyard-how-we-built-slacks-next-generation-ec2-platform/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:14:14+00:00"
---

# Summary: Shipyard: How We Built Slack’s Next-Generation EC2 Platform

## Summary
Shipyard is Slack's next-generation EC2 platform designed to bring modern deployment practices like immutability and progressive rollouts to EC2 instances, moving beyond the limitations of continuously updating long-lived instances. The platform supports multi-architecture (AMD64/ARM) and multi-OS environments, enabling fast, predictable provisioning through a layered image approach. This results in infrastructure that is consistently reliable, easily updated, and offers service-level deployment primitives with automated safety controls.

## Key points
- Treats infrastructure as deployable artifacts rather than endlessly mutable instances.
- Supports multiple CPU architectures (AMD64, ARM/Graviton) and OSs (Ubuntu, RHEL, Amazon Linux).
- Integrates with Gondola for metric-driven, progressive rollouts with automated safety halts/rollbacks.
- Uses a layered image approach built on a shared "golden" base image called `slack-zero`.
- Configuration is primarily applied during image baking and initial provisioning, rather than continuously via Chef jobs.
- Features Peekaboo, a new inventory system built on EventBridge, OpenSearch, and Lambda, for real-time fleet visibility.
- Instances are short-lived and automatically rotated to maintain immutability and security.
- Baking and provisioning are separated: baking handles heavy configuration, and provisioning handles lightweight, environment-specific setup.

## Why it matters
Software engineers and data practitioners should care because Shipyard provides the confidence to deploy infrastructure changes with the same safety and predictability expected from modern application delivery platforms. It allows teams to innovate safely while maintaining operational consistency across their EC2 workloads.
