---
title: "How to shuffle a big dataset"
article: "how-to-shuffle-a-big-dataset-9a54cd84.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/how-to-shuffle-a-big-dataset/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:21:58+00:00"
---

# Summary: How to shuffle a big dataset

## Summary
The article details a 2-pass algorithm for shuffling very large datasets that do not fit into RAM, which is crucial for problems with massive amounts of data and low signal-to-noise ratios. The process involves first distributing the $n$ data points into $M$ piles (the first pass) and then shuffling each pile individually before appending it to the final output (the second pass). This linear-time algorithm is shown to be significantly faster—1000 times faster in the author's tests—than random access shuffling, making large-scale data processing feasible.

## Key points
- The core method is a 2-pass shuffle algorithm for datasets too large for RAM.
- **First Pass:** Data $x_0, \dots, x_{n-1}$ is distributed into $M$ piles ($p_0, \dots, p_{M-1}$) by assigning each point to a random pile.
- **Second Pass:** Each pile $p_j$ is shuffled in RAM (e.g., using Fisher-Yates) and then appended to the final output.
- The algorithm is linear time, dominated by reading and writing each data point twice in external storage.
- Oversized piles can be managed by setting $M$ such that the expected size plus $6\sqrt{s}$ (where $s$ is expected size) can fit in RAM, keeping the probability of failure low ($\approx 10^{-6}$).
- The process can be parallelized by running the first pass across multiple input files and then combining the resulting piles.
- The 2-pass shuffle is equivalent to sorting by a random uniform number ($U_i$) associated with each point, making it an unbiased permutation.

## Why it matters
Software engineers and data practitioners dealing with billion-scale datasets should care because this algorithm transforms the problem from "infeasible" to "feasible," providing a massive performance advantage over naive random access methods.
