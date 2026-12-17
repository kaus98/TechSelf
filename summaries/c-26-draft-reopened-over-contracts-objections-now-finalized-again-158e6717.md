---
title: "C++26 Draft Reopened over Contracts Objections, Now Finalized Again"
article: "c-26-draft-reopened-over-contracts-objections-now-finalized-again-158e6717.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/cpp-26-contracts-objections/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:43:28+00:00"
---

# Summary: C++26 Draft Reopened over Contracts Objections, Now Finalized Again

## Summary
The C++ 26 draft, which was previously finalized in March, was sent back to the ISO committee for review after losing the national-body ballot, primarily due to objections surrounding Contracts. The committee rejected a proposal to remove contracts, opting instead to adopt an extension to them and committing to providing detailed rationale and timelines. Key changes in the revised draft include a `pre<enforced>(p)` label for guaranteed contract enforcement, along with improvements to `std::execution`, reflection with modules, and structural types.

## Key points
- The C++ 26 draft was sent back to the ISO committee after losing the national-body ballot.
- Objections were heavily centered on Contracts, which Herb Sutter called "the most controversial feature in C++26."
- The committee reaffirmed the desire to retain contracts and adopted an extension to them.
- The revised draft incorporates a `pre<enforced>(p)` label to guarantee contract enforcement, halting execution upon violation.
- Changes also include more flexible memory allocation control in `std::execution` and reflection improvements for `module std`.
- A pragmatic approach to standard structural types allows types like `string_view` and `span` to be used as template parameters.
- Additions for C++29 include `.get_ptr()` for `std::optional`, a `views::slice` adaptor, and `std::ranges::any_view`.

## Why it matters
Software engineers and data practitioners should care because these revisions directly impact how reliability and type safety are guaranteed in future C++ codebases. The outcome will determine the final state of key features like contract enforcement and structural type usage in C++26/C++29.
