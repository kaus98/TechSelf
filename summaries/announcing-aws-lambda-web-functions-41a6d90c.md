---
title: "Announcing AWS Lambda Web Functions"
article: "announcing-aws-lambda-web-functions-41a6d90c.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/announcing-aws-lambda-web-functions-for-fast-consistent-web-app-performance-anywhere/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:26:40+00:00"
---

# Summary: Announcing AWS Lambda Web Functions

## Summary
AWS Lambda Web Functions introduces a new form factor allowing users to run standard HTTP web applications on Lambda without rewriting code into an event handler. This model supports multi-concurrent execution and active CPU billing, ideal for API backends and web apps. Key features include automatic scaling, multi-region distribution, and the ability to deploy and test globally in under a minute using the AWS CLI. The outcome is a simplified deployment experience that removes infrastructure management complexity for HTTP workloads.

## Key points
- **Form Factor:** Allows running standard port-listening servers (Express, Hono, Fastify, Next.js, etc.) directly on Lambda.
- **Programming Model:** HTTP-native, supporting multi-concurrent execution and active CPU billing.
- **Benefits:** Eliminates the need for adapters, infrastructure management, and framework lock-in.
- **Execution:** Each environment handles up to 128 concurrent requests, and CPU time is metered actively.
- **Deployment:** Can be deployed via `aws lambda-web deploy` command, creating revisions and endpoints.
- **Global Reach:** Supports multi-region deployment with automatic latency-based routing via a global URL.
- **Traffic Control:** Allows granular traffic shifting between revisions using `update-web-function-endpoint` for canary deployments.
- **Integration:** Works seamlessly with Amazon CloudFront, supporting private-origin access control (OAC).

## Why it matters
Software engineers and data practitioners building web APIs or server-side applications should care because it drastically simplifies deployment and scaling while allowing them to use familiar HTTP server codebases.
