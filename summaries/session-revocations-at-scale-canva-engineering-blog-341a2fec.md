---
title: "Session revocations at scale - Canva Engineering Blog"
article: "session-revocations-at-scale-canva-engineering-blog-341a2fec.md"
source: "Canva Developers Blog (Engineering)"
url: "https://www.canva.dev/blog/engineering/session-revocations-at-scale/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:13:54+00:00"
---

# Summary: Session revocations at scale - Canva Engineering Blog

## Summary
Canva faced performance bottlenecks when loading session revocation data into memory during deployments, as hundreds of gateway pods simultaneously queried MySQL for over a million revocations. The solution involved migrating from a monolithic in-memory cache to a system leveraging S3 for durable, partitioned storage, combined with an asynchronous worker process for updates. This optimization significantly improved deployment speed and reduced the in-memory cache footprint by 87.5%, leading to a more predictable scaling model tied to write throughput and traffic.

## Key points
- The core problem was loading over a million session revocations into memory for hundreds of gateway pods during deployments.
- The system uses encrypted browser cookies to store session details, requiring near real-time revocation checks.
- The new architecture partitions the 12-hour revocation window into 30-minute segments, stored as objects in S3.
- Revocations are stored in a dense, sorted 16-byte binary format per record, allowing for fast binary searching.
- An asynchronous worker process scans the database and updates S3 chunks using conditional PUT requests for optimistic concurrency control.
- Multiple worker copies mitigate data races, and ZooKeeper leader election helps optimize conflict resolution.
- Gateways download only the necessary recent chunks from S3, using conditional GETs to pull only changed data.
- The new system reduced the in-memory cache footprint by 87.5% compared to the previous Java object-based implementation.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust pattern for scaling stateful, high-read workloads by intelligently leveraging object storage (S3) over traditional relational databases for cache seeding. It provides a blueprint for handling massive, time-windowed data sets efficiently.
