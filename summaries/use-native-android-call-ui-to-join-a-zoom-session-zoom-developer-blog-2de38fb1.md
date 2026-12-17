---
title: "Use native Android call UI to join a Zoom session - Zoom Developer Blog"
article: "use-native-android-call-ui-to-join-a-zoom-session-zoom-developer-blog-2de38fb1.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/videosdk-android-call-ui/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:34:19+00:00"
---

# Summary: Use native Android call UI to join a Zoom session - Zoom Developer Blog

## Summary
This article details how to integrate Zoom Sessions directly into the native Android call UI using the `ConnectionService API`. The process involves setting up a `KeepAliveService` to maintain background presence, implementing a `ConnectionService` to manage call lifecycle, and using a `BroadcastReceiver` to simulate incoming call triggers. The outcome is a seamless user experience where users can join Zoom Sessions using the familiar PSTN-style call interface on the phone app.

## Key points
- **Prerequisites:** Requires JDK 17, Android SDK (min/target/compile: API 37), and Android Studio.
- **`KeepAliveService`:** Runs as a foreground service with a notification channel to keep the app alive and listen for incoming call events.
- **`ConnectionService`:** Extends `ConnectionService` to handle incoming/outgoing calls, initialized with the application context and a `ZoomSessionViewModel`.
- **Telecom Registration:** The app registers a `PhoneAccount` with the `TelecomManager` to enable native call handling.
- **Triggering Calls:** `addNewIncomingCall()` uses `TelecomManager` to trigger the native incoming call flow, showing the Zoom Session Name as the identifier.
- **`ZoomVoIPConnection`:** Extends `Connection` and manages call state, calling `zoomViewModel` methods upon events like answering, rejecting, and disconnecting.
- **Call Flow:** Answering a call triggers `zoomViewModel.joinSession()`, while mute changes are relayed via `setMicrophoneMuted()`.
- **BroadcastReceiver:** `StartCallReceiver` listens for a specific broadcast action (`com.videosdkconnectionservice.ACTION_START_CALL`) to initiate the call flow via `MyConnectionService`.

## Why it matters
Software engineers and data practitioners building VoIP or video calling applications on Android should care because this pattern allows them to leverage the highly familiar, system-managed native call UI, significantly improving user adoption and perceived quality of service.
