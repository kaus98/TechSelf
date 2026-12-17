---
title: "Horizontally scaling the Rails backend of Shop app with Vitess - Shopify"
article: "horizontally-scaling-the-rails-backend-of-shop-app-with-vitess-shopify-e697333d.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/horizontally-scaling-the-rails-backend-of-shop-app-with-vitess"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:18:58+00:00"
---

# Summary: Horizontally scaling the Rails backend of Shop app with Vitess - Shopify

## Summary
Shopify faced scaling limitations with its Ruby on Rails backend and MySQL database due to hockey stick growth, necessitating a major overhaul of its architecture. Initial steps involved splitting the primary database using GhostFerry and creating separate domain databases, but eventually, the complexity and size demanded a full migration to Vitess. Vitess, an abstraction layer over MySQL, allowed them to shard and re-shard data while maintaining SQL compatibility, leading to a robust, horizontally scalable system.

## Key points
- Initial scaling efforts included horizontally scaling the background job system, caching system, and message bus.
- The primary database was initially split into separate parts using GhostFerry to isolate large tables and domains.
- Vitess was chosen over other options (Multi-tenant, Key-value stores, Federation) for its ability to shard/re-shard MySQL and coordinate schema migrations.
- Key terminology includes Shard (a subset with one writer/multiple replicas), Keyspace (a logical database), VSchema, VTGate (query proxy), and VTTablet (MySQL host).
- The sharding key chosen was `user_id`, separating user-owned data into the "users" keyspace and the rest into the "global" keyspace.
- Query verifiers were built to validate correctness, routing, and data distribution, preventing issues like missing sharding keys and cross-shard transactions.
- Specific verifiers included Missing Sharding Key, Cross Database Transaction, Cross Shard Transaction, Cross Shard Write, and Cross Keyspace Query.

## Why it matters
Software engineers and data practitioners working with large-scale Rails applications on MySQL should care because Vitess provides a proven, SQL-compatible path to horizontal scaling, significantly simplifying the complexity of sharding and data management.
