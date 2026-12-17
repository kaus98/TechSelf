---
title: "Zero-Copy Migration: How Yelp Moved Its Cassandra Fleet Between Kubernetes Clusters"
article: "zero-copy-migration-how-yelp-moved-its-cassandra-fleet-between-kubernetes-cluste-9d5db1bb.md"
source: "Yelp Engineering Blog"
url: "https://engineeringblog.yelp.com/2026/11/zero-copy-cassandra-kubernetes-migration.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:47:36+00:00"
---

# Summary: Zero-Copy Migration: How Yelp Moved Its Cassandra Fleet Between Kubernetes Clusters

## Summary
Yelp migrated its large Cassandra fleet, comprising about 1000 Kubernetes Pods and a petabyte of data, from self-managed clusters to Amazon EKS using a "Rolling Persistent Volume (PV) Transplant" approach. Instead of streaming data across the network, this method involves detaching and reattaching the underlying Amazon EBS storage disks directly to the new EKS cluster. This process allowed Yelp to achieve a zero-downtime migration with no added cost, making the transition invisible to most customers.

## Key points
- The migration involved moving a Cassandra fleet of approximately 1000 Kubernetes Pods and a petabyte of data.
- The chosen method was the Rolling PV Transplant, which avoids network data streaming.
- The process involves creating identical PVs/PVCs in EKS pointing to existing EBS volume IDs.
- The migration is orchestrated by sequentially deleting a pod on the old cluster, allowing EBS to detach, and letting EKS attach it to a new node.
- A critical coordination problem was solved by patching Custom Resources with a `skipReconciliation: true` flag to pause both the legacy and EKS operators.
- The migration was broken into three phases: manual validation (1 week), automation (1 week), and execution.
- The process leverages the fact that EBS volumes are bound to an Availability Zone (AZ), not a specific Kubernetes cluster.
- The migration is robust because Cassandra's replication factor allows temporary node loss during the handoff.

## Why it matters
Software engineers and data practitioners working with stateful workloads on Kubernetes should care because this technique provides a blueprint for achieving zero-downtime migrations of massive, persistent datasets without the high cost or weeks-long duration associated with traditional data streaming.
