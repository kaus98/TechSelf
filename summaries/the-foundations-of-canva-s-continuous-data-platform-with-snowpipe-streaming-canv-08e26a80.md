---
title: "The foundations of Canva’s continuous data platform with Snowpipe Streaming - Canva Engineering Blog"
article: "the-foundations-of-canva-s-continuous-data-platform-with-snowpipe-streaming-canv-08e26a80.md"
source: "Canva Developers Blog (Engineering)"
url: "https://www.canva.dev/blog/engineering/snowpipe-streaming/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:23:41+00:00"
---

# Summary: The foundations of Canva’s continuous data platform with Snowpipe Streaming - Canva Engineering Blog

## Summary
Canva built a continuous data platform by leveraging Snowflake's Snowpipe Streaming to address scaling, speed, and correctness challenges faced by their growing product analytics. Initially relying on AWS Data Firehose to land data in S3, they reduced costs by 30% by switching to Firehose Direct PUT. The ultimate solution involves using Snowpipe Streaming to stream data directly into Snowflake from Kinesis Data Streams, bypassing intermediate file staging and achieving low-latency ingestion.

## Key points
- Canva's monthly active users have grown from 60 million to over 200 million, driving the need for a scalable analytics platform.
- The platform's core goals are answering bigger questions cost-effectively, faster, and with greater correctness.
- Initial data flow used AWS Data Firehose to land data in S3, which suffered from the "small files problem."
- Switching from Kinesis Data Streams to Firehose Direct PUT reduced data landing costs by 30%.
- Snowpipe Streaming allows low-latency data ingestion by streaming rows directly into Snowflake, bypassing file staging.
- The topology involves Java workers using Kinesis Data Streams, which feeds into Snowpipe Streaming channels.
- Costs for Snowpipe Streaming include a charge per client (0.01 credits/hour) and a computation cost for format migration.
- Canva integrated Kinesis Data Streams using the Kinesis Client Library (KCL) for pragmatic implementation.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust, cost-optimized pattern for real-time data ingestion, specifically showing how to move beyond traditional batch/file-based loading using Snowpipe Streaming.
