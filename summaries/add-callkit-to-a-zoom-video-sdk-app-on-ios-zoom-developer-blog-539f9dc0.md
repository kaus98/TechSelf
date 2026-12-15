---
title: "Add CallKit to a Zoom Video SDK app on iOS - Zoom Developer Blog"
article: "add-callkit-to-a-zoom-video-sdk-app-on-ios-zoom-developer-blog-539f9dc0.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/video-sdk-ios-swiftui-callkit/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:03:01+00:00"
---

# Summary: Add CallKit to a Zoom Video SDK app on iOS - Zoom Developer Blog

## Summary
This article details how to integrate CallKit with a Zoom Video SDK (VSDK) application on iOS to enable system-level call handling for incoming calls, including answer, mute, and hang-up controls. The process involves managing two flows: outgoing calls initiated by a "Join" button and incoming calls triggered by a PushKit notification. Key steps include registering for VoIP pushes in `AppDelegate`, maintaining call state in a `CallManager`, and using CallKit providers to report call status to the system. The outcome is a fully integrated experience where users can manage Zoom calls directly from the iPhone's system UI.

## Key points
- **Call Flow:** Outgoing calls proceed from Join $\rightarrow$ CallKit start transaction $\rightarrow$ Zoom join $\rightarrow$ report outgoing connected. Incoming calls proceed from Swift script $\rightarrow$ APNs $\rightarrow$ PushKit $\rightarrow$ report incoming call $\rightarrow$ user answers $\rightarrow$ Zoom join $\rightarrow$ fulfill answer action.
- **State Management:** The `CallManager` owns the `CXProvider` and `CXCallController`, ensuring call state persists even before the session UI appears.
- **Incoming Push Payload:** The push payload must contain `callUUID`, `sessionName`, `token`, `userName`, and `callerName`.
- **Reporting Incoming Call:** The app must report the incoming call to CallKit promptly within `pushRegistry(_:didReceiveIncomingPushWith:for:completion:)`, even before Zoom connects.
- **Joining from Inside:** When the user taps **Join**, the app starts a CallKit transaction and then calls `joinSession()` after the transaction is accepted.
- **Answering from System UI:** When the user answers, the `CXAnswerCallAction` handler retrieves the session details and initiates `vm.joinSession()` directly.
- **Configuration:** The `CXProviderConfiguration` should have `supportsVideo = true` and `maximumCallGroups = 1` for single-call support.
- **Environment:** The push script must set `APNS_ENV` to `sandbox` for development builds and `prod` for TestFlight/App Store builds.

## Why it matters
Software engineers building iOS applications with Zoom VSDK should care because this integration provides a native, high-quality user experience by allowing users to manage calls without needing to open the app first. Data practitioners can use this structure to track call events (incoming, outgoing, answered) reported via CallKit updates.
