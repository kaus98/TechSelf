---
title: "Goodbye Core_kernel"
article: "goodbye-core-kernel-7a9e6816.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/goodbye-Core_kernel/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:13:40+00:00"
---

# Summary: Goodbye Core_kernel

## Summary
Jane Street has restructured its standard libraries by eliminating the distinction between `Core_kernel` and `Core`, renaming `Core_kernel` to `Core`. This involved moving mostly non-portable functionality from `Core` into standalone libraries. The outcome is a simpler structure with two primary, fully portable libraries (`Base` and `Core`), which should be released to the open-source world before the end of the year.

## Key points
- The old structure included `Core_kernel` (extending `Base`, for JS/Windows) and `Core` (extending `Core_kernel`, adding Unix functionality).
- The change simplifies the library from three flavors to two, encouraging better portability.
- `Base` is described as lighter, faster to compile, and more stable.
- `Core` is more extensive, featuring more libraries, data-structures, and integrated functionality like `bin_prot` and `base_quickcheck`.
- The recommended adaptation is replacing `Core_kernel` with `Core` and enabling deprecation errors.
- Several modules moved to standalone libraries, such as `Core.Date` becoming `Date_unix` and `Core.Command` becoming `Command_unix`.

## Why it matters
Software engineers and data practitioners using Jane Street's libraries should care because this change simplifies dependency management and improves portability across different environments like JavaScript and Windows.
