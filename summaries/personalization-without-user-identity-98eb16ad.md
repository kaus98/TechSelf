---
title: "Personalization without user identity"
article: "personalization-without-user-identity-98eb16ad.md"
source: "Airbnb Engineering (Medium)"
url: "https://medium.com/airbnb-engineering/personalization-without-user-identity-8e7891a1d486?source=rss----53c7c27702d5---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:01:53+00:00"
---

# Summary: Personalization without user identity

## Summary
Airbnb introduced Proximity Features to solve the cold-start problem for users arriving without individual history, allowing for personalization without relying on a persistent user identity. These features aggregate collective activity signals from nearby users into a compact "proximity key," which is immediately available for any geo-located user. This approach successfully enabled meaningful personalization for cold-start traffic on marketing landing pages and replaced generic fallbacks in Homepage AutoSuggest, showing directional gains concentrated among never-booked and dormant users.

## Key points
- **Proximity Features:** A new class of ML features that use aggregate activity patterns within a geographic bucket to provide signals for cold-start personalization.
- **Proximity Key:** A compact group key representing a local geographic cluster of approximately 1,000 users, encoding quantized latitude/longitude tile and an IP hash bucket index.
- **Feature Categories:** Features are computed daily across short-term engagement (e.g., top destinations), long-term booking patterns, and aggregate bucket metadata.
- **Adaptive Clustering:** A two-phase algorithm is used to create zoom-adaptive buckets, subdividing dense areas using IP hash buckets and coarsening sparse areas.
- **Stability:** The key partition is stable over time, and lookups at serving time are a soft dependency, ensuring personalization never blocks the core request path.
- **Privacy Design:** Features reflect a group of $\sim 1,000$ users, and the input excludes users who have not provided consent.
- **Benefits:** Demonstrated lifts on Marketing landing pages and replaced generic fallbacks in Homepage AutoSuggest, particularly benefiting never-booked and dormant users.

## Why it matters
Software engineers and data practitioners should care because this methodology provides a scalable, privacy-preserving pattern for injecting rich, location-aware signals into ML models when individual user history is absent. It offers a reusable solution to the cold-start problem that can be applied to any model conditioned on a user identifier.
