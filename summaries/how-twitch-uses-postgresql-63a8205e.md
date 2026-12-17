---
title: "How Twitch uses PostgreSQL"
article: "how-twitch-uses-postgresql-63a8205e.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2016/10/11/how-twitch-uses-postgresql-c34aa9e56f58/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:31:24+00:00"
---

# Summary: How Twitch uses PostgreSQL

## Summary
Twitch utilizes PostgreSQL for its Online Transaction Processing (OLTP) workloads across approximately 125 database hosts, which are often clustered. The central database cluster handles over 300,000 transactions per second, leveraging a multi-region topology and elastic capacity provisioning. Key strategies include using PGBouncer for connection pooling, implementing zero-downtime credential rotation, and setting statement timeouts to protect against expensive queries. This robust setup ensures high availability and responsiveness for Twitch's varied data needs.

## Key points
- Approximately 125 database hosts run OLTP workloads, with the majority using PostgreSQL.
- The original central cluster averages over 300,000 transactions per second.
- The topology includes multi-region setup, elastic read replica provisioning via Auto Scaling Groups (ASG), and hot spares.
- Zero downtime credential rotation is achieved by managing three roles (a group role and two concrete roles).
- Expensive query protection is implemented by setting `statement_timeout` for every active role.
- PGBouncer is used to limit connections per virtual schema, running in transaction mode.
- A specialized fork of PGBouncer was used to handle anonymous prepared statements from Go's lib/pq.
- Major upgrades are managed by building parallel clusters and using logical replication (like Slony) to minimize downtime.

## Why it matters
Software engineers and data practitioners should care because this article details production-grade patterns for scaling, hardening, and maintaining PostgreSQL clusters under extreme load. It provides concrete solutions for common challenges like connection exhaustion, query contention, and zero-downtime upgrades.
