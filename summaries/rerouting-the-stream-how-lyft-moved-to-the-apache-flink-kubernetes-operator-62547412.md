---
title: "Rerouting the Stream: How Lyft Moved to the Apache Flink Kubernetes Operator"
article: "rerouting-the-stream-how-lyft-moved-to-the-apache-flink-kubernetes-operator-62547412.md"
source: "Lyft Engineering"
url: "https://eng.lyft.com/rerouting-the-stream-how-lyft-moved-to-the-apache-flink-operator-36f20246d250?source=rss----25cd379abb8---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:07:38+00:00"
---

# Summary: Rerouting the Stream: How Lyft Moved to the Apache Flink Kubernetes Operator

## Summary
Lyft migrated its entire streaming fleet from its internally developed Flink Kubernetes operator to the open-source Apache Flink Kubernetes operator to address technical debt, feature gaps, and dependency issues. The migration was achieved incrementally by translating existing `FlinkApplication` custom resources into the Apache operator's `FlinkDeployment` CRD within Lyft's deploy API. This process allowed for a seamless switch without disrupting user workflows, resulting in the adoption of advanced features like intelligent autoscaling and automatic memory tuning.

## Key points
- Lyft retired its internal Flink Kubernetes operator in favor of the open-source Apache Flink Kubernetes operator.
- The internal operator suffered from maintenance burden, feature gaps (e.g., autoscaling, automatic rollbacks), and dependency pinning.
- The migration involved translating the legacy `FlinkApplication` CRD to the Apache operator's `FlinkDeployment` CRD at the boundary layer.
- The migration was incremental, allowing one application to be migrated at a time, with instant rollback capability.
- The legacy operator featured complex state machines supporting Dual Deployment and BlueGreen modes.
- Key pain points addressed included Savepoint Fragility (by adopting last-state) and a Rigid Resource Model (single `systemMemoryFraction` knob).
- Post-migration, the Apache operator still required work to fully realize benefits, such as improving deployment downtime from 3-6 minutes to near-zero.

## Why it matters
Software engineers and data practitioners working with large-scale streaming workloads on Kubernetes should care because this demonstrates a robust, incremental pattern for modernizing critical infrastructure while maintaining zero-disruption deployment patterns.
