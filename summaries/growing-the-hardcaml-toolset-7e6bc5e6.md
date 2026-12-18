---
title: "Growing the Hardcaml toolset"
article: "growing-the-hardcaml-toolset-7e6bc5e6.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/growing-the-hardcaml-toolset-index/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:14:13+00:00"
---

# Summary: Growing the Hardcaml toolset

## Summary
Jane Street has released a new set of Hardcaml libraries, which are claimed to be of higher quality than the old open-source release while supporting a superset of the previous functionality. These additions are accompanied by comprehensive documentation written in executable MDX files, which ensures documentation integrity by failing compilation upon API changes. The release includes various tools for circuit design, verification, simulation, and hardware integration, culminating in availability in the mainline opam repository with the v0.15 release.

## Key points
- The new Hardcaml version supports a superset of the old functionality and features improved testing stories.
- Documentation is provided via executable MDX files, which compile and validate against API changes.
- `hardcaml_circuits` offers various designs like arbiters, high-speed multipliers, and sorting networks.
- `hardcaml_xilinx_components` reads the Xilinx Unisims library to generate type-safe OCaml modules for basic FPGA components.
- `hardcaml_verify` provides tools for proving circuit properties using SAT solvers.
- `hardcaml_verilator` and `hardcaml_c` are high-speed simulator backends compatible with Cyclesim.
- `hardcaml_of_verilog` uses yosys to convert Verilog code into Hardcaml circuits.
- `hardcaml_fixed_point` introduces a hardware fixed-point datatype with rich arithmetic operations.

## Why it matters
Software engineers and data practitioners working with hardware description languages (HDL) in OCaml should care because these libraries provide ready-to-use, high-quality components for design, verification, and simulation.
