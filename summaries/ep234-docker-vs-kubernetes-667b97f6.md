---
title: "EP234: Docker vs Kubernetes"
article: "ep234-docker-vs-kubernetes-667b97f6.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/ep234-docker-vs-kubernetes"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:05:19+00:00"
---

# Summary: EP234: Docker vs Kubernetes

## Summary
Docker is a tool for packaging applications into portable containers, typically running on a single host, while Kubernetes is an orchestration platform designed to manage these containers across multiple machines. Kubernetes provides essential features like automatic scaling, self-healing, and high availability for production workloads. The core difference lies in scope: Docker packages the application, and Kubernetes manages the deployment and lifecycle of those packages at scale. This distinction is crucial for deciding the right tool for containerized application deployment.

## Key points
- **Docker:** Packages applications (code, libraries, runtimes, configs) into portable container images, usually running on a single machine (managed via Docker Compose).
- **Kubernetes:** An orchestration platform managing container deployment and maintenance across multiple machines.
- **Kubernetes Features:** Includes automatic scaling, self-healing, high availability, and traffic distribution/rolling updates.
- **Redis Operation:** Stores data in RAM using efficient in-memory structures, processing commands sequentially.
- **Redis Persistence:** Supports AOF (logging writes) and RDB (snapshots) for data persistence.
- **AI Model Tradeoffs:** Open weights allow fine-tuning and inspection; closed models are API-driven black boxes.
- **Claude Watermarking:** Achieved by using a keyed function to restrict word choices during text generation, allowing detection via match rate.
- **Distributed Patterns:** Include replication, sharding, consistent hashing, PubSub, circuit breaker, retry with backoff, leader election, quorum read/write, and Saga.

## Why it matters
Software engineers and data practitioners should care because understanding this distinction dictates whether they need a simple packaging tool (Docker) or a full-blown, resilient management system (Kubernetes) for their infrastructure.
