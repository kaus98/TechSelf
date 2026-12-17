---
title: "From SSH to REST: A Security-Driven Modernization of Slack’s EMR Data Pipelines"
article: "from-ssh-to-rest-a-security-driven-modernization-of-slack-s-emr-data-pipelines-bdb42dce.md"
source: "Slack Engineering"
url: "https://slack.engineering/from-ssh-to-rest-a-security-driven-modernization-of-slacks-emr-data-pipelines/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:13:21+00:00"
---

# Summary: From SSH to REST: A Security-Driven Modernization of Slack’s EMR Data Pipelines

## Summary
Slack modernized its data pipelines by migrating over 700 SSH-based operators to a REST-based architecture across 8 data regions with zero downtime. The key enabler was leveraging YARN Distributed Shell to allow arbitrary shell commands to run within managed YARN containers, which was then unified by Slack's REST gateway, Quarry. This shift eliminated direct SSH dependencies, significantly reducing the security surface and operational complexity of critical data workflows.

## Key points
- The platform initially relied on 700+ SSH operators to run jobs on production AWS EMR clusters.
- The migration moved from a direct, stateful SSH connection model to a stateless REST API submission model.
- YARN Distributed Shell was the breakthrough, allowing any shell script to run in a proper YARN container.
- Quarry acts as the REST-based job submission gateway, handling authentication, state tracking, and lifecycle management.
- The architecture shifted from `Airflow → SSH → EMR Master` to `Airflow → Quarry REST API → YARN ResourceManager → EMR Container`.
- The migration was executed incrementally across 5 phases, achieving 100% completion in 3 quarters.
- Key benefits include eliminating direct SSH access, improving audit granularity, and ensuring reliable job status tracking.
- A specific challenge encountered was Virtual Memory Check Failures due to bypassing YARN's resource enforcement.

## Why it matters
Software engineers and data practitioners should care because this pattern provides a robust, scalable blueprint for modernizing legacy infrastructure away from brittle, direct connections toward resilient, API-driven workflows.
