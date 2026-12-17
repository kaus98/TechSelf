---
title: "Spanner: Google's Globally-Distributed Database"
article: "spanner-google-s-globally-distributed-database-68b689a8.md"
source: "Data Engineering Research Papers"
url: "https://research.google.com/archive/spanner-osdi2012.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:18:05+00:00"
---

# Summary: Spanner: Google's Globally-Distributed Database

## Summary
Spanner is Google's globally-distributed, scalable, multi-version database, notable for being the first system to support externally-consistent distributed transactions at a global scale. It structures data across Paxos state machines in datacenters worldwide, supporting features like nonblocking reads and atomic schema changes. The system achieves these guarantees through a novel TrueTime API, which exposes clock uncertainty, allowing Spanner to dynamically manage data placement and ensure global serialization order.

## Key points
- Spanner shards data across sets of Paxos state machines in globally distributed datacenters.
- It supports externally-consistent distributed transactions and globally-consistent reads at a specific timestamp.
- The system uses a TrueTime API implementation, which keeps clock uncertainty generally below 10ms using GPS and atomic clocks.
- Data is organized into "zones," which are units of administrative deployment and replication location.
- Each zone contains one zonemaster and numerous spanservers, which host tablets.
- Spanservers implement a Paxos state machine on top of each tablet to ensure consistent replication.
- Concurrency control is managed via a lock table on the leader replica, supporting two-phase locking.
- Spanner supports dynamic control over replication constraints (datacenter placement, replica distance) and transparent data migration.

## Why it matters
Software engineers and data practitioners should care because Spanner offers a robust, globally-scalable database foundation that guarantees strong consistency across wide-area deployments, solving common challenges with complex schemas and distributed transactions.
