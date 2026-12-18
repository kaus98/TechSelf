---
title: "How Discord Stores Billions of Messages"
article: "how-discord-stores-billions-of-messages-50f9aa33.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-stores-billions-of-messages"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:19:59+00:00"
---

# Summary: How Discord Stores Billions of Messages

## Summary
Discord migrated from MongoDB to Cassandra to handle the massive, ever-increasing volume of user-generated chat messages, which reached over 120 million as of the article's writing. The key challenges involved serving highly random read patterns efficiently and ensuring linear scalability. The migration successfully demonstrated sub-millisecond writes and under 5-millisecond reads, though a major issue arose six months later due to a single large partition causing constant "stop-the-world" GC pauses.

## Key points
- The original system used a single MongoDB replica set, storing messages with a compound index on `channel_id` and `created_at`.
- Read/write patterns were determined to be roughly 50/50, with varied access needs across voice, private text, and large public servers.
- Cassandra was chosen for its linear scalability, automatic failover, low maintenance, and open-source nature.
- The initial data model used `(channel_id, message_id)` as the primary key, but large partitions (over 100MB) necessitated a time-bucketing strategy.
- The final partition key became `((channel_id, bucket), message_id)` to bound partition sizes to under 100MB.
- The system operates on eventual consistency (AP), requiring handling of race conditions (e.g., edit/delete) by validating required columns like `author_id`.
- Writes are optimized by only writing non-null values to avoid generating unnecessary "tombstones" during upserts.
- Performance testing showed writes were sub-millisecond and reads were under 5 milliseconds consistently.

## Why it matters
Software engineers and data practitioners should care because this case study details a robust, high-scale migration from a document store (MongoDB) to a distributed NoSQL key-value store (Cassandra), providing concrete lessons on data modeling, consistency trade-offs, and performance tuning at massive scale.
