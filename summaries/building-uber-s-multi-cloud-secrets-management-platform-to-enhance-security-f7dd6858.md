---
title: "Building Uber’s Multi-Cloud Secrets Management Platform to Enhance Security"
article: "building-uber-s-multi-cloud-secrets-management-platform-to-enhance-security-f7dd6858.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/building-ubers-multi-cloud-secrets-management-platform/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:42:51+00:00"
---

# Summary: Building Uber’s Multi-Cloud Secrets Management Platform to Enhance Security

## Summary
Uber built a centralized, automated, and scalable Secret Management Platform to combat secrets sprawl and enhance security across its massive ecosystem of over 5,000 microservices and 500,000 daily analytical jobs. The platform addresses issues like scattered secrets and insecure sharing by standardizing storage, enabling automated rotation, and providing a unified governance layer. This initiative successfully converged 25 disparate secret vaults into 6 centrally managed ones, while also achieving up to a 90% reduction in secrets distributed to data pipeline containers.

## Key points
- The platform manages secrets across over 5,000 microservices, 5,000 databases, and 400 third-party vendor integrations.
- **Preventive measures** include a Git pre-commit hook CLI tool to block secrets before they enter codebases.
- **Remediation strategies** involve real-time scanning (on PRs, commits, Slack, logs) and scheduled scanning across repositories and container images.
- The standard mandates storing all secrets in approved vaults managed by a single Secrets team, consolidating 25 vaults into 6.
- The platform utilizes a **metadata model** defining properties like Secret provider, Deployment platform, and Secret impact level.
- Key components include a centralized inventory, CRUD operations across managers, and APIs for lifecycle management.
- **Secret Auto-Rotation** is supported via Secret Provider and Deployment Platform APIs, accommodating complex types like username/password pairs.
- Monitoring secret access within containers launched by pipelines (like Piper) led to up to a 90% reduction in distributed secrets.

## Why it matters
Software engineers and data practitioners should care because this platform provides the standardized tooling and governance necessary to securely develop, deploy, and operate services without worrying about secrets sprawl or manual rotation overhead.
