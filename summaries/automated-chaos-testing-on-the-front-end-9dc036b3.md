---
title: "Automated Chaos Testing on the Front-end"
article: "automated-chaos-testing-on-the-front-end-9dc036b3.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2022/01/10/automated-chaos-testing-on-the-front-end/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:28:40+00:00"
---

# Summary: Automated Chaos Testing on the Front-end

## Summary
Chaos engineering, the practice of simulating failures to optimize system resiliency, was applied to Twitch's front-end to answer how clients behave when backend services fail. The system automates this by using a "Chaos Mode" header to inject failures into GraphQL calls and tracing calls to discover which services to target. This results in quantifiable resilience scores for each client, allowing teams to track improvements and identify weaknesses, such as an initial 64% score for iOS.

## Key points
- Chaos engineering simulates failures to measure system resiliency, moving beyond backend focus to the front-end.
- Failures are simulated by injecting errors via a special "Chaos Mode" header in staging GraphQL calls.
- A two-step automation process was developed: 1) Run tests with tracing enabled to discover involved services, and 2) Run Chaos Mode tests forcing failures for each discovered service.
- Tracing is achieved using a debug header that records internal service dependency calls at the GraphQL resolver layer.
- Resilience scores are calculated as a percentage of successful user flows despite a service failure.
- The system captures API call details (including specific error fields) and screenshots for diagnosis.
- An initial dashboard comparison showed Android at 82% resilience versus iOS at 64%.
- Future plans include tracing secondary service calls and failing multiple services simultaneously.

## Why it matters
Software engineers and data practitioners, especially those working on client-side resilience, should care because this methodology provides a quantifiable, automated way to prove system robustness against real-world backend failures.
