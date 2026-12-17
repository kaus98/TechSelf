---
title: "Skipper, Airbnb’s embedded workflow engine, is now open source"
article: "skipper-airbnb-s-embedded-workflow-engine-is-now-open-source-7f0d2211.md"
source: "Airbnb Engineering (Medium)"
url: "https://medium.com/airbnb-engineering/skipper-airbnbs-embedded-workflow-engine-is-now-open-source-78dd354f472b?source=rss----53c7c27702d5---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:15:31+00:00"
---

# Summary: Skipper, Airbnb’s embedded workflow engine, is now open source

## Summary
Skipper, Airbnb's embedded workflow engine, is now open source under the Apache 2.0 license, allowing developers to express multi-step business processes directly within their services using Java or Kotlin. This engine enables durable execution, persistence, and crash recovery without requiring a separate orchestration cluster. Key features include using `waitUntil` to hibernate workflows and signals to inject external events. The outcome is a powerful, in-process workflow solution that reduces operational complexity for teams with robust environments.

## Key points
- Skipper allows expressing multi-step processes as Java or Kotlin classes.
- It runs inside the service, reusing existing dependencies, and shares a database with replicas.
- Workflows are defined by orchestration logic, and Actions perform side effects (e.g., API calls).
- The `waitUntil` function hibernates workflows without holding a thread, and `recordReview` acts as a signal method.
- Recovery is achieved by re-executing the workflow from the top, using persisted checkpoints.
- Deterministic workflow code is required, meaning clock reads and randomness should be in actions or explicit checkpoints.
- The open-source release includes core engine, MySQL/SQLite adapters, test utilities, and an admin UI.
- **Skipper State Machine** is a Kotlin DSL for describing processes via states, events, and transitions.

## Why it matters
Software engineers and data practitioners building complex, multi-service processes should care because Skipper provides a battle-tested, embedded workflow engine that eliminates the need for a separate orchestration dependency. This allows workflow execution to stay in-process, simplifying deployments and placing responsibility directly with the service team.
