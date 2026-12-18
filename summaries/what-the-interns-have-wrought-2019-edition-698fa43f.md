---
title: "What the interns have wrought, 2019 edition"
article: "what-the-interns-have-wrought-2019-edition-698fa43f.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/what-the-interns-have-wrought-2019/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:50:59+00:00"
---

# Summary: What the interns have wrought, 2019 edition

## Summary
Jane Street's 2019 intern cohort accomplished numerous projects, including developing *latviz* for latency visualization, *vcaml* for Neovim extension, and an LDAP library replacement. The key achievements include *latviz*'s temporal organization combining histograms and median plots, and *vcaml*'s use of Applicative interfaces to manage atomic RPC calls in Neovim. These tools improve developer efficiency by providing better visualization and type-safe editor integration, which is crucial for the company's high-performance trading infrastructure.

## Key points
- **latviz:** A plotting tool for visualizing latency data, organizing data temporally by combining a histogram and a median latency plot.
- **latviz components:** Features a high-level, type-safe wrapper over Highcharts (using OCaml GADTs), a webclient based on Incr\_dom, and a fast back-end using a commercial column-oriented database.
- **latviz data loading:** Includes a tool that efficiently down-samples network capture data using reservoir sampling before sending it to the server.
- **vcaml:** A library extending Neovim in OCaml, built to interface with Neovim's asynchronous RPC mechanism.
- **vcaml implementation:** Utilizes Angstrom and Faraday to generate low-level, type-safe bindings for Neovim's MessagePack APIs.
- **Applicative solution:** Solves the API design challenge of atomic RPC calls by implementing an Applicative interface, allowing type-safe composition of multiple calls (e.g., getting first and last lines atomically).
- **LDAP replacement:** An intern project to replace the aging `Ocamldap` library, which suffers from heavy Unix alarm usage, custom SSL implementation, and exception-heavy design.
- **Technology Stack:** Interns worked across various systems, including OCaml, Highcharts, Incr\_dom, and interacting with Windows infrastructure via Active Directory/LDAP.

## Why it matters
Software engineers and data practitioners should care because these projects directly enhance developer productivity through superior tooling (like *latviz* for performance analysis) and provide robust, modern libraries for core infrastructure tasks (like the new LDAP implementation).
