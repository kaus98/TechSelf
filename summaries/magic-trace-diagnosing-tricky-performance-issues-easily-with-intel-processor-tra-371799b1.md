---
title: "Magic-trace: Diagnosing tricky performance issues easily with Intel Processor Trace"
article: "magic-trace-diagnosing-tricky-performance-issues-easily-with-intel-processor-tra-371799b1.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/magic-trace/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:29:26+00:00"
---

# Summary: Magic-trace: Diagnosing tricky performance issues easily with Intel Processor Trace

## Summary
Magic-trace is a tool built to simplify the use of Intel Processor Trace (IPT), a hardware technology that records program execution flow with timing accuracy down to $\sim 30\text{ns}$. It allows users to capture a trace leading up to an instrumented function call and visualize the call stack on a timeline, even zooming in to nanosecond granularity. The tool is easy to use, requiring only a function call or fuzzy-finder selection, and outputs traces viewable in Google's Perfetto viewer. This enables users to diagnose tricky performance issues that are difficult to solve with standard sampling or instrumentation profilers.

## Key points
- **IPT Capability:** Records program execution flow and timing with accuracy around $30\text{ns}$.
- **Magic-trace Functionality:** Captures traces leading up to a chosen function call and visualizes the call stack on a timeline.
- **Usage Simplicity:** Users add `Magic_trace.take_snapshot` to code or use a fuzzy-finder to select a function.
- **Visualization:** Traces are viewed in Google's Perfetto trace viewer, supporting deep zooming (e.g., down to $500\text{ns}$).
- **Comparison to Profilers:** Superior to sampling profilers for diagnosing high-latency events where the sampling interval ($\sim 250\mu\text{s}$) is too coarse.
- **Comparison to Instrumentation:** Offers lower overhead than full instrumentation, avoiding the risk of tripling the cost of every function call.
- **Implementation Evolution:** Initially wrapped around the Linux `perf` tool (using `SIGUSR2`), later transitioned to direct use of `perf_event_open` and Intel's `libipt`.
- **Seamless Triggering:** Achieved zero-overhead attachment and function-specific triggering using hardware breakpoints via `perf_event_open`.

## Why it matters
Software engineers and data practitioners working on high-performance, latency-sensitive systems should care because Magic-trace provides an unparalleled, low-overhead method to pinpoint exactly where time is spent during critical, short execution segments.
