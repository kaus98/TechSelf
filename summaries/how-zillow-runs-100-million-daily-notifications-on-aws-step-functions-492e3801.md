---
title: "How Zillow runs 100 million daily notifications on AWS Step Functions"
article: "how-zillow-runs-100-million-daily-notifications-on-aws-step-functions-492e3801.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/how-zillow-runs-100-million-daily-notifications-on-aws-step-functions/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:33:59+00:00"
---

# Summary: How Zillow runs 100 million daily notifications on AWS Step Functions

## Summary
Zillow sends over 100 million daily personalized notifications, which are managed by short-lived workflows on AWS Step Functions Express Workflows. The system was built to replace a fragmented, high-overhead architecture where each of the 20+ campaigns had its own logic. The outcome is a configuration-driven orchestration system utilizing a Universal Content Generator (UCG) library, enabling faster campaign creation and consistent behavior across all notifications.

## Key points
- The system runs over 100 million daily notifications as short-lived workflow executions on AWS Step Functions Express Workflows.
- The architecture features a Campaign Orchestrator (configuration-driven orchestration layer) and a Universal Content Generator (UCG) library.
- The original system suffered from duplicated engineering work, inconsistent behavior, and high operational overhead across 10+ microservices.
- The solution centralizes logic, allowing features to be built once and reused everywhere.
- A dedicated in-house Router service manages centralized controls like batching, throttling, and campaign routing before starting workflows.
- UCG modules are stateless and schema-driven, handling tasks like property hydration, A/B testing, and content assembly.
- Direct service invocation via Step Functions HTTP Invoke is used to call UCG modules, leveraging existing containerized services.
- Component inheritance is used to avoid repeating HTTP Invoke settings across workflows, defining a base component for UCG calls.

## Why it matters
Software engineers and data practitioners should care because this pattern provides a blueprint for building highly scalable, configuration-driven workflow systems that drastically reduce engineering duplication and maintenance burden.
