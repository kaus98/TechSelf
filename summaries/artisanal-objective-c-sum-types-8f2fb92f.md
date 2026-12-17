---
title: "Artisanal Objective-C Sum Types"
article: "artisanal-objective-c-sum-types-8f2fb92f.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2018/05/14/artisanal-objective-c-sum-types-8ea1ab9da342/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:27:30+00:00"
---

# Summary: Artisanal Objective-C Sum Types

## Summary
A sum type, which combines multiple distinct types into one value (like a Swift `enum`), is implemented in Objective-C by manually building a construct due to limitations with ARC and objects in structs/unions. This involves creating a base class and several distinct subclasses that implement a shared callback interface. The final structure uses a `Switcher` object to capture the return type at a single call site, providing type safety comparable to Swift's enums. This boilerplate approach ensures that all distinct types are properly processed and prevents mismatched type errors at compile time.

## Key points
- A sum type combines differently-typed values into a single value, analogous to Swift's `enum`.
- The implementation relies on a base class and distinct subclasses that extend it.
- A shared callback interface (`switchFoo:bar:`) is used across the base and distinct types.
- `NS_REQUIRES_SUPER` is used on the base class's callback to warn if distinct types don't call it.
- `NS_DESIGNATED_INITIALIZER` is used on the base class to facilitate distinct type initializers.
- A `Switcher` object is employed to capture the generic return type at arbitrary call sites, overcoming Objective-C's class-level generic limitation.
- The resulting structure allows for direct operation on the sum type and guaranteed type-safe transformation.

## Why it matters
Software engineers and data practitioners working with Objective-C need this pattern to gain the compile-time safety and expressiveness of Swift's sum types. It ensures robust code by guaranteeing that all possible cases within a combined type are handled correctly.
