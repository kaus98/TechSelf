---
title: "AWS Continuum for code vulnerabilities is now generally available"
article: "aws-continuum-for-code-vulnerabilities-is-now-generally-available-f45aa9c8.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/aws-continuum-for-code-vulnerabilities-is-now-generally-available/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:29:55+00:00"
---

# Summary: AWS Continuum for code vulnerabilities is now generally available

## Summary
AWS Continuum for code vulnerabilities is now generally available, acting as a security service that finds, validates, and proposes fixes for code vulnerabilities. It confirms exploitability by building a context graph from code repositories and the AWS environment, ranking issues by business impact. The outcome is that developers receive validated issues with proposed pull requests, which require human approval before shipping, significantly reducing manual investigation time and risk assessment complexity.

## Key points
- Continuums finds and validates code vulnerabilities, delivering fixes as automated patches or pull requests.
- It confirms exploitability by building a context graph from code repositories and the AWS environment.
- Issues are ranked by business impact based on proximity to high-value systems (e.g., payment pipelines).
- Continuum assigns an evidence level (e.g., "Static proven") and provides a blast radius assessment instead of just a risk score.
- For reproducible findings, Continuum runs exploits in an isolated sandbox and attaches proof-of-concept code.
- Every proposed fix requires human approval before it ships, maintaining team control.
- Users can connect code sources (GitHub, S3) and optionally add AWS infrastructure context via a collector.
- The service is available in US East (N. Virginia) and US West (Oregon) Regions.

## Why it matters
Software engineers and data practitioners should care because Continuum automates the tedious process of triaging thousands of daily scanner findings, allowing teams to focus on reviewing high-confidence, context-aware fixes.
