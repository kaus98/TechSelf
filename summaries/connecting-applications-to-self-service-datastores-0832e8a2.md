---
title: "Connecting Applications to Self-Service Datastores"
article: "connecting-applications-to-self-service-datastores-0832e8a2.md"
source: "Zendesk Engineering"
url: "https://zendesk.engineering/connecting-applications-to-self-service-datastores-0c1853699dfb?source=rss----a88376ea904a---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:50:45+00:00"
---

# Summary: Connecting Applications to Self-Service Datastores

## Summary
Zendesk implemented a "self-service" approach to deliver database credentials to applications, moving away from complex manual processes. This system automates credential delivery by injecting an `init container` to fetch secrets and a `sidecar container` to manage rotation. The outcome is that application developers require zero extra configuration to receive regularly rotated credentials, significantly improving security and developer experience.

## Key points
- The old process required DBAs to manually create users and share credentials via LastPass, which were then inserted into HashiCorp Vault and fetched by a Kubernetes sidecar.
- The self-service goal is to achieve a "zero-touch" credential delivery where developers don't need to worry about Vault or secrets.
- Kubernetes mutating admission webhooks automatically inject the necessary `init container` into deployed Pods.
- The `init container` fetches secrets and places them in a known, consistent file system location for the application to read.
- Credential rotation is handled by providing entirely new credentials and then evicting the entire Pod when the secret's TTL is near expiration.
- A sidecar container calculates the minimum TTL and triggers the Pod eviction, ensuring the application restarts with fresh credentials.

## Why it matters
Software engineers and data practitioners should care because this pattern allows them to focus purely on business logic, as credential management becomes entirely automated and invisible to them. It drastically improves security by ensuring credentials are never manually stored and are regularly rotated.
