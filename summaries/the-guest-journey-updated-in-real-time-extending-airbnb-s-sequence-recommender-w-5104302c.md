---
title: "The guest journey, updated in real time: extending Airbnb’s sequence recommender with Chronon"
article: "the-guest-journey-updated-in-real-time-extending-airbnb-s-sequence-recommender-w-5104302c.md"
source: "Airbnb Engineering (Medium)"
url: "https://medium.com/airbnb-engineering/the-guest-journey-updated-in-real-time-extending-airbnbs-sequence-recommender-with-chronon-8f1582578553?source=rss----53c7c27702d5---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:24:39+00:00"
---

# Summary: The guest journey, updated in real time: extending Airbnb’s sequence recommender with Chronon

## Summary
Airbnb updated its sequence recommender to provide more relevant search results instantly by integrating two new Chronon capabilities: Push Mode and Near-real-time Model Transform. This shift moves the system from a daily batch update cycle to a near-real-time process, reducing embedding staleness from nearly two days to under a minute. This resulted in a +1.67% improvement in offline NDCG and an approximate one-third of a percent increase in uncancelled bookings online.

## Key points
- The original system used a daily batch job to update guest embeddings from booking, review, and browsing data.
- Staleness was caused by both the daily batch schedule and internal processing lag (up to two days).
- **Push Mode** allows streaming jobs to publish lightweight notifications immediately upon committing a new feature value, triggering downstream actions.
- **NRT Model Transform** enables running model inference (the Transformer sequence encoder) directly within the streaming pipeline.
- The combined pipeline captures activity, signals readiness via Push Mode, and runs inference immediately via NRT Model Transform.
- Offline evaluation showed a +1.67% improvement in Normalized Discounted Cumulative Gain (NDCG) over the daily-batch baseline.
- Online A/B tests confirmed an approximately one-third of a percent increase in uncancelled bookings.
- Both capabilities are contributed back to the open-source Chronon repository.

## Why it matters
Software engineers and data practitioners working with large-scale ML feature platforms should care because these capabilities (Push Mode and NRT Model Transform) provide a proven, general-purpose foundation for building any near-real-time modeling effort.
