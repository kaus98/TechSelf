---
title: "How Discord Indexes Trillions of Messages"
article: "how-discord-indexes-trillions-of-messages-c37658e6.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-indexes-trillions-of-messages"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:21:48+00:00"
---

# Summary: How Discord Indexes Trillions of Messages

## Summary
Discord's initial search infrastructure, built on Elasticsearch, faced scalability and resilience issues as message volume grew, including message dropping from Redis queues and bulk indexing failures during node outages. The solution involved deploying Elasticsearch on Kubernetes and adopting a multi-cluster "cell" architecture to manage smaller, more manageable clusters. This evolution, coupled with migrating to PubSub and batching messages by cluster/index, resulted in a highly resilient and performant system capable of handling massive message loads.

## Key points
- Initial system used Elasticsearch sharded by Discord server (guild) or Direct Message (DM) across two clusters.
- Message indexing was initially lazy, leveraging a Redis-backed queue.
- Key failure points included message dropping when Redis CPU maxed out and bulk indexing failing if any node in the batch failed.
- Large clusters (over 200 nodes) led to high coordination overhead, causing master nodes to OOM.
- The new architecture utilizes a multi-cluster "cell" concept to keep individual indices within recommended limits (200M messages/50GB).
- Deployment on Kubernetes with the Elasticsearch Operator enables automated OS upgrades and safe rolling restarts.
- The indexing queue was migrated from Redis to PubSub to guarantee message delivery.
- A PubSub message router now intelligently batches messages by their target cluster and index before bulk indexing.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust pattern for scaling distributed systems by moving from monolithic, brittle clusters to smaller, orchestrated, fault-tolerant cells.
