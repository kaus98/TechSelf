---
title: "Implement Waiting Rooms using Video SDK Hold Feature - Zoom Developer Blog"
article: "implement-waiting-rooms-using-video-sdk-hold-feature-zoom-developer-blog-4fdd113e.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/implement-waiting-rooms-using-video-sdk-hold-feature/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:35:07+00:00"
---

# Summary: Implement Waiting Rooms using Video SDK Hold Feature - Zoom Developer Blog

## Summary
The Zoom Video SDK now includes a native **Hold** feature to implement waiting rooms, allowing hosts to control who enters a session. Key functionality includes participants joining on hold with a waiting overlay, and hosts managing the state by enabling/disabling Hold and viewing waiting users. The outcome is a robust, out-of-the-box waiting room experience for both participants and hosts.

## Key points
- The Hold feature is implemented via the `Hold` field in the JWT payload, which can be set to 0 (default/off), 1 (on by default), or 2 (supported but off).
- Participants joining on hold trigger the `onHoldJoined()` delegate callback, while admission triggers `onSessionJoin()`.
- A full-screen `waitingRoomOverlay` is used on the participant side, toggled based on the `waitingForHostAdmission` state.
- Hosts manage the state using `ZoomVideoSDK.getInstance().onHoldHelper`, specifically calling `enableHold(enabled)`.
- The host state must be refreshed upon joining using `refreshHostAndHoldState()` to determine if the host is active and if Hold is enabled.
- The host receives updates via `onHoldUserJoin` and `onHoldUserLeave` callbacks, which update the list of waiting users.
- JWTs must be generated on a controlled server, not within the application itself.

## Why it matters
Software engineers and data practitioners building video applications should care because this feature allows them to easily implement critical session control flow without building the logic from scratch. It provides the necessary hooks for managing participant states (waiting vs. in-session) and host controls (enabling/viewing).
