---
title: "Commas in big numbers everywhere: An OpenType adventure"
article: "commas-in-big-numbers-everywhere-an-opentype-adventure-bb06e5b9.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/commas-in-big-numbers-everywhere/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:04:07+00:00"
---

# Summary: Commas in big numbers everywhere: An OpenType adventure

## Summary
The author created "Numderline," an OpenType font designed to automatically insert commas into large numbers using font shaping features. By leveraging reverse chaining contextual substitutions, the font can track digit positions from the right to apply visual grouping, initially underlining every third digit. This development significantly improves the visual parsing of large numbers across various environments, such as Jupyter notebooks and the Kitty terminal.

## Key points
- The solution uses OpenType font shaping, which maps Unicode text to positioned glyphs via tables like `cmap`, `GSUB`, and `GPOS`.
- The core mechanism relies on "Reverse Chaining Contextual Single Substitution" within the `GSUB` table to count digits backward from the end of a number.
- The author implemented the grouping by creating six copies of each digit glyph (0-9) to represent the six possible states (modulo 6).
- The initial implementation used the Powerline font patcher and FontForge API, but switched to `fontTools` after an API segfault.
- Improvements included handling numbers less than 4 digits, supporting left-to-right grouping after decimals, and adding a debug mode.
- The final version supports both underlining and comma insertion, even in monospace contexts, by strategically placing comma glyphs.
- The font was deployed in environments like StyleBot (Jupyter) and the Kitty terminal.

## Why it matters
Software engineers and data practitioners who frequently work with large numerical datasets will benefit from this font, as it eliminates the need for manual formatting and improves the immediate visual comprehension of numbers across code editors and notebooks.
