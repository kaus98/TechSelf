---
title: "Building Menu Vision: Real-Time Dish Recognition"
article: "building-menu-vision-real-time-dish-recognition-47b5653f.md"
source: "Yelp Engineering Blog"
url: "https://engineeringblog.yelp.com/2026/08/building-menu-vision-real-time-dish-recognition.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:41:30+00:00"
---

# Summary: Building Menu Vision: Real-Time Dish Recognition

## Summary
Menu Vision is a system that uses AI, augmented reality, and text recognition to instantly identify dishes from a menu when a user points their camera at it, displaying associated photos and reviews. The system combines on-device ML, fuzzy matching, and a distributed data pipeline, successfully launching on both iOS and Android at the end of October 2025. Initial results showed promising engagement, increasing user retention, though challenges like strict matching accuracy and limited dish coverage were identified for future iteration.

## Key points
- **Core Functionality:** Instantly identifies dishes from a menu via camera input, showing associated Yelp photos and reviews.
- **Technical Stack:** Utilizes on-device ML, real-time computer vision, and fuzzy matching.
- **Data Sourcing:** Combines menu data from business owners, third-party partners, and inferred data from user photo captions.
- **Data Pipeline:** Data is combined, deduplicated, filtered (to include only dishes with photos), and stored in a Cassandra database for low-latency retrieval.
- **Client Optimization:** Prefetching and local storage of dish data are used to minimize latency, and Apple VisionKit provides real-time visual guidance.
- **Discovery Strategy:** Employs two methods: contextual prompts (server-side logic based on GPS/availability) and permanent entry points (photo search toolbar/business page menu).
- **Initial Results:** Validated the hypothesis by showing strong user adoption and increased retention for users who engaged with the feature.
- **Learnings:** Initial strict matching accuracy and inventory gaps were found to be limiting the number of surfaced dishes.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a successful, scalable pattern for integrating complex, real-time computer vision features into core user flows while managing data ingestion, low-latency retrieval, and intelligent feature surfacing.
