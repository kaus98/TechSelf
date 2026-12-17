---
title: "Modular regression testing framework built on AWS for large-scale systems"
article: "modular-regression-testing-framework-built-on-aws-for-large-scale-systems-8bd074b1.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/modular-regression-testing-framework-built-on-aws-for-large-scale-systems/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:53:25+00:00"
---

# Summary: Modular regression testing framework built on AWS for large-scale systems

## Summary
This framework automates regression testing by replaying a sample of production traffic against new code to validate existing functionality without introducing false positives. It utilizes AWS services to capture traffic, replay it, and compare results, achieving a proven 99.9 percent match rate in six months of use with zero blocking false positives. The outcome is faster deployment velocity through automated quality gates that confirm code changes maintain expected behavior.

## Key points
- The framework simulates production traffic replay against new code to validate existing functionality (no-impact validation).
- It is designed to be modular, fitting with minimal changes into existing system blocks, and works for both stateless and stateful systems.
- Key AWS components include DynamoDB Streams (for capture), Lambda, Step Functions (for orchestration), CloudWatch (for alarming), SNS, and SQS.
- The process involves capturing production traffic, replaying it with simulation markers, and comparing outputs using a domain-specific engine.
- The comparison engine reduces responses to core business logic fields and logs a `match` field (1 or 0) to CloudWatch Logs.
- The framework supports insertion at API, service, database, or message queue levels.
- For stateful systems, the replay engine distinguishes traffic by adding `simulationId` and `isSimulation` properties.
- Proven results include catching five regressions in six months with zero false positives.

## Why it matters
Software engineers and data practitioners working on high-stakes systems should care because this framework provides pre-deployment confidence that refactors, upgrades, and feature-flagged deployments haven't broken existing functionality, thereby accelerating deployment velocity.
