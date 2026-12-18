---
title: "How Discord Made Android In-App Navigation Easier"
article: "how-discord-made-android-in-app-navigation-easier-d13fd34a.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-made-android-in-app-navigation-easier"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:18:00+00:00"
---

# Summary: How Discord Made Android In-App Navigation Easier

## Summary
Discord replaced its existing, sometimes unintuitive, in-app navigation on Android with a new "Tabs" product, featuring custom bottom tabs and panels. This change was implemented to improve user discovery of primary features, align with modern mobile paradigms, and unlock surface area for future product integrations. The outcome is a more intuitive experience where users can easily access core features like the Quick Switcher via horizontal panel gestures.

## Key points
- The new Tabs product includes a custom bottom tabs navigation implementation and a panels-based replacement for the stock Android navigation drawer.
- Tabs improve UX by making primary features easier to discover and allowing users to peek at new activity in the servers list via horizontal panel gestures.
- The implementation avoids conflicts with Android 10's system back gestures, unlike standard drawers.
- The custom bottom tabs solution was built because the standard `BottomNavigationView` lacked APIs for complex icon behaviors (like showing an avatar/presence indicator).
- The custom tabs navigation was built because the AndroidX Navigation component caused slow transitions by creating a new fragment on each tab selection.
- The custom tabs solution keeps all fragment tabs in memory and toggles their visibility for fast selection.
- The custom `OverlappingPanelsLayout` replaced `DrawerLayout` and supports multiple gestures (horizontal swipes from anywhere, clicks on the center panel).
- The custom view uses easing interpolators and fixed durations, aligning with Material Design guidelines for responsive animations.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a complex, end-to-end custom UI/UX implementation, showcasing how to overcome limitations in standard Android frameworks (`BottomNavigationView`, `Navigation Component`, `DrawerLayout`) to achieve a highly performant and delightful user experience.
