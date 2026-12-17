---
title: "Zalando Engineering Blog - Declarative Event Streaming on Kubernetes at a Billion Events a Day"
article: "zalando-engineering-blog-declarative-event-streaming-on-kubernetes-at-a-billion--9f9d7180.md"
source: "Zalando Engineering"
url: "https://engineering.zalando.com/posts/2026/12/fabric-event-streams.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:46:34+00:00"
---

# Summary: Zalando Engineering Blog - Declarative Event Streaming on Kubernetes at a Billion Events a Day

## Summary
Zalando's Fabric Event Streams (FES) is a declarative streaming platform built on Kubernetes, designed to handle massive scale, demonstrated by an outage where successful writes dropped by two-thirds. FES utilizes a three-plane architecture (Control, Data, State) to ensure reliability, allowing connectors to resume seamlessly after failures without losing events. The platform achieves this by externalizing progress to the State Plane (e.g., Postgres LSNs), ensuring that the log itself acts as the durable buffer.

## Key points
- FES is a declarative platform where users declare a `FabricEventStream` resource, and the operator creates the running connectors.
- The architecture consists of three planes: Control (the operator), Data (stateless connector pods), and State (progress anchoring).
- Progress is managed externally: Postgres uses Log Sequence Numbers (LSN) bound to replication slots, DynamoDB uses shard checkpoints, and Nakadi uses committed cursors.
- The Data Plane is stateless; if it crashes, Kubernetes restarts it, and it replays from the last confirmed offset.
- Recovery strategies include `None` (halt), `Ignore` (drop), and `DeadLetter` (isolate and route bad events).
- The system is driven by a contract-first approach using a single OpenAPI specification (`streams-schema.yaml`) for polymorphism.
- The Control Plane validates declarations and emits resources like `Deployment` and `ConfigMap` for the Data Plane.
- An incident showed that treating all HTTP 4xx responses as poison pills could cause severe head-of-line blocking, even for valid requests.

## Why it matters
Software engineers and data practitioners should care because FES provides a robust, predictable pattern for building event pipelines on Kubernetes, significantly reducing the complexity of managing custom retry loops and state persistence. This contract-first design ensures that adding new stream types is guided and validated by the compiler.
