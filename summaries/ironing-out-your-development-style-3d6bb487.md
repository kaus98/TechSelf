---
title: "Ironing out your development style"
article: "ironing-out-your-development-style-3d6bb487.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/ironing-out-your-development-style/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:26:11+00:00"
---

# Summary: Ironing out your development style

## Summary
The "Iron style" of development is a practice built around small changes, pervasive testing, and fast turnaround, which has gained traction at Jane Street. This style relies heavily on tools like Iron (for review/release), inline expect tests, and Jenga (the build system). The outcome is a workflow where developers can easily comprehend, test, and release small, coherent features quickly, leading to increased developer autonomy and reduced merge conflict complexity.

## Key points
- **Iron style components:** Pervasive use of expect tests, keeping individual changes small (10 to a few hundred lines), and prioritizing fast code review.
- **Expect Tests:** Interlace test code with printed output, allowing the test runner to generate corrected files, which aids in visualizing semantic changes via diffs.
- **Small Changes:** Features are broken into coherent, readable, and testable chains, which simplifies comprehension and diff review.
- **Fast Turnaround:** Small, heavily tested features reduce the mental effort required for review, supported by a "seconder" reviewer role.
- **Iron System:** Manages features, offering performance enhancements like pre-populated source checkouts and prefetching based on reviewer needs.
- **Inline Tests:** Tools like `let%expect_test` minimize testing bureaucracy, allowing easy registration and editor-side support (rerunning, diff viewing).
- **Jenga:** Contributes significantly to compilation speed, which makes switching between small features efficient, and automates test addition and parallelization.

## Why it matters
Software engineers and data practitioners should care because this style demonstrates how specific tooling choices can enable powerful workflow shifts, moving beyond abstract methodologies to practical, high-efficiency development.
