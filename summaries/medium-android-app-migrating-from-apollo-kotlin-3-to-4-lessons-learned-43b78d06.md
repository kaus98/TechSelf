---
title: "Medium Android App — Migrating from Apollo Kotlin 3 to 4: Lessons Learned"
article: "medium-android-app-migrating-from-apollo-kotlin-3-to-4-lessons-learned-43b78d06.md"
source: "Medium Engineering"
url: "https://medium.engineering/medium-android-app-migrating-from-apollo-kotlin-3-to-4-lessons-learned-ff8d0d861cdb?source=rss----2817475205d3---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:50:40+00:00"
---

# Summary: Medium Android App — Migrating from Apollo Kotlin 3 to 4: Lessons Learned

## Summary
The Medium Android app successfully migrated its GraphQL implementation from Apollo Kotlin version 3 to version 4, addressing several key changes and resolving critical caching issues. The migration involved updating identifiers, handling exceptions via `ApolloResponse`, and fixing frequent `CacheMissException` errors that appeared when using `FetchPolicy.CacheFirst`. The outcome was a more robust and performant GraphQL layer, achieved by adopting Declarative Cache IDs and implementing sophisticated exception filtering in watcher functions.

## Key points
- Apollo Kotlin 4 introduced a new identifier (`com.apollographql.apollo`) for group id/plugin id/package name.
- Exception handling in Apollo 4 passes errors through `ApolloResponse` instead of throwing directly.
- `ApolloCompositeException` is simplified in Apollo 4, throwing only the primary exception with secondary failures as suppressed exceptions.
- The main challenge was `CacheMissException` appearing due to Apollo 4's strict exception passing.
- The solution involved switching from Programmatic to Declarative cache IDs and adding `__typename` to all operations.
- Custom extension functions (`updateCache`, `getCachedFragment`) were created to improve cache manipulation readability and error logging.
- A `safeWatch` function was implemented to filter expected exceptions based on the `fetchPolicy` (e.g., skipping `CacheMissException` when `CacheFirst` is used).
- Custom Type Adapters were implemented for scalar values, such as `Currency`.

## Why it matters
Software engineers and data practitioners working with modern Android applications using GraphQL should care because this migration demonstrates best practices for handling Apollo's evolution, ensuring stable UI updates and predictable error flows.
