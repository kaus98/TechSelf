---
title: "GitHub and CI/CD Security at Postman"
article: "github-and-ci-cd-security-at-postman-dd00c4c0.md"
source: "Postman Blog"
url: "https://blog.postman.com/github-and-ci-cd-security-at-postman/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:14:59+00:00"
---

# Summary: GitHub and CI/CD Security at Postman

## Summary
Postman built a comprehensive system to gain deep visibility into CI/CD security across 23 organizations and over 6000 repositories, addressing the complexity of layered settings and unreviewed pipeline code. The system fetches raw data, evaluates findings against 70 controls and multiple compliance suites, and provides a single pane-of-glass for visualization and trend analysis. This allows for automated, agentic remediation at scale, enabling security engineers to proactively fix security gaps across their infrastructure.

## Key points
- The system uses a dedicated GitHub app per organization to pull settings across org and repo levels.
- Data collection involves multi-threaded Python processes fetching data via various GitHub APIs (e.g., Org Settings, Webhooks, Workflow contents).
- Workflow analysis involves walking the job tree and flattening it into an addressable path for indexing and searching.
- Findings are evaluated against 70 controls and mapped to compliance suites like FedRAMP, NIST, and SAMM.
- Execution modes include local containerized runs, ECS execution, and EventBridge scheduling.
- Remediation is handled by Claude skills, which sequence playbook documents and Python tools, supporting both deterministic and agentic fixes.
- Example remediation workflows include automatically setting missing timeouts and fixing credential persistence issues.
- The system provides interfaces like `/pmsec-status` and `/pmsec-fix-many` to manage remediation tasks.

## Why it matters
Software engineers and data practitioners working with large-scale GitHub/CI/CD environments should care because this system transforms opaque security configurations into actionable, queryable, and automatically remediated insights.
