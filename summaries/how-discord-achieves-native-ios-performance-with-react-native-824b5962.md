---
title: "How Discord achieves native iOS performance with React Native"
article: "how-discord-achieves-native-ios-performance-with-react-native-824b5962.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-achieves-native-ios-performance-with-react-native"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:16:29+00:00"
---

# Summary: How Discord achieves native iOS performance with React Native

## Summary
Discord achieved top-tier native iOS performance with React Native by systematically optimizing data flow, message parsing, and component rendering. Key improvements included reducing message load times from 1000ms (on iPhone 6s) to 90ms, shaving 150ms off Time to Interactive (TTI) by fixing commit passes, and optimizing rendering costs across various components. The outcome is an app that is 99.9% crash-free and maintains high frame rates even on older devices.

## Key points
- The app currently boasts millions of monthly active users and a 4.8-star rating.
- Initial bottlenecks were found in data flow, with user store updates causing 30ms emits and message loads causing up to 1000ms emits.
- Optimizing message actions involved fixing inline regex compilation (cutting cost by 30%) and replacing expensive Unicode emoji detection.
- Component rendering was improved by moving dependencies away from top-level components, shaving 30ms from user store dispatches.
- Fixing three initial React commit passes shaved approximately 150ms off TTI by utilizing improved `Dimensions` module events.
- Performance was further boosted by optimizing direct message list rendering and refining `PureComponent` usage.
- Discord implemented custom list solutions, notably testing `react-native-large-list`, which reduced rendering for large servers to 60ms.

## Why it matters
Software engineers and data practitioners using React Native should care because this case study provides a deep, actionable blueprint for diagnosing and resolving performance regressions across data flow, rendering, and native bridge overhead.
