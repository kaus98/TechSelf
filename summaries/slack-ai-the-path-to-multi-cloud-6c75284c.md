---
title: "Slack AI: The Path to Multi-Cloud"
article: "slack-ai-the-path-to-multi-cloud-6c75284c.md"
source: "Slack Engineering"
url: "https://slack.engineering/slack-ai-the-path-to-multi-cloud/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:15:42+00:00"
---

# Summary: Slack AI: The Path to Multi-Cloud

## Summary
Slack evolved its LLM serving infrastructure from a basic SageMaker setup to a sophisticated multi-cloud architecture across three phases to meet enterprise demands for security, reliability, and performance. The journey involved migrating from fixed infrastructure to utilizing Amazon Bedrock's Provisioned Throughput (PT) for consistency, and finally adopting a Hybrid Routing strategy combining PT with On-Demand (OD) capacity. This culminated in a resilient system capable of handling variable workloads while maintaining high quality, resulting in zero customer-facing incidents during the transition.

## Key points
- **Phase 1 (SageMaker):** Initial deployment used SageMaker VPCs for zero-knowledge environments, facing overhead from scaling latency, GPU scarcity (A100/H100), and over-provisioning.
- **Phase 2 (Bedrock PT):** Migrated to Bedrock for operational simplicity and immediate model access, using Provisioned Throughput (MUs) for deterministic performance.
- **Zero-Incident Migration:** Achieved by mapping required Model Units (MUs) via load testing and using gradual traffic shifts via feature flags.
- **Phase 2 Hurdles:** Provisioned Throughput led to over-provisioning for global peaks and commitment lock-in, slowing model upgrades.
- **Phase 3 (Bedrock OD):** Introduced On-Demand capacity to solve the idle capacity problem and regain architectural agility for faster model iteration.
- **Hybrid Strategy:** Combined high-volume, latency-sensitive features on PT with bursty workloads on OD, utilizing a "Spillover Pattern."
- **Resilience Engineering:** Implemented a model hierarchy abstraction layer to automatically reroute requests away from degraded models in real-time.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a mature, phased approach to productionizing LLMs, moving beyond simple model deployment to solving complex operational challenges like capacity management and feature velocity.
