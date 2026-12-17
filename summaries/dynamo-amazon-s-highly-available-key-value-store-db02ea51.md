---
title: "Dynamo: Amazon's Highly Available Key-value Store"
article: "dynamo-amazon-s-highly-available-key-value-store-db02ea51.md"
source: "Distributed Systems & Data Papers"
url: "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:01:36+00:00"
---

# Summary: Dynamo: Amazon's Highly Available Key-value Store

## Summary
Dynamo is a highly available key-value storage system designed to address the reliability challenges of Amazon.com's massive, distributed infrastructure. To achieve high availability, Dynamo sacrifices strong consistency under certain failure scenarios, utilizing object versioning and application-assisted conflict resolution. The system successfully scaled to handle extreme peak loads, such as the Shopping Cart Service managing tens of millions of requests and over 3 million checkouts in one day.

## Key points
*   Dynamo is a highly available key-value storage system used by core Amazon.com services.
*   It sacrifices consistency under certain failure scenarios to achieve high availability.
*   It employs object versioning and application-assisted conflict resolution for managing state.
*   Data is partitioned and replicated using consistent hashing.
*   Consistency among replicas is maintained via a quorum-like technique and decentralized replica synchronization.
*   It uses a gossip-based distributed failure detection and membership protocol.
*   It is a completely decentralized system, allowing nodes to be added/removed without manual partitioning.
*   It supports a simple primary-key only interface for storing binary objects (blobs), targeting applications under 1 MB.

## Why it matters
Software engineers and data practitioners working on large-scale, high-availability systems should care because Dynamo demonstrates how to combine techniques to build an eventually-consistent system capable of meeting demanding production SLAs.
