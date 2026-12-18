---
title: "Plans for OCaml 4.08"
article: "plans-for-ocaml-4-08-0e8f762f.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/plans-for-ocaml-408/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:33:55+00:00"
---

# Summary: Plans for OCaml 4.08

## Summary
Jane Street plans several significant features for OCaml 4.08, aiming to enhance compiler transparency and language expressiveness. Key planned additions include support for GADT constructors in or-patterns, improved type propagation in `let` bindings, and the ability to shadow items from `include` statements. The overall outcome is a more robust, less confusing, and more flexible OCaml language, with efforts also focused on strengthening the module system and improving Flambda optimizations.

## Key points
- Support for GADT constructors in or-patterns, allowing direct matching within pattern matches.
- Improved type propagation in `let` bindings by changing the AST and type-checking order to `typ => exp => pat`.
- Ability to shadow modules, types, etc., that originate from an `include` statement.
- Introduction of `private` declarations for types and modules that do not appear in the surrounding module's signature.
- Strengthening the module system by keeping more equalities on module types, which is a non-backwards compatible change.
- Implementing Transparent ascription (`module M = (N <: S)`) as a prerequisite for other module system improvements.
- Enhancements to Flambda, including work toward making classic mode the default and improved inlining heuristics for recursion.
- Improved DWARF and GDB support via patches to enhance debugging capabilities.

## Why it matters
Software engineers and data practitioners using OCaml will benefit from cleaner code patterns, fewer type-checking surprises, and better tooling support. These changes make the language more powerful and easier to reason about, especially in complex module structures.
