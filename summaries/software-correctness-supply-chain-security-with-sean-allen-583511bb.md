---
title: "Software correctness & supply chain security, with Sean Allen"
article: "software-correctness-supply-chain-security-with-sean-allen-583511bb.md"
source: "The Pragmatic Engineer"
url: "https://newsletter.pragmaticengineer.com/p/software-correctness"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:17:04+00:00"
---

# Summary: Software correctness & supply chain security, with Sean Allen

## Summary
The conversation explores software correctness, arguing that it is fundamentally about whether a program performs as expected, often formalized through "invariants." Sean Allen suggests that while testing is useful for verifying functionality, it is a late-stage activity, and the focus should be on preventing incorrect states from being expressible in the language itself. The discussion highlights that ML-family languages excel at this by using strong type systems, and it advocates for defining "workloads" over simple unit tests to rigorously check correctness.

## Key points
- Software correctness is defined by whether a program achieves its expected business purpose and maintains its invariants.
- ML-family languages (e.g., Standard ML, OCaml, Rust) are favored over ALGOL-family languages due to their strong type systems.
- Sum types combined with exhaustive matching ensure that every possible state transition is accounted for, turning "forgot to handle" bugs into compilation errors.
- Sean Allen is surprisingly anti-testing, viewing manual testing as the worst form because it verifies functionality late in development.
- A more robust verification method than unit tests is defining executable "workloads" (like The Bank Test) to stress-test guarantees.
- Quality should be considered from the very start, preferring validation techniques over late-stage CI/CD "gates."
- Supply chain attacks are hard to defend against due to the unpopularity of truly robust languages like 'E' versus popular languages assuming trust.
- The Pony language was used to build a predictably performant approach to garbage collection, addressing its typical runtime performance issues.

## Why it matters
Software engineers and data practitioners should care because this framework shifts the focus from fixing bugs post-development to architecting correctness into the language and design from the outset. This proactive approach leads to more reliable, high-quality software.
