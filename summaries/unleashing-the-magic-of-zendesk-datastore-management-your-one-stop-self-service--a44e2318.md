---
title: "Unleashing the Magic of Zendesk Datastore Management: Your One-Stop Self-Service Hub!"
article: "unleashing-the-magic-of-zendesk-datastore-management-your-one-stop-self-service--a44e2318.md"
source: "Zendesk Engineering"
url: "https://zendesk.engineering/unleashing-the-magic-of-zendesk-datastore-management-your-one-stop-self-service-hub-90bdb8813a13?source=rss----a88376ea904a---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:33:18+00:00"
---

# Summary: Unleashing the Magic of Zendesk Datastore Management: Your One-Stop Self-Service Hub!

## Summary
Zendesk Datastore Management (ZDM) is a one-stop self-service hub designed to make the provisioning and management of various datastores simple for engineers. It allows users to view all their self-service datastores, track utilization and health, and execute actions like triggering backups or restorations directly from a unified interface. This system, built with a React frontend and Golang backend interacting with Kubernetes, significantly reduces incident response time and enhances IAM security by centralizing control over datastore operations.

## Key points
- ZDM allows users to define datastores via `.yaml` files, which are then provisioned by a Kubernetes operator.
- The system provides two main viewpoints: a list of all self-service datastores and individual datastore detail/action views.
- The backend uses a React frontend and Golang backend to query multiple Kubernetes clusters and maintain an in-memory state.
- Key features include viewing estimated monthly costs, deployment pods, and metadata (e.g., whether it holds customer data or is primary).
- Engineers can perform actions like triggering manual backups, restoring backups, and linking to Datadog logs directly within ZDM.
- ZDM integrates directly with AWS, enabling engineers to execute practical functionality via the application layer using IAM roles.
- The system aids in efficient incident management by defining a "Tier" based on captured metadata.

## Why it matters
Software engineers and data practitioners should care because ZDM centralizes control over their data infrastructure, allowing them to manage, monitor, and maintain datastores with minimal friction. This self-service capability drastically improves operational efficiency and security posture.
