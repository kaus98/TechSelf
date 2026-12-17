---
title: "Space/Time Trade-offs in Hash Coding with Allowable Errors"
article: "space-time-trade-offs-in-hash-coding-with-allowable-errors-18a38e5e.md"
source: "Distributed Systems & Data Papers"
url: "https://www.cs.princeton.edu/courses/archive/spr05/cos598E/bib/p422-bloom.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:17:56+00:00"
---

# Summary: Space/Time Trade-offs in Hash Coding with Allowable Errors

## Summary
This paper analyzes trade-offs between space (hash area size), reject time, and allowable error frequency in hash coding for membership testing. Two new methods are introduced to reduce required hash area size by tolerating a small fraction of false positives (errors of commission). Analysis shows that allowing errors permits a much smaller hash area to be used without increasing reject time, which is crucial for applications where core residency is infeasible.

## Key points
- The paradigm problem is testing messages for membership in a set using hash coding.
- Three computational factors are considered: hash area size (space), reject time (average time to reject a nonmember), and allowable error frequency.
- **Method 1:** Uses smaller cells containing codes instead of entire messages; cell size depends on the permissible error fraction ($P$).
- **Method 2:** Treats the hash area as $N$ individual addressable bits, setting bits to 1 for messages hashed into them.
- Allowing errors permits a smaller hash area without increasing reject time.
- The error fraction $P$ is defined as $P = (n_a - n) / (n_t - n)$, where $n_a$ is accepted members, $n$ is actual members, and $n_t$ is total message space.

## Why it matters
Software engineers and data practitioners should care because these methods enable the use of hash coding in large-scale applications where conventional error-free methods require hash areas too large to fit in fast core memory.
