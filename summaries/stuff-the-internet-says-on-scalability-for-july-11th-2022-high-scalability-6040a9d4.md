---
title: "Stuff The Internet Says On Scalability For July 11th, 2022 - High Scalability -"
article: "stuff-the-internet-says-on-scalability-for-july-11th-2022-high-scalability-6040a9d4.md"
source: "High Scalability"
url: "https://highscalability.com/stuff-the-internet-says-on-scalability-for-july-11th-2022/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:20:02+00:00"
---

# Summary: Stuff The Internet Says On Scalability For July 11th, 2022 - High Scalability -

## Summary
This article presents a collection of technical insights and data points related to system scalability, ranging from hardware capabilities to cloud infrastructure performance. Key highlights include Pinterest serving up to ~180 million requests per second across 5000 EC2 instances, and Riot Games handling 500,000 events per second peak with 8 terabytes of daily data. The overall theme suggests that while massive scale is possible, many applications can achieve high performance without over-engineering, emphasizing the importance of efficient design and leveraging serverless patterns.

## Key points
- **Pinterest Fleet:** Spans over 5000 EC2 instances, serving ~180 million requests/second with ~220 GB/s network throughput.
- **Riot Games:** Handles 500,000 events/second peak, generating 8 TB of data daily, using Kafka buffered to AWS.
- **Cloud/Architecture Trends:** Emphasis on serverless (AWS Lambda, Fargate) and avoiding unnecessary complexity (e.g., "microservice could have been a SQL query").
- **Performance Gains:** Go generics provided a 40% performance increase in Google B-Tree implementation.
- **Resource Utilization:** Intel reports CPU at 32% of IT power budget, memory at 14%, and peripherals at 20%.
- **Scale Perception:** One perspective suggests 99% of apps never exceed 1000 RPS, making massive scaling less necessary for most.
- **Cost Efficiency:** Branch grew 15X YoY while remaining fully serverless, with DynamoDB being the largest cost driver ($4k/mo).

## Why it matters
Software engineers and data practitioners should care because these points provide concrete benchmarks and architectural philosophies to guide design decisions, helping them determine when to over-engineer for scale versus optimizing for efficiency and cost.
