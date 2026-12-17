---
title: "Twitch for Android: From Meme to Dream"
article: "twitch-for-android-from-meme-to-dream-64813bf1.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2019/02/26/twitch-for-android-from-meme-to-dream-141e6b7e8416/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:32:17+00:00"
---

# Summary: Twitch for Android: From Meme to Dream

## Summary
PogDroid, the Twitch Android app, evolved from a basic meme viewer into a robust application through a multi-stage engineering overhaul. The initial phase involved establishing a common MVP architecture pattern, leading to the redesign of 70% of main screens within three months. Subsequent modernization introduced Kotlin (now over 70% of the codebase), RxJava, and Dagger2, culminating in the current state where the team is focusing on App Bundles and modularization.

## Key points
- **Initial State (March 2017):** Basic functionality (browse/watch stream with Chat), messy code, no common pattern, core classes exceeding 3,000 lines.
- **Level 1 Achievement:** Adopted a common MVP pattern (Data, Presentation, View layers) and rewrote 70% of main screens, achieving ~15% unit test coverage in three months.
- **Level 2 Adoptions:** Fully adopted Kotlin (now >70% of the repository), RxJava for handling asynchronous tasks, and Dagger2 for dependency injection.
- **API Migration:** Successfully migrated about 90% of API calls to GraphQL using the Apollo library.
- **Testing Improvement:** Leveraged Espresso and Kotlin to write custom DSL components, enabling comprehensive regression testing via nightly jobs.
- **Level 3 Projects:** Currently implementing App Bundles (reducing APK size by 44%) and Modularization to clarify code boundaries.
- **Future Pattern:** Moving towards a more reactive MVP pattern using Rx for state/event propagation.

## Why it matters
Software engineers and data practitioners should care because this article details a successful, iterative modernization roadmap, showing how to systematically improve code quality, test coverage, and performance using modern Android tooling.
