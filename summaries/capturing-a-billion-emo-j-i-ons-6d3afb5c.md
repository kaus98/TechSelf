---
title: "Capturing A Billion Emo(j)i-ons"
article: "capturing-a-billion-emo-j-i-ons-6d3afb5c.md"
source: "High Scalability"
url: "https://highscalability.com/capturing-a-billion-emo-j-i-ons/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:45:01+00:00"
---

# Summary: Capturing A Billion Emo(j)i-ons

## Summary
Hotstar built an in-house system, ***Emojis***, to handle the real-time collection and display of billions of user-submitted emojis during live events, which was necessary due to performance and cost issues with a third-party service. The architecture leverages horizontal scalability, decomposition, and asynchronous processing to manage high traffic. This system has captured over 6.5 Billion emojis to date and was extended to power the **Voting** feature, handling around 3 Billion votes.

## Key points
- The system supports real-time collection and display of audience mood via emoji swarms.
- Key design principles include horizontal scalability (using load balancers and auto-scaling), decomposition, and asynchronous processing.
- Client requests are handled via HTTP API, feeding into a **Message Queue** (chosen as **Kafka** due to high throughput, availability, and low latency).
- The message writing process uses **Golang** with **Goroutines** and **Channels**, flushing data every `500ms` with a max batch size of `20000`.
- Data processing is achieved using **Spark** streaming jobs, aggregating data over a 2-second batch interval and writing results to another Kafka queue.
- Data delivery to users is managed via an internal **PubSub** infrastructure, consuming normalized data from Kafka.
- The system was extended to support **Voting** features, which currently powers polls and trivia for shows like **Dance Plus** and **Bigg Boss**.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a robust, highly scalable blueprint for handling massive, real-time, user-generated data streams. It demonstrates practical application of Kafka, Spark, and Golang for mission-critical features.
