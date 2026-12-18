---
title: "How Discord Scaled Elixir to 5,000,000 Concurrent Users"
article: "how-discord-scaled-elixir-to-5-000-000-concurrent-users-960e481f.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-scaled-elixir-to-5-000-000-concurrent-users"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:19:42+00:00"
---

# Summary: How Discord Scaled Elixir to 5,000,000 Concurrent Users

## Summary
Discord built its infrastructure using Elixir on the Erlang VM to handle high concurrency and real-time demands, scaling to nearly five million concurrent users and millions of events per second. Key challenges involved optimizing message fanout, speeding up consistent hashing lookups, and managing request back pressure. Through innovations like Manifold, FastGlobal, and Semaphore, Discord successfully mitigated performance bottlenecks, ensuring system stability during massive load spikes.

## Key points
- The system relies heavily on pub/sub, where session processes communicate with guild processes via remote Erlang nodes.
- Initial message fanout was slow due to high reduction cost (30μs to 70us per send/2 call), leading to 900ms to 2.1s event publishing times during peak load.
- **Manifold** was developed to distribute message sending across remote nodes, reducing network traffic and CPU cost while maintaining linearizability.
- For fast access to consistent hashing rings, Discord moved from C-ported libraries to pure Elixir, then leveraged **mochiglobal** to achieve a lookup cost of just 0.3us.
- **FastGlobal** is Discord's implementation of mochiglobal, tailored for Elixir and avoiding atom creation.
- **Semaphore** was created using `ets.update_counter/4` to prevent session processes from overwhelming the guild registry with retrying requests, thus avoiding cascading outages.

## Why it matters
Software engineers and data practitioners building highly concurrent, distributed systems should care because this article provides concrete, production-hardened patterns for optimizing message passing, data access, and request flow within the Erlang/Elixir ecosystem.
