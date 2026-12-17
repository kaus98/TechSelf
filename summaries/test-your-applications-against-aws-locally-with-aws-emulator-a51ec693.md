---
title: "Test your applications against AWS locally with AWS Emulator"
article: "test-your-applications-against-aws-locally-with-aws-emulator-a51ec693.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/test-your-applications-against-aws-locally-with-aws-emulator/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:21:10+00:00"
---

# Summary: Test your applications against AWS locally with AWS Emulator

## Summary
AWS Emulator is a local emulator for Amazon Web Services (AWS) that allows developers to run AWS interactions on their machine using the same APIs as the cloud, without incurring extra service fees. It supports APIs from the AWS API models repository and is implemented in Rust for low resource usage. The outcome is that existing tests, CLI scripts, and coding agents can run locally against a local HTTPS endpoint, ensuring fidelity with real AWS services.

## Key points
- Runs locally on a machine via a local HTTPS endpoint, utilizing the same AWS APIs as the cloud.
- Supports installation via RPM or Debian packages (Linux), or running in Docker (macOS/Windows).
- Generates its own credentials, config file, and certificate upon startup, writing them to `~/.aws/emulator/9297/`.
- Can be run as a local process or embedded directly within a test process (e.g., for AWS SDK for Rust).
- Fidelity tests measure how closely the emulator matches real AWS responses (status code, body, error code/message).
- The emulator is built and maintained by agents using Amazon Bedrock AgentCore, AWS CodePipeline, and AWS CodeCommit.
- It requires requests to be signed with Signature Version 4 (SigV4).
- It does not fully evaluate IAM or resource-based policies like real AWS.

## Why it matters
Software engineers and data practitioners should care because it enables fast, cost-free local testing of complex AWS interactions, allowing development loops to run without waiting for cloud deployments.
