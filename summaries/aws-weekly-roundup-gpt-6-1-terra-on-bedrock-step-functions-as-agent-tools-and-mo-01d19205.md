---
title: "AWS Weekly Roundup: GPT-6.1 Terra on Bedrock, Step Functions as agent tools, and more (November 2, 2026)"
article: "aws-weekly-roundup-gpt-6-1-terra-on-bedrock-step-functions-as-agent-tools-and-mo-01d19205.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/aws-weekly-roundup-gpt-6-1-terra-on-bedrock-step-functions-as-agent-tools-and-more-november-2-2026/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:32:00+00:00"
---

# Summary: AWS Weekly Roundup: GPT-6.1 Terra on Bedrock, Step Functions as agent tools, and more (November 2, 2026)

## Summary
OpenAI's GPT-6.1 Terra is now generally available on Amazon Bedrock, offering significant performance gains and pricing advantages over other models. Key updates include making AWS Step Functions workflows callable as agent tools via Bedrock AgentCore, and the introduction of post-quantum support in AWS KMS and Aurora PostgreSQL. These advancements allow agents to leverage existing, trusted workflows and prepare for quantum threats, leading to more capable, cost-effective, and future-proof AI deployments.

## Key points
- **GPT-6.1 Terra on Bedrock:** Scored 15 percentage points higher than GPT-5.6 Terra in Agents’ Last Exam, performed on par with GPT-6 Astra, and is up to three times faster, with input/output tokens at least 50% cheaper than GPT-6.1 Sol and GPT-5.6 Terra.
- **Step Functions as Agent Tools:** Workflows can now be handed to agents via Bedrock AgentCore using the Model Context Protocol (MCP), allowing agents to trigger defined, ordered processes without rewriting logic.
- **Post-Quantum Readiness:** AWS KMS now supports ML-KEM for key encapsulation using FIPS 140-3 Level 3 validated HSMs, and Aurora PostgreSQL (v18+) added post-quantum TLS key exchange.
- **IAM Identity Center:** Now supports cross-Region trusted identity propagation, removing the constraint that identity must reside in the same Region as the service accessing it.
- **ECS GPU Sharing:** Amazon ECS supports NVIDIA Multi-Process Service (MPS), allowing multiple tasks to run concurrently on a single GPU by declaring required memory/compute share.
- **Lambda SOCI Lazy Loading:** AWS Lambda can now fetch only necessary files during startup using Seekable OCI (SOCI), potentially cutting container startup time by up to 70% (e.g., 13.2 GB image reduced from median 3m 42s to 3-11 seconds).
- **EKS Auto Mode:** Now supports Kubernetes Gateway API (Gateway and HTTPRoute resources) natively, managing underlying AWS load balancing infrastructure for HTTP/gRPC routing and weighted splitting.

## Why it matters
Software engineers and data practitioners should care because these features enable them to build more sophisticated, cost-efficient, and resilient applications immediately, whether by integrating complex business logic (Step Functions) or future-proofing infrastructure against quantum attacks.
