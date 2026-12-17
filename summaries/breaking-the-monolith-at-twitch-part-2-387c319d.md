---
title: "Breaking the Monolith at Twitch: Part 2"
article: "breaking-the-monolith-at-twitch-part-2-387c319d.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2022/04/12/breaking-the-monolith-at-twitch-part-2/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:37:13+00:00"
---

# Summary: Breaking the Monolith at Twitch: Part 2

## Summary
Twitch undertook a massive, multi-year migration ("Wexit") from a monolithic architecture to a microservices architecture, driven by the limitations of the existing codebase. Key challenges included slow builds, complex dependency management, and difficulty tracing errors, which were addressed by introducing an NGINX reverse proxy in front of a new Go-based API edge. By the end of 2018, all traffic was moved away from the monolith, resulting in independent, scalable services operating within "Tiny Bubbles" AWS accounts.

## Key points
- The migration campaign, "Wexit," began in 2015 and spanned from 2016 to 2018.
- The initial monolith was built using Rails, and the transition involved rewriting code into Go microservices.
- An NGINX reverse proxy was implemented to redirect traffic to a new Go API edge, defining a clear migration process (Develop $\rightarrow$ Replicate $\rightarrow$ Traffic Shift $\rightarrow$ Verify).
- The shift required developers to manage multiple repositories with different deploy cycles, introducing complexities like error handling, circuit breakers, and request tracing.
- Organizational alignment is critical, as Conway's law suggests service structure mirrors communication, but reorgs can create tech debt.
- The "long tail" of migration was addressed by a dedicated working group focusing on the final 20% of endpoints.
- Today, most teams own multiple services, and the standard deployment pattern is "Tiny Bubbles" (isolated AWS accounts).

## Why it matters
Software engineers and data practitioners should care because this case study provides a blueprint for tackling large-scale architectural decomposition, offering practical lessons on tooling, organizational impact, and managing the inevitable "long tail" of migration.
