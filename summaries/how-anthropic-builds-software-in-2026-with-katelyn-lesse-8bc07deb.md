---
title: "How Anthropic builds software in 2026 with Katelyn Lesse"
article: "how-anthropic-builds-software-in-2026-with-katelyn-lesse-8bc07deb.md"
source: "The Pragmatic Engineer"
url: "https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:19:57+00:00"
---

# Summary: How Anthropic builds software in 2026 with Katelyn Lesse

## Summary
Anthropic is revolutionizing its software engineering practices by rewriting its core Claude API from Python to Rust, leveraging AI agents throughout the development lifecycle. Key changes include using a Claude code review agent to triage pull requests and having a Claude agent shadow the API oncall rotation. The outcome is a more efficient engineering process, where engineers spend more time coordinating and building tooling, and traditional metrics like coding interview performance or project completion time are becoming less definitive.

## Key points
- Rewrote the 'Messages API' from a Python monolith to Rust in approximately five months.
- The Rust rewrite utilized shadowing against the existing Python API to ensure identical responses.
- A Claude code review classifier automatically decides if a PR needs human review, how many, and which team should review it.
- A Claude agent shadows the API oncall rotation, categorizing incoming alerts before humans are paged.
- New engineer onboarding is driven by asking Claude to explain systems, rather than traditional documentation reviews.
- Engineers spend more time building tooling (e.g., multi-agent Slack channels) to accelerate work.
- The coding interview is being phased out/augmented by experimenting with agent-assisted interviews.
- Project completion time is deemphasized for promotions, favoring evaluation of project impact (e.g., CPU usage saved).

## Why it matters
Software engineers and data practitioners should care because these practices demonstrate a tangible, high-scale blueprint for integrating AI into the daily workflow, shifting focus from manual coding to system design and agent orchestration.
