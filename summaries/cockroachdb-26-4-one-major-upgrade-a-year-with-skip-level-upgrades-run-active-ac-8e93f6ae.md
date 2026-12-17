---
title: "CockroachDB 26.4: One major upgrade a year with skip-level upgrades, run active-active across two data centers, and encrypt for the post-quantum era"
article: "cockroachdb-26-4-one-major-upgrade-a-year-with-skip-level-upgrades-run-active-ac-8e93f6ae.md"
source: "Cockroach Labs Blog"
url: "https://www.cockroachlabs.com/blog/cockroachdb-26-4/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:49:28+00:00"
---

# Summary: CockroachDB 26.4: One major upgrade a year with skip-level upgrades, run active-active across two data centers, and encrypt for the post-quantum era

## Summary
CockroachDB 26.4 introduces several major enhancements, most notably enabling skip-level upgrades to allow for one major upgrade per year instead of two. Key features include active-active operation across two data centers, support for post-quantum TLS encryption, and the ability to answer complex operational questions with a single SQL query. These updates significantly reduce operational overhead and enhance resilience, making the database better suited for critical workloads like payments and ledgers.

## Key points
- **Skip-level upgrades:** Allows direct upgrades from one year's `.4` release to the next (e.g., 26.4 to 27.4), simplifying maintenance.
- **Active-active across two data centers (GA):** Both data centers can take writes, with atomic multi-statement transaction replication and a dead letter queue for failed transactions.
- **Post-quantum TLS (GA):** Supports post-quantum cryptographic algorithms for client-to-node and node-to-node connections.
- **Identity & Audit Trail (GA):** Provides identity for people and agents, including passwordless sign-in (OIDC with PKCE) and table-level audit logging.
- **Contention Visibility:** The `information_schema.crdb_contention_activity` view allows querying persisted lock and latch contention, showing waiting and blocking statements.
- **CPU Guarantees:** Resource Manager reserves minimum CPU shares for workloads, preventing critical traffic from being starved.
- **New RPC Framework (Preview):** A lightweight RPC framework reduces cluster CPU usage for node-to-node traffic.
- **Data Expiry Efficiency:** Row-level TTL now uses an index on the expiration column for faster expiry checks on large tables.

## Why it matters
Software engineers and data practitioners running high-availability, regulated systems should care because these features directly translate to reduced operational toil, faster recovery times, and enhanced security posture against future cryptographic threats.
