---
title: "Tracing Discord's Elixir Systems (Without Melting Everything)"
article: "tracing-discord-s-elixir-systems-without-melting-everything-e94ffef5.md"
source: "Discord Engineering"
url: "https://discord.com/blog/tracing-discords-elixir-systems-without-melting-everything"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:29:19+00:00"
---

# Summary: Tracing Discord's Elixir Systems (Without Melting Everything)

## Summary
Discord achieves instantaneous chat experiences by running each server (guild) independently using Elixir's concurrency mechanisms. While metrics and "guild timings" provide detailed insights, they lack full end-to-end context, leading to the development of a custom distributed tracing solution. This solution, built atop OpenTelemetry, was necessary because Elixir's native message passing lacks an out-of-the-box metadata layer, resulting in the creation of the "Transport" library to propagate trace context across processes.

## Key points
- Discord runs each guild as an independent Elixir process communicating via message passing.
- Observability starts with metrics (action frequency/duration) and detailed "guild timings" (minute-by-minute action distribution).
- Distributed tracing is required to see the full end-to-end performance story across services.
- OpenTelemetry's Erlang/Elixir library was used for instrumentation, allowing spans to be wrapped around key operations.
- The challenge was propagating trace context across arbitrary Elixir messages, as there is no native metadata layer.
- The custom "Transport" library solves this by wrapping messages in an `Envelope` structure.
- Transport provides `wrap_message` and `handle_message` functions to manage context propagation.
- Transport offers drop-in replacements for `GenServer` call/cast functions, enabling zero-downtime integration.

## Why it matters
Software engineers and data practitioners working with highly concurrent, message-passing systems (like Erlang/Elixir) should care because this demonstrates the necessary architectural pattern—building custom transport layers—to achieve true end-to-end observability.
