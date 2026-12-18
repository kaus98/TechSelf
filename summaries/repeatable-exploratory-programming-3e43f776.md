---
title: "Repeatable exploratory programming"
article: "repeatable-exploratory-programming-3e43f776.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/repeatable-exploratory-programming/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:36:45+00:00"
---

# Summary: Repeatable exploratory programming

## Summary
Expect tests allow output to be captured and included directly within the source file, enabling exploratory programming. The process involves defining tests, running the build tool (`jbuilder`), and observing the code update with captured output, such as the list of HTML links found. This technique allowed the author to iteratively refine HTML parsing logic, moving from a general link extractor to one that specifically filters for internal links on `opensource.janestreet.com`.

## Key points
- Expect tests capture output and embed it directly into the source file.
- The process is facilitated by `dune` support and the `(inline_tests)` declaration in `jbuild`.
- Initial tests demonstrated capturing simple output like `"Hello Expect World!"`.
- The HTML parsing example used `lambdasoup` to extract `href` attributes from `<a>` tags.
- The first iteration of the HTML test failed when an element lacked an `href`, resulting in a backtrace expectation.
- The code was refined by changing the selector to `"a[href]"` to handle missing attributes gracefully.
- Real-world data was incorporated by reading `opensource.html` via `In_channel.read_all`.
- The final refinement used the `uri` package to filter links, ensuring only those hosted on `"opensource.janestreet.com"` were kept.

## Why it matters
Software engineers and data practitioners should care because this approach provides a lightweight and repeatable way to perform exploratory programming, allowing experiments to be immediately saved as regression tests within the codebase.
