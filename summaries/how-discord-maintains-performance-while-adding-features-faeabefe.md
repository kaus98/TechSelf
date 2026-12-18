---
title: "How Discord Maintains Performance While Adding Features"
article: "how-discord-maintains-performance-while-adding-features-faeabefe.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-maintains-performance-while-adding-features"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:18:10+00:00"
---

# Summary: How Discord Maintains Performance While Adding Features

## Summary
Discord maintains high performance despite adding features like video chat and screen sharing by employing code splitting, which loads code on demand rather than bundling everything upfront. Upon booting, the core application is only about 700KB, and all other components, including stylesheets and animations, are loaded lazily as needed. This technique allows Discord to support 27 translations, saving nearly 1MB, ensuring a lean and fast user experience even as the application grows.

## Key points
- Code splitting loads code on demand, preventing performance degradation ("bloat") when adding new features.
- The initial core load for the desktop app is approximately 700KB.
- Routes are wrapped in functions that trigger the loading of specific code chunks via webpack.
- A custom loader named `makeLazy` is used to handle potential chunk loading failures with backoff retries.
- Stylesheets are also split into loadable chunks, arriving only when the corresponding screen is needed.
- Animations are lazy loaded to maintain high performance while adding visual polish.
- Code splitting enables efficient support for translations, currently at 27 languages, saving nearly 1MB.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a scalable, performant architecture pattern (code splitting) that directly addresses user-facing performance concerns while allowing rapid feature iteration.
