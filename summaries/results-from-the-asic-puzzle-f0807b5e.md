---
title: "Results from the ASIC puzzle"
article: "results-from-the-asic-puzzle-f0807b5e.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/asic-puzzle-results/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:08:30+00:00"
---

# Summary: Results from the ASIC puzzle

## Summary
The article details the results of a puzzle where participants reverse-engineered a small ASIC chip provided only with its GDS layout. The chip functions as a hardware checker for an 11x11 Star Battle puzzle, requiring exactly two stars in every row, column, and colored region without any two stars touching. Out of about 400 submissions, solvers employed various methods, leading to the successful output of the string `(* TWO STARS *)`.

## Key points
- The chip checks an 11x11 Star Battle puzzle, which requires two stars per row, column, and region, with no touching stars (including diagonally).
- Inputs are 121 cycles, and checks include 2-bit row/column counters, a 121-bit ROM for region mapping, and a delay line for adjacency.
- The output is obfuscated using an LFSR driven by the game board before being deobfuscated and emitted upon success.
- Solvers utilized tools like KLayout, Yosys, and Z3, often augmented with custom AI-written tools in languages like Python, Rust, and Haskell.
- Common solution paths involved extracting the netlist from the GDS layout, simulating the resulting circuit graph, or using SAT solvers to find the required input configuration.
- Notable approaches included working backward from the "success" output, dynamic exploration by applying impulses, and combining SAT solving with circuit analysis.

## Why it matters
Software engineers and data practitioners should care because this challenge demonstrates diverse, advanced techniques for hardware reverse engineering, from low-level netlist extraction to high-level constraint solving.
