---
title: "Maxjourney: Pushing Discord’s Limits with a Million+ Online Users in a Single Server"
article: "maxjourney-pushing-discord-s-limits-with-a-million-online-users-in-a-single-serv-60d00a69.md"
source: "Discord Engineering"
url: "https://discord.com/blog/maxjourney-pushing-discords-limits-with-a-million-plus-online-users-in-a-single-server"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:29:57+00:00"
---

# Summary: Maxjourney: Pushing Discord’s Limits with a Million+ Online Users in a Single Server

## Summary
Discord has scaled its individual servers to handle approaching two million concurrent users by optimizing its Elixir-based fanout system. Key strategies included implementing "passive sessions," which reduced fanout work by 90% by only sending data to users who were actively engaged. Furthermore, the introduction of "relays" splits the fanout workload across multiple machines, allowing a single guild to serve large communities efficiently. These efforts have successfully pushed the limits of server throughput and responsiveness for massive communities like Midjourney's.

## Key points
- Discord uses a single Elixir process per guild as a central routing point, with separate processes ("sessions") for each connected user.
- The system faces quadratic growth in work, meaning the load increases proportionally to the square of the server size.
- "Passive sessions" were implemented, resulting in approximately 90% of user-guild connections in large servers being passive, significantly reducing fanout work.
- "Relays" were introduced to split fanout work across multiple machines, with each relay handling up to 15,000 connected sessions.
- Performance analysis involved "Wall time analysis" (stack traces) and instrumenting the event processing loop to track message processing times.
- Memory usage was analyzed using a custom helper library to sample large maps and lists, aiding in GC performance tuning.
- To maintain responsiveness, operations that iterate over all members are often offloaded to shared memory via ETS (Erlang Term Storage).

## Why it matters
Software engineers and data practitioners working on high-scale, concurrent systems should care because this demonstrates practical, multi-layered architectural patterns (passive routing, workload splitting, shared memory) for achieving massive throughput and low latency.
