---
title: "Introducing Apache Kafka 4.4"
article: "introducing-apache-kafka-4-4-50ec78e7.md"
source: "Confluent Blog"
url: "https://www.confluent.io/blog/introducing-apache-kafka-4-4-0/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:38:22+00:00"
---

# Summary: Introducing Apache Kafka 4.4

## Summary
Apache Kafka 4.4.0 introduces numerous features and improvements, including support for dead-letter queues in share groups and transactional state stores in Kafka Streams. Key changes include deprecating configurations like `broker.id` and adding mechanisms for better client behavior, such as allowing clients to rebootstrap upon failed DNS resolution. The outcome is a more robust, feature-rich, and easier-to-manage Kafka ecosystem for engineers and data practitioners.

## Key points
- **Deprecations:** `broker.id` config (KIP-1232), `ClientQuotaCallback#updateClusterMetadata` (KIP-1200), and Yammer-based metrics in `GroupCoordinatorMetrics` (KIP-1301).
- **Broker/Client Enhancements:** Unification of cluster metadata bootstrapping (KIP-1170), support for Dead-Letter Queues (DLQs) in share groups (KIP-1191), and new `bootstrap.resolve.timeout.ms` for asynchronous DNS resolution (KIP-909).
- **Kafka Streams Features:** Transactional State Stores (KIP-892), support for broker-side custom task assignors (KIP-1357), and new joiner interfaces allowing access to both mapped and stream keys (KIP-1340).
- **Tooling/API Updates:** `kafka-cluster.sh` gains an `api-versions` command (KIP-1220), and the `kafka-producer-perf-test.sh` supports key distribution control (KIP-1299).
- **Kafka Connect:** Added `internal.topics.automatic.creation.enable` configuration to control internal topic creation (KIP-1209).

## Why it matters
Software engineers and data practitioners should care because these updates provide critical reliability features (like DLQs and transactional state stores) and improved configuration flexibility, allowing for more resilient and observable data pipelines.
