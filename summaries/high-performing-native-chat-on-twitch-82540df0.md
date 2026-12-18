---
title: "High Performing Native Chat on Twitch"
article: "high-performing-native-chat-on-twitch-82540df0.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2016/07/15/high-performing-native-chat-on-twitch-79c1492eca06/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:14:42+00:00"
---

# Summary: High Performing Native Chat on Twitch

## Summary
Twitch aimed to create a high-performing native chat experience on iOS to minimize main thread burden and memory footprint, especially during video playback. The evolution involved moving from UIWebView to UITextView, but issues like main thread saturation from image rendering and layout calculations persisted. The final custom implementation achieved a significant reduction in main thread usage by nearly 50% during high-velocity chats, resulting in smoother scrolling and a 10MB reduction in initialization memory usage compared to the UITextView approach.

## Key points
- Initial implementation used UIWebView, which caused high in-process memory usage.
- First attempt with UITextView suffered from main thread saturation due to software rendering of images and expensive `NSTextStorage` calculations.
- Image rendering was improved by creating bitmaps and assigning them to `CALayers` within the `UITextView`'s backing layer.
- The final solution introduced a multi-threaded rendering pipeline to decouple layout calculations from the main thread.
- The pipeline involves dispatching layout events to a background queue, processing them, creating a bitmap, and dispatching the bitmap back to the main thread for UI updating.
- The custom implementation reduced average main thread usage during high-velocity chats by almost 50% compared to the custom `UITextView` implementation.
- The custom native view also provided superior responsiveness during scrolling, especially when dense with images.
- Additional features supported include link detection, copy/paste, line limits, and truncation.

## Why it matters
Software engineers and data practitioners working on mobile UI rendering, performance optimization, or concurrent processing should care because this demonstrates a robust pattern for offloading heavy computation from the main thread to achieve near-native responsiveness.
