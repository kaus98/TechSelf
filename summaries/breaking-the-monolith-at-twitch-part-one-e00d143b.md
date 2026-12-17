---
title: "Breaking the Monolith at Twitch: Part One"
article: "breaking-the-monolith-at-twitch-part-one-e00d143b.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2022/03/30/breaking-the-monolith-at-twitch/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:37:24+00:00"
---

# Summary: Breaking the Monolith at Twitch: Part One

## Summary
Twitch transitioned from a monolithic architecture, built initially with Ruby on Rails, due to performance bottlenecks as its user base grew. The core issue was that large events caused slowdowns across the entire system, exemplified by the chat service on 8 machines. The migration began with experimentation, leading to the adoption of Go, and the first production microservices were the Pubsub server and the Jax video listing service.

## Key points
- **Monolith Definition:** A single build of unified code sharing the same server, file system, and database.
- **Microservices Definition:** Smaller, separate code modules, each with its own function and usually residing on its own server, communicating via APIs.
- **Initial Bottleneck:** Performance issues in core systems (API, video, chat, etc.), particularly with chat channels slowing down the host machine.
- **Early Attempts:** Initial attempts included using Sidekiq over RabbitMQ (still within Rails) and extracting chat into a NodeJS service, before settling on Python with Tornado.
- **Go Adoption:** Engineers validated Go's readiness for production through an experiment that saturated the browser with chat messages.
- **First Microservices:** The first production microservice was a small, single-threaded Pubsub server, which was later replaced by a Go implementation doubling performance-per-thread.
- **Jax Service:** The next key microservice, Jax, was built to list top livestreams, demonstrating proper separation of concerns from the main video system.
- **Frontend Evolution:** The frontend evolved from server-side rendering (jQuery) to a client-side SPA using Ember.js, and later React.js.

## Why it matters
Software engineers and data practitioners should care because this case study details the practical, iterative process of breaking down a large-scale monolith, offering lessons on technology choices (Python $\rightarrow$ Go) and architectural patterns (Pubsub $\rightarrow$ Jax).
