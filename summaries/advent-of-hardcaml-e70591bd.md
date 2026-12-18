---
title: "Advent of Hardcaml"
article: "advent-of-hardcaml-e70591bd.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/advent-of-hardcaml-2024/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T09:58:18+00:00"
---

# Summary: Advent of Hardcaml

## Summary
Jane Street ran an Advent of FPGA Challenge for 2025, receiving over 200 submissions across various HDL languages and platforms. The project heavily utilized Hardcaml, an open-source HDL embedded in OCaml, to allow for the implementation of complex software algorithms in hardware. By leveraging Hardcaml's features, the team successfully demonstrated efficient hardware design, exemplified by implementing a superpipelined brute-force search for Day 7's puzzle, enabling the testing of hundreds of millions of combinations per second.

## Key points
- The 2025 Advent of FPGA Challenge saw over 200 submissions across diverse HDL languages and hardware platforms.
- Hardcaml is an open-source HDL embedded in OCaml, providing simulation backend and RTL compilation within OCaml.
- Hardcaml's strong type system and metaprogramming allow for concise, reusable, and type-safe circuit implementation.
- The project targeted the Lattice ECP5 FPGA chip using the Yosys + NextPNR toolchain.
- Day 4's sliding window puzzle was elegantly solved using a higher-order function to construct variable-dimension sliding windows.
- Day 7 featured a superpipelined brute-force search, allowing one attempt per clock cycle to test massive operator combinations.
- An extensible OCaml interface was defined to easily integrate new puzzle solutions into the project structure.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how high-level software techniques (like functional programming and metaprogramming) can be applied directly to hardware design, leading to more efficient and readable FPGA development.
