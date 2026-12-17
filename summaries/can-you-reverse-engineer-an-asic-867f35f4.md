---
title: "Can you reverse engineer an ASIC?"
article: "can-you-reverse-engineer-an-asic-867f35f4.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/can-you-reverse-engineer-an-asic/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:44:21+00:00"
---

# Summary: Can you reverse engineer an ASIC?

## Summary
This article describes a technical puzzle where participants are given only the layout (GDS file) of a custom ASIC chip, along with sample inputs and outputs, and must reverse engineer it. The process involves recovering a netlist from the layout, determining the circuit's function, and finally using the understanding to find a specific target string value. The outcome is a challenge for engineers to solve this deep-dive hardware puzzle before the submission deadline of September 4th, 2026.

## Key points
- The puzzle provides the final mask (metal, routing, and active transistor layers) of a designed ASIC.
- The goal is threefold: recover a netlist, determine the circuit's purpose, and find a target string value.
- Pointers suggest looking at the physical arrangement of the circuit for functional hints.
- The design includes a section that generates the output but does not affect the "success" output, which can be ignored initially.
- Participants must simulate the underlying circuit to test their solutions and confirm the "success" output goes high.
- A warm-up example, a simple binary adder, is provided with its Verilog, netlist, and GDS file.
- Tools like KLayout or Magic VLSI can be used to open and inspect the GDS files.

## Why it matters
Software engineers and data practitioners, especially those interested in hardware acceleration or low-level systems, should care because this exercise mirrors real-world ASIC debugging and understanding complex hardware designs. It provides a practical challenge to move beyond pure code and understand the physical implementation of computation.
