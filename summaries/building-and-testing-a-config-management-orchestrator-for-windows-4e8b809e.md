---
title: "Building and testing a config management orchestrator for Windows"
article: "building-and-testing-a-config-management-orchestrator-for-windows-4e8b809e.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/config-management-orchestrator-for-windows/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:41:01+00:00"
---

# Summary: Building and testing a config management orchestrator for Windows

## Summary
The article details the development of a robust, centralized configuration management orchestrator for Windows, replacing a problematic distributed PowerShell system. The new system centralizes decision-making into a server, implemented using OCaml for parsing and logic, and utilizes a stateless F# agent on each host for execution. The transition was validated using an "audit mode" that compared the new system's decisions against the old system, revealing discrepancies like incorrect scheduling calculations and missed test-mode runs.

## Key points
- The original system used distributed PowerShell scripts, where configuration artifacts (condition + action) were processed per machine.
- The new system centralizes decision-making into a server, built on an existing Orchestrator.
- OCaml was used to build the parser for JSON meta-config files, providing robust testing and type-checking.
- A stateless F# agent runs on each host, communicating via RPC to the central Orchestrator service.
- The transition involved an "audit mode" client that tails the old system to compare its decisions against the new system's.
- The audit revealed bugs in the old system, such as incorrect overnight scheduling window computation and failure to run configs in test mode when out of schedule.
- The new system allows for phased rollouts via meta-config parameters (hostname regex, AD group, department, scheduling, phasing).
- A migration mechanism was devised to switch config scripts one by one from the old to the new system.

## Why it matters
Software engineers and data practitioners working with large-scale Windows infrastructure should care because this solution provides a more reliable, traceable, and manageable way to deploy and govern configurations compared to traditional, distributed methods.
