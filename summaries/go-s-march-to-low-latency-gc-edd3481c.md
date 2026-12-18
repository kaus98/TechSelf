---
title: "Go’s march to low-latency GC"
article: "go-s-march-to-low-latency-gc-edd3481c.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2016/07/05/gos-march-to-low-latency-gc-a6fa96f06eb7/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:13:30+00:00"
---

# Summary: Go’s march to low-latency GC

## Summary
Twitch's use of Go for its high-traffic chat system pushed the limits of the Go runtime, leading to significant garbage collection (GC) pause time improvements. Initial GC pauses were tens of seconds, which were reduced to around 200ms with Go 1.5, and further to about 100ms with Go 1.6. By sharing their experience, they helped the Go team achieve an additional speedup in Go 1.7, resulting in pauses generally under 70ms, achieving an overall improvement of over 30x.

## Key points
- Initial GC pauses in the chat system (circa Go 1.2) could freeze the application for tens of seconds.
- Upgrading to Go 1.5 (mostly-concurrent and incremental GC) reduced pause time from 2 seconds to around 200ms.
- Go 1.6 improved pauses to around 100ms by moving finalizer scanning into the concurrent mark phase.
- Disabling stack shrinking in Go 1.6 cut pauses in half again, resulting in 30-70ms pauses.
- Profiling with Linux's `perf` tool revealed that much of the pause time in Go 1.5 was spent in `runtime.gcMark` during mark termination.
- The kernel was observed migrating memory pages due to the GC's memory access patterns, specifically when calling `runtime.gcRemoveStackBarriers`.

## Why it matters
Software engineers and data practitioners using Go in latency-sensitive services should care because this demonstrates how deep profiling and collaboration with the runtime team can yield massive, measurable performance gains.
