---
title: "Retire your Kafka consumer loop with Amazon MSK and AWS Lambda"
article: "retire-your-kafka-consumer-loop-with-amazon-msk-and-aws-lambda-c51a7d16.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/retire-your-kafka-consumer-loop-with-amazon-msk-and-aws-lambda/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:08:49+00:00"
---

# Summary: Retire your Kafka consumer loop with Amazon MSK and AWS Lambda

## Summary
Retiring a hand-built Kafka consumer loop onto Amazon MSK and AWS Lambda moves operational concerns like polling, work claiming, and retries into configuration. The solution involves one Lambda event source mapping per topic, utilizing DynamoDB for state and S3 for failed record capture. Key behaviors include filtering on the message value (not headers), enabling per-record failure isolation via `ReportBatchItemFailures`, and leveraging CloudWatch for lag monitoring. This pattern allows engineers to focus on business logic while offloading infrastructure management.

## Key points
- The managed pattern replaces custom code for polling, work claiming, retries, and dead-lettering.
- The architecture consists of one Lambda event source mapping, one function, and one DynamoDB read model per Kafka topic.
- Event source mapping filter criteria match the message **value**, not Kafka headers, which can lead to silent failures.
- Per-record failure isolation is achieved by setting `ReportBatchItemFailures` and returning a specific failure object from the Lambda handler.
- Failed records are captured whole in Amazon S3 using an on-failure destination, while metadata is carried in SQS.
- The process replaces custom housekeeping jobs (like the sweeper) with built-in mechanisms like DynamoDB TTL and S3 lifecycle policies.
- A networking misconfiguration can cause the mapping to poll without invoking the function, requiring attention to scaling mode requirements.

## Why it matters
Software engineers and data practitioners should care because this pattern drastically reduces the operational burden of running Kafka consumers, allowing them to focus on projection logic rather than maintaining complex, custom consumer infrastructure.
