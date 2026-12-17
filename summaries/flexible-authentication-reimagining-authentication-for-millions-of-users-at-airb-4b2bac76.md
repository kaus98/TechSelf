---
title: "Flexible Authentication: Reimagining authentication for millions of users at Airbnb"
article: "flexible-authentication-reimagining-authentication-for-millions-of-users-at-airb-4b2bac76.md"
source: "Airbnb Engineering (Medium)"
url: "https://medium.com/airbnb-engineering/flexible-authentication-reimagining-authentication-for-millions-of-users-at-airbnb-3a8a4c917137?source=rss----53c7c27702d5---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:08:35+00:00"
---

# Summary: Flexible Authentication: Reimagining authentication for millions of users at Airbnb

## Summary
Airbnb implemented "Flexible Authentication" to address the structural challenge of supporting diverse, irregular user session patterns across its two-sided marketplace. The core concept is the "Identify first then Challenge" model, where the server dynamically selects the easiest login challenge based on user context. This server-driven architecture, enhanced by a "Challenge Picker," led to a 60% code reduction and a 2.6% rise in successful authentication rates, significantly improving the user experience.

## Key points
- **Identify first then Challenge Model:** The flow is split into two stages: identifying the user first, then having a configurable policy engine select the most likely successful challenge.
- **Server-Driven Decision Making:** The client never decides the challenge; the server dictates it, allowing per-region tuning without client code deployments.
- **Challenge Picker:** A server-driven component that returns a ranked list of alternative challenges, allowing users to adapt the flow instead of restarting upon failure.
- **Server-Driven Screens:** Every step (identifier input, challenge, etc.) is a screen defined entirely by server response, simplifying client state management.
- **Results:** Achieved a 60% code reduction and a 100KB reduction in the web client bundle.
- **Velocity:** Reduced the turnaround time for experiments from weeks to days by making flow rules live behind server responses.
- **Metrics:** Increased successful authentication rate by 2.6%, reduced duplicate accounts by 27%, and cut OTP costs by roughly 11%.

## Why it matters
Software engineers and data practitioners should care because this pattern—moving the decision boundary from the client to the server—unlocks massive iteration speed and resilience for any globally scaled flow. It proves that architectural flexibility directly translates into measurable product improvements.
