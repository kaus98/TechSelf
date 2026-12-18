---
title: "How we accidentally built a better build system for OCaml"
article: "how-we-accidentally-built-a-better-build-system-for-ocaml-c537b7fb.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/how-we-accidentally-built-a-better-build-system-for-ocaml-index/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:22:43+00:00"
---

# Summary: How we accidentally built a better build system for OCaml

## Summary
The article details the evolution of Jane Street's build system journey, starting with dissatisfaction with OMake, leading to the creation of Jenga. Although Jenga initially struggled with adoption, a cross-platform shim called Jbuilder gained popularity due to its speed, eventually evolving into the widely adopted system named Dune. After significant effort, Jane Street successfully migrated its massive codebase to Dune, achieving performance improvements, particularly in cached builds, and consolidating maintenance into a single, superior system.

## Key points
- Initial dissatisfaction led to the creation of Jenga, an in-house OCaml build system.
- Jenga was initially difficult to adopt, notably not working on Windows, prompting the development of Jbuilder.
- Jbuilder was a compatibility shim that executed commands in topological order and proved significantly faster than OCamlbuild (about 5x faster).
- Jbuilder was eventually formalized and renamed to Dune after community outreach, despite existing trademark conflicts.
- The migration to Dune involved scaling the system to Jane Street's large codebase (growing from 4M to 65M lines of OCaml code).
- The final migration resulted in Dune performance being equal to or better than Jenga's, with cached builds becoming 2-3x faster.
- The team focused on upstreaming improvements to avoid maintaining two separate build systems.

## Why it matters
Software engineers and data practitioners working with OCaml should care because Dune is a highly performant, robust, and increasingly standard build system, offering significant speed and maintainability benefits for large projects.
