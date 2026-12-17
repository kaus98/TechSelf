---
title: "The Quest for Fresher Stream Summaries"
article: "the-quest-for-fresher-stream-summaries-5e2bae9f.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2021/09/16/the-quest-for-fresher-stream-summaries/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:26:58+00:00"
---

# Summary: The Quest for Fresher Stream Summaries

## Summary
Twitch migrated its creator stream summary generation from a legacy batch processing system to a streaming analytics architecture, which went live in April 2020. This shift dramatically improved performance, reducing the delay for 99.99% of creators from up to 1.5 hours to within 20 minutes and eliminating persistent issues with incorrect or missing summaries. The implementation involved migrating batch orchestration to Airflow and utilizing Druid and Flink to handle real-time data aggregation and session generation.

## Key points
- The migration replaced a legacy batch system with a streaming analytics approach for creator stream summaries.
- Before the change, creators waited up to 1.5 hours for summaries; now, 99.99% receive emails within 20 minutes.
- The process was orchestrated using Airflow, allowing queries to run every 30 minutes instead of every 45 minutes, and enabling controlled parallelism.
- The complex `create_sessions` query, which previously caused bugs, was addressed using Flink's session window abstraction and custom triggers/ProcessWindow functions.
- The system is designed to be idempotent, with Airflow triggering a daily Flink job to regenerate sessions from S3, ensuring reliable backfilling.
- Sessions are stored in a DynamoDB table, utilizing a global secondary index for efficient querying and reconciliation.
- The solution involved using Druid to aggregate metrics from Kinesis and Flink to generate stream sessions based on 15-minute gaps and 24-hour segmentation rules.

## Why it matters
Software engineers and data practitioners should care because this project demonstrates a successful, high-impact migration from batch to streaming, showcasing how tools like Airflow, Flink, and Druid solve real-world latency and data integrity problems.
