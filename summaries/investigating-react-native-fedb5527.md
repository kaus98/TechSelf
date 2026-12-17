---
title: "Investigating React Native"
article: "investigating-react-native-fedb5527.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2017/04/25/investigating-react-native-6032ecced610/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:40:54+00:00"
---

# Summary: Investigating React Native

## Summary
React Native is a framework that functions by running a Javascript thread interpreting code and communicating with native components, rather than being a simple webview. The author found the React paradigm and fast live reloading highly beneficial, but noted significant drawbacks like cryptic errors and platform immaturity. Ultimately, while the author would choose it for a new cross-platform app, they decided against integrating it into the existing Twitch mobile apps due to these concerns.

## Key points
- React Native interprets Javascript code on a dedicated thread, communicating with native components (e.g., JS code converts to an Android TextView).
- Key advantages include the declarative UI approach (UI as a function of state) and extremely fast live reloading.
- Disadvantages include confusing error messages, an immature platform lacking built-in components (like spinners or video players), and being heavily tied to Facebook's development.
- Integration into pre-existing apps is difficult, facing issues like 32-bit binary limitations and deprecated tools.
- Performance can be a concern, running on a single Javascript thread, though custom native components can mitigate this.
- The platform shows an iOS-first bias, and sharing logic between Android/iOS requires managing the "Multiple Repos problem."

## Why it matters
Software engineers and data practitioners should care because React Native offers a powerful, declarative model for cross-platform development, but its current maturity and integration hurdles dictate whether it's suitable for greenfield projects or complex legacy systems.
