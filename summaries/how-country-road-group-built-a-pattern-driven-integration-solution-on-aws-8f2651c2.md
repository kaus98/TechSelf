---
title: "How Country Road Group built a pattern-driven integration solution on AWS"
article: "how-country-road-group-built-a-pattern-driven-integration-solution-on-aws-8f2651c2.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/how-country-road-group-built-a-pattern-driven-integration-solution-on-aws/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:21:08+00:00"
---

# Summary: How Country Road Group built a pattern-driven integration solution on AWS

## Summary
Country Road Group (CRG) replaced its costly, proprietary middleware (BizTalk) with a pattern-driven integration solution on AWS to address issues like escalating costs, technical debt, and talent shortages. This Strategic Integration Platform (SIP) uses a declarative approach where interfaces are defined by patterns, provisioning infrastructure via Terraform. The outcome is a consolidated, resilient, and high-velocity integration ecosystem built on cloud-native services, which CRG is now leveraging for faster development and reduced operational overhead.

## Key points
- SIP replaces BizTalk 2013 running on VMware, consolidating integration from BizTalk, Workato, Apollo, and Kafka.
- The architecture is composed of a pattern layer, an AWS service layer, and a source-and-target connectivity layer.
- Traffic flows through four lanes: Batch (MFT), API/Real-Time, JDBC/Data Aggregator, and Event/Message.
- Key AWS services include Lambda, Step Functions, EventBridge, SQS, SNS, S3, and ECS/Fargate.
- A custom Error Management System (EMS) handles failures, persisting payloads in S3 and metadata in DynamoDB.
- The solution emphasizes a "pull" model for data retrieval, with exceptions for SaaS webhooks.
- An open-source AWS CDK Library provides 29 reusable constructs for codifying integration patterns.

## Why it matters
Integration architects and platform leads should care because this demonstrates how to move away from vendor lock-in and high middleware licensing costs by adopting a declarative, pattern-driven approach on AWS. This enables faster development velocity and standardized operational resilience.
