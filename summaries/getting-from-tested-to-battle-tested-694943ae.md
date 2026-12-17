---
title: "Getting from tested to battle-tested"
article: "getting-from-tested-to-battle-tested-694943ae.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/getting-from-tested-to-battle-tested/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:14:29+00:00"
---

# Summary: Getting from tested to battle-tested

## Summary
Testing is crucial for software reliability, but real-world chaos means tests are only approximations, necessitating a shift from merely "tested" to "battle-tested." Jane Street, using its internal distributed system Aria, adopted Antithesis to fill gaps left by traditional testing methods. This platform runs the system in a deterministic VM while injecting manufactured chaos, successfully surfacing previously unknown bugs, such as one causing an unexpected container shutdown.

## Key points
- Aria is a low-latency shared message bus with strong ordering and reliability guarantees.
- Jane Street employs an extensive testing toolbox including Unit, Integration, Quickcheck, Version Skew, Fuzz (using AFL), Lab, and Chaos testing.
- Antithesis runs the entire system in a deterministic hypervisor, adding manufactured chaos to explore failure scenarios.
- Antithesis allows for replaying events to return to a specific state for deep investigation.
- The platform enables interaction with the system using real client code within the virtual environment.
- The exploration engine allows the system to rewind time and focus on branches of code that exhibit rare or interesting states.
- A real bug example involved an unexpected container shutdown, traced back to a state caused by a randomly killed service.
- Debugging involved using Antithesis's environment to run `tcpdump` after rewinding time to capture exact traffic.

## Why it matters
Software engineers and data practitioners should care because this methodology provides a robust path to finding subtle, production-like bugs that standard testing often misses, significantly increasing confidence in evolving complex systems.
