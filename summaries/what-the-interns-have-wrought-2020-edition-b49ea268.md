---
title: "What the interns have wrought, 2020 edition"
article: "what-the-interns-have-wrought-2020-edition-b49ea268.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/what-the-interns-have-wrought-2020/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:51:17+00:00"
---

# Summary: What the interns have wrought, 2020 edition

## Summary
Jane Street interns in 2020 adapted their project structure to assign each intern to a single team for the entire summer, moving away from the previous model of two diverse projects. Key projects included building a Wireshark plugin for Async-RPC, developing an automatic sharding application for trading systems, and migrating from the Re2 to the Re regular expression library. These efforts resulted in immediate practical tools, performance improvements of 10%-20% in sharding, and a robust drop-in replacement for Re2.

## Key points
- **Async-RPC Dissector:** Henry built a Wireshark plugin for the internal Async-RPC protocol, including support for `Heartbeat`, `Query`, and `Response` messages.
- **Parsing Abstraction:** The plugin uses a monadic interface, allowing parsing logic to be abstracted from the concrete C API interactions.
- **Packet Reassembly:** The library supports seamless packet reassembly using `Parse.reassemble_packets_until`, handling truncated data.
- **Sharding Optimization:** Yulan developed an application to automatically shard trading systems, improving resource balancing.
- **Simulated Annealing:** The sharding solver utilized simulated annealing alongside a greedy algorithm, achieving 10%-20% better efficiency than manual heuristics.
- **Re2 to Re Migration:** Eric created the `Re_replace_re2` library as a drop-in replacement for the deprecated Re2 library.
- **AST Generation:** The migration leveraged the existing Re2 parser to generate an Abstract Syntax Tree (AST) in OCaml.
- **Testing Rigor:** Testing involved using Quickcheck for bisimulation-style checks and AFL (a fuzzer) to find bugs in the C++ parsing code.

## Why it matters
Software engineers and data practitioners should care because these projects demonstrate advanced techniques in protocol parsing, optimization algorithms, and technical debt management, providing reusable patterns for complex system development.
