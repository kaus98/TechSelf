---
title: "Twitch goes to GopherCon 2016"
article: "twitch-goes-to-gophercon-2016-b139fa3c.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2016/08/04/twitch-goes-to-gophercon-2016-549e80a00504/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:46:03+00:00"
---

# Summary: Twitch goes to GopherCon 2016

## Summary
Twitch utilized the Go language in production for its chat server and various internal systems, highlighting the language's role in scaling the platform. Key takeaways from GopherCon 2016 included the utility of the Go Guru for static analysis, a proposed error-wrapping methodology by Dave Cheney, and advice on writing robust Go libraries. Overall, the conference reinforced the growing strength of the Go community and ecosystem, making it an exciting environment for engineers to contribute and learn.

## Key points
- Twitch runs its chat server and numerous internal systems using Go in production.
- Alan Donovan presented the Go Guru, a tool for quick static analysis of Go code, which aids in inspecting code and following channel operations.
- Dave Cheney proposed an error-handling methodology involving wrapping errors with context (stack traces) while allowing unwrapping to access the original error.
- Jack Lindamood advised Go library authors to prioritize predictable behavior, affecting configuration, zero values, global state, and context package usage.
- Michael Matloob detailed the Go contribution process, emphasizing that contributions include code, bug reports, and documentation improvements.

## Why it matters
Software engineers and data practitioners working with scalable backend systems should care because Go is a critical component of Twitch's infrastructure, and the presented tools and methodologies offer direct ways to improve code quality and debugging efficiency.
