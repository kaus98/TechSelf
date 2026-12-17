---
title: "Can you reverse engineer our neural network?"
article: "can-you-reverse-engineer-our-neural-network-e4277e48.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/can-you-reverse-engineer-our-neural-network/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:44:33+00:00"
---

# Summary: Can you reverse engineer our neural network?

## Summary
The article details the process of reverse engineering a hand-designed, black-box neural network puzzle provided by Jane Street, which outputs 0 for the input "vegetable dog." The solver, Alex, moved from simple inspection of the last layer to complex methods like modeling the network as an Integer Linear Program (ILP) and then using SAT solvers. The ultimate realization was that the network implemented a specific, irreversible function—MD5 hashing—which allowed the problem to be framed as finding an input that produces a predetermined hash.

## Key points
- The puzzle provided a complete specification of a neural network (`model.pt`) designed to output 0 for the input "vegetable dog."
- Initial inspection revealed the network used hand-designed, integer weights, suggesting a specific computation rather than random training.
- The second-to-last layer was found to be checking if a 16-byte input vector ($v$) was equal to a reference number ($x$), using three copies ($v-x-1, v-x, v-x+1$) and specific weights (1, -2, 1).
- The network was initially modeled as an ILP, reducing the variable count from millions to 75,000 after applying reductions like identity matrix collapsing.
- Further analysis switched to a SAT solver, reducing the program to 20,000 variables after a day of computation.
- The solver hit a wall, leading the solver to hypothesize the network implemented an irreversible function, which was confirmed to be MD5 hashing based on periodic layer widths (32 blocks of length 48).
- The final step involved mapping network neurons to MD5 variables and investigating a "glitch" that occurred for inputs longer than 32 characters.

## Why it matters
Software engineers and data practitioners should care because this demonstrates that even when a network is fully specified, complex, non-linear, and intentionally designed structures require sophisticated mechanistic interpretability tools (ILP modeling, SAT solving, and structural pattern recognition) to fully understand its function.
