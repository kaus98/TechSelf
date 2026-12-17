---
title: "Introducing Cloud Workload Security: A policy check before cloud changes"
article: "introducing-cloud-workload-security-a-policy-check-before-cloud-changes-99d45dc4.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/introducing-cloud-workload-security/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:38:31+00:00"
---

# Summary: Introducing Cloud Workload Security: A policy check before cloud changes

## Summary
Cloud Workload Security (CWS) shifts security checks from a reactive, post-deployment model to an inline, proactive approach within the API request path, supporting AWS, Google Cloud, and Cloudflare APIs in beta. CWS evaluates API calls against defined guardrails, blocking risky configurations immediately and providing instant feedback to developers. This prevents misconfigurations from ever becoming live resources, significantly reducing security toil and exposure windows.

## Key points
- CWS operates as a local proxy within the environment, ensuring data and log ownership.
- It evaluates API calls from various sources (CLI, Terraform, SDKs, CI/CD) against defined policies.
- When a request breaks policy, CWS blocks it inline and returns actionable feedback to the caller.
- Policies can be applied universally across different tooling methods targeting the same cloud APIs.
- CWS checks extend to runtime workload calls, verifying not just the endpoint but also the destination account.
- Policies can be scoped using filters based on customizable "workloads" (e.g., source network, credentials).
- Policy logic is defined using Rego, the language from Open Policy Agent.
- CWS maps requests to recognizable cloud-provider operations (e.g., `redshift:CreateCluster`).

## Why it matters
Software engineers and data practitioners should care because CWS allows them to receive immediate feedback to fix deployment code before infrastructure is created. Security teams benefit from reduced alert backlog and centralized auditing capabilities.
