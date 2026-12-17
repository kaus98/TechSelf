---
title: "How Discord Automates ScyllaDB Clusters at Scale"
article: "how-discord-automates-scylladb-clusters-at-scale-a6bc9039.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-automates-scylladb-clusters-at-scale"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:21:38+00:00"
---

# Summary: How Discord Automates ScyllaDB Clusters at Scale

## Summary
Discord developed the Scylla Control Plane (SCP) to automate complex, high-stakes operations on their large-scale ScyllaDB clusters, moving beyond fragile, siloed scripts. SCP utilizes shadow clusters—full replicas receiving production traffic—to safely validate changes before production deployment. The system achieves safety, recoverability, and extensibility by defining operations as idempotent tasks, orchestrating them via configurable workflows (in YAML), and tracking state in a database for seamless resumability.

## Key points
- **Problem:** Managing ScyllaDB operations (upgrades, restarts, validation) manually or with simple scripts was error-prone, unrecoverable, and hard to extend.
- **Solution:** The Scylla Control Plane (SCP), built around tasks, workflows, and jobs.
- **Tasks:** Single units of work (node or cluster level), defined in Rust, requiring `name()`, `preconditions()`, and `execute()`.
- **Conditions:** Special tasks that block execution until a criterion (e.g., `QuorumSafe`) is met by polling APIs/metrics.
- **Workflows:** Defined in YAML, detailing task sequences, retry logic, and parallelism constraints.
- **Jobs:** A specific execution of a workflow bound to a cluster, supporting targeting subsets of nodes.
- **Concurrency Control:** Workflows allow defining `concurrency_unit` (e.g., by zone) and `concurrency_limit` for controlled parallel execution.
- **Resumability:** SCP tracks job state in SQLite, allowing interrupted jobs to resume exactly where they left off without re-running completed tasks.

## Why it matters
Software engineers and data practitioners managing large distributed systems should care because SCP provides a principled, robust framework to move beyond brittle automation scripts, enabling safe, repeatable, and observable cluster management at scale.
