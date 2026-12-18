---
title: "Proofs (and Refutations) using Z3"
article: "proofs-and-refutations-using-z3-0f962d53.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/proofs-and-refutations-using-z3/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:34:28+00:00"
---

# Summary: Proofs (and Refutations) using Z3

## Summary
This article details how Z3, an SMT solver, was used to formally validate compiler optimizations within the OCaml compiler, specifically addressing the complexities of floating-point arithmetic. The authors used Z3 to find a subtle bug in a constant folding optimization related to floating-point addition, where the rewrite $x + +0 \rightarrow x$ was found to be invalid because a counterexample (negative zero) exists. This validation process ensures correctness across all integer sizes and rounding modes, paving the way for more complex and risky optimizations.

## Key points
- **Constant Folding:** An optimization that rewrites expressions like `2 * 3` to `6` at compile time.
- **Floating-Point Issues:** Floating-point arithmetic is error-prone because properties like associativity do not always hold, and there are distinct values for zero ($+0.0$ and $-0.0$).
- **SMT Solvers:** Z3 is an SMT solver that uses built-in knowledge (theories) about structures like integers and floating-point numbers to efficiently solve satisfiability problems.
- **Validation Method:** The authors encode the *negation* of the property they want to check (e.g., asserting that $x + +0 \neq x$) and check if the constraints are satisfiable.
- **Counterexample:** If Z3 returns `sat`, it provides a model (a counterexample) proving the property is false.
- **Z3 Example:** A query was run using the `QF_FP` theory to check if $x + +0 = x$, which resulted in a model where $x$ was bound to negative zero.
- **Scope:** Z3 was used to check simplifications over all integer sizes (4 kinds) and all rounding modes in the upcoming flambda 2.0 compiler.

## Why it matters
Software engineers and data practitioners working with compilers or numerical code should care because Z3 provides an automated, rigorous safety net against subtle, hard-to-reproduce bugs in optimizations. This validation encourages experimentation with complex rewrites that might otherwise be deemed too risky.
