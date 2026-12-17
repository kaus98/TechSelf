---
title: "Leveling Up Customer Experience Monitoring at Twitch: The QoUX Journey"
article: "leveling-up-customer-experience-monitoring-at-twitch-the-qoux-journey-bd12bcd0.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2025/06/26/the-qoux-journey/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:44:35+00:00"
---

# Summary: Leveling Up Customer Experience Monitoring at Twitch: The QoUX Journey

## Summary
Twitch implemented Quality of User Experience (QoUX) to address the blind spot in monitoring how users actually experience the platform, which traditional backend metrics often miss. QoUX is a configurable framework that monitors client-side events in real-time, enabling faster detection of user-impacting issues. By leveraging this system, Twitch detected an experimental bug disabling a multi-month subscription button within 25 minutes of deployment, significantly improving response times.

## Key points
- QoUX monitors client-side experiences using specialized telemetry signals emitted from user devices (web, mobile, console).
- The framework addresses challenges like high data volume, privacy, reliability across diverse clients, and development complexity.
- Events are streamed to Kinesis, processed by Lambda functions (filtering, transforming, aggregating), and published to CloudWatch.
- Real-time alerting uses adaptive thresholds and ML models trained on historical data, going beyond static thresholds.
- Key use cases include monitoring Subscriptions, Gifting, and Checkout availability/latencies.
- During a feature launch, QoUX identified an unexpected surge in subscription cancellations within 10 minutes.
- The unified cross-team monitoring approach reduced mean time to detection by approximately 40%.

## Why it matters
Software engineers and data practitioners should care because QoUX provides the necessary layer of observability to move beyond "is the service up?" to "is the user having a good experience?", leading to faster incident response and better product decisions.
