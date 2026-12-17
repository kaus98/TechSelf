---
title: "Pickup in 3 minutes: Uber’s implementation of Live Activity on iOS"
article: "pickup-in-3-minutes-uber-s-implementation-of-live-activity-on-ios-f7849f1e.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/live-activity-on-ios/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:02:02+00:00"
---

# Summary: Pickup in 3 minutes: Uber’s implementation of Live Activity on iOS

## Summary
Uber implemented Apple's Live Activities feature in the Rider app to provide granular trip updates outside the main application. The team prioritized information into P0 (time to pick up/destination), P1 (vehicle/driver ID), and P2 (overall progress), which was crucial for designing for limited surfaces like the Dynamic Island. This implementation resulted in measurable improvements, including a 2.26% reduction in driver cancellations at pickup and a 2.13% reduction in rider cancellations at pickup.

## Key points
- Live Activities are a separate target from the main app, lacking direct networking and state access.
- The team prioritized information into P0, P1, and P2 categories based on user glanceability.
- Technical solutions involved using App Groups to serialize dynamic assets (like images) to disk for the Live Activity to read.
- The initial design relied on background app updates, but a shift to a backend service with Push Notifications was made to ensure reliability.
- Feature flags were passed to the Live Activity by reading them from disk at the main target's startup.
- A Domain Specific Language (DSL) was developed to ensure content consistency across iOS Live Activities and Android Push Notifications.
- The Dynamic Island required extreme conciseness, necessitating careful pixel-level design iteration.

## Why it matters
Software engineers and data practitioners should care because this showcases complex cross-target development, state management across app boundaries, and the necessity of designing data pipelines to support ephemeral, glanceable UI surfaces.
