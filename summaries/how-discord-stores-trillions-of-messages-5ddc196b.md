---
title: "How Discord Stores Trillions of Messages"
article: "how-discord-stores-trillions-of-messages-5ddc196b.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-stores-trillions-of-messages"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:20:13+00:00"
---

# Summary: How Discord Stores Trillions of Messages

## Summary
Discord migrated from MongoDB to Cassandra to handle growing message storage, but the Cassandra cluster became a high-toil system with trillions of messages by early 2022. The core issues stemmed from hot partitions and maintenance overhead, leading to unpredictable latency. The solution involved migrating to ScyllaDB and implementing Rust-based data services to mitigate these problems, aiming for a rapid, zero-downtime transition.

## Key points
- Initial storage used MongoDB before migrating to Cassandra for scalability and fault tolerance.
- The Cassandra cluster grew to 177 nodes storing trillions of messages by early 2022.
- Performance issues were caused by hot partitions (high traffic to specific channel/bucket pairs) and maintenance overhead (compactions, GC pauses).
- Data services, written in Rust, were introduced to control concurrent traffic to hot partitions via request coalescing.
- Consistent hash-based routing was implemented on the data services to ensure requests for the same channel hit the same instance.
- The migration target was ScyllaDB, chosen for its C++ implementation and garbage collection-free nature.
- The migration plan was accelerated from an estimated three months to nine days by rewriting the data migrator in Rust.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a real-world, large-scale database evolution path—moving from a relational/document store to a highly scalable NoSQL system, and then optimizing that system further using specialized services (Rust) to handle access patterns.
