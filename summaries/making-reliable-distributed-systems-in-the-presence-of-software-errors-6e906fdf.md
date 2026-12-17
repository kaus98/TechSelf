---
title: "Making reliable distributed systems in the presence of software errors"
article: "making-reliable-distributed-systems-in-the-presence-of-software-errors-6e906fdf.md"
source: "Distributed Systems & Data Papers"
url: "https://erlang.org/download/armstrong_thesis_2003.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:48:29+00:00"
---

# Summary: Making reliable distributed systems in the presence of software errors

## Summary
This thesis addresses the central problem of building reliable distributed systems despite the presence of software errors in the components. The research resulted in the development of the Erlang programming language and the OTP (Open Telecom Platform) design methodology and libraries. The technology has been successfully used in major products, including an Ericsson AXD301 product with over a million lines of Erlang code, which is considered one of the most reliable products ever made by Ericsson. The outcome demonstrates that fault-tolerant systems can be constructed by satisfying specific requirements in the language and its accompanying libraries.

## Key points
- The research program began in 1981 to find better ways of programming Telecom applications.
- The solution involves the Erlang programming language and the OTP design methodology/libraries.
- System requirements are met by features in the programming language or in its standard libraries.
- Erlang supports concurrency-oriented programming (COPL) features like process isolation and message passing.
- Key Erlang features include sequential programming constructs (e.g., pattern matching, tail recursion) and concurrent programming mechanisms (e.g., processes, ports).
- Fault tolerance is achieved through mechanisms like exceptions, `catch`, `exit`, `throw`, and process linking/monitoring.
- Programming techniques include supervision hierarchies (linear and and/or) and the use of Behaviours, Generic Servers, and Event Managers.
- Case studies confirm reliability, notably the Ericsson AXD301, which has over a million lines of Erlang code.

## Why it matters
Software engineers and data practitioners working on large-scale, fault-tolerant distributed systems should care because this work provides a proven, comprehensive framework (Erlang/OTP) for designing and building systems that maintain reasonable behavior even when internal software errors occur.
