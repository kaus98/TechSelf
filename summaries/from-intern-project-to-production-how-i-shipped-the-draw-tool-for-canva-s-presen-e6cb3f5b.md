---
title: "From Intern Project to Production: How I Shipped the Draw Tool for Canva's Present Mode - Canva Engineering Blog"
article: "from-intern-project-to-production-how-i-shipped-the-draw-tool-for-canva-s-presen-e6cb3f5b.md"
source: "Canva Developers Blog (Engineering)"
url: "https://www.canva.dev/blog/engineering/draw-in-present-mode/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:12:27+00:00"
---

# Summary: From Intern Project to Production: How I Shipped the Draw Tool for Canva's Present Mode - Canva Engineering Blog

## Summary
The author detailed the journey of evolving an intern project—the "Draw tool for Canva's Present Mode"—into a shipped production feature. Key challenges included refactoring a tightly coupled draw tool, fixing scaling issues in Presenter View, and resolving a 7% presentation load time regression. The outcome was a successfully shipped feature that achieved strong adoption, evidenced by an average of 10 million uses over two weeks and 470K Monthly Active Users.

## Key points
- The feature was driven by user feedback, with over 290+ requests highlighting the desire to draw during presentations.
- The initial draw tool code was tightly coupled to the Canva editor and inaccessible to the presenting package.
- A new, centralized package was introduced to house core draw logic, allowing reuse across the editor and presentation packages.
- The Open/Closed Principle was applied by introducing interfaces to allow domain-specific implementations without modifying core code.
- Scaling issues in Presenter View were solved by normalizing drawing points to a generalized coordinate system before rendering.
- A performance regression of 7% in presentation load time was addressed by implementing lazy loading via a code-splitting strategy.
- The final performance improvement reduced the load time increase from 7% down to 0.24%.

## Why it matters
Software engineers and data practitioners should care because this showcases a complete lifecycle of feature development, demonstrating mastery over architectural refactoring, complex UI/UX edge cases, and critical performance optimization techniques.
