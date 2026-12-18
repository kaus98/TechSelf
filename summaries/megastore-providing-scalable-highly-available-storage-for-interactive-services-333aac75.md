---
title: "Megastore: Providing Scalable, Highly Available Storage for Interactive Services"
article: "megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75.md"
source: "Data Warehousing & Data Engineering Papers"
url: "http://www.cidrdb.org/cidr2011/Papers/CIDR11_Paper32.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:30:13+00:00"
---

# Summary: Megastore: Providing Scalable, Highly Available Storage for Interactive Services

## Summary
Megastore is a system designed to provide scalable and highly available storage specifically for interactive services. It achieves this through strategies involving replication, partitioning, and locality, utilizing Paxos for consensus. The system features an API design philosophy that supports pre-joining with keys and various indexing methods, leading to high performance in reads and writes. The outcome demonstrates robust operation, evidenced by production metrics and handling of various operational issues.

## Key points
- **Replication:** Utilizes strategies including Enter Paxos to ensure high availability.
- **Partitioning & Locality:** Organizes data using Entity Groups, with mechanisms for selecting group boundaries and defining physical layouts.
- **API Design:** Supports pre-joining with keys (e.g., `user id IN TABLE User`) and offers indexing features like Storing Clause, Repeated Indexes (e.g., `PhotosByTag`), and Inline Indexes.
- **Concurrency Control:** Manages transactions using Queues and Two-Phase Commit.
- **Replication Approach:** Employs a master-based approach for replication, enabling fast reads and fast writes.
- **Data Structures:** Relies on Replicated Logs, and uses specific algorithms for Reads (e.g., Equation 16, 17) and Writes (e.g., Figure 8).
- **Performance:** Achieves fast reads and writes, and handles coordinator availability issues through failure detection.
- **Metrics:** Production metrics are tracked, including those related to write throughput (Equation 19, 20).

## Why it matters
Software engineers and data practitioners building interactive services should care about Megastore because it offers a proven, scalable, and highly available storage foundation with sophisticated features like integrated indexing and robust replication management.
