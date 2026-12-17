---
title: "New SDKs expand possibilities for direct integration with Zoom Workplace - Zoom Developer Blog"
article: "new-sdks-expand-possibilities-for-direct-integration-with-zoom-workplace-zoom-de-148f9d85.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/new-sdks-expand-possibilities-for-direct-integration-with-zoom-workplace/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:55:04+00:00"
---

# Summary: New SDKs expand possibilities for direct integration with Zoom Workplace - Zoom Developer Blog

## Summary
Zoom has introduced two new SDKs, the Plugin SDK and Device SDK, to expand native integration possibilities with Zoom Workplace. The Plugin SDK allows native apps to connect via IPC, exposing over 170 callable methods for rich in-meeting control, while the Device SDK enables peripherals and widgets to connect directly for stateful feedback. These tools allow developers to build lightweight, feature-rich integrations that enhance the user experience without requiring users to maintain separate meeting clients.

## Key points
- **Plugin SDK:** Enables native app integration with Zoom Workplace via Inter-Process Communication (IPC) on macOS/Windows.
- The Plugin SDK is smaller than the Meeting SDK because it connects to the official app via IPC, rather than bundling a client.
- Plugin SDK offers access to features like Zoom Chat, Canvas, and the Zoom AI experience.
- Key Plugin SDK use cases include creating standalone plugins and orchestrating AI agents.
- **Device SDK:** Allows peripherals, drivers, and widgets to connect directly to Zoom Meetings using IPC.
- The Device SDK provides a stateful connection, synchronizing events like mute status or screen share state.
- The Device SDK is accessed through the Zoom Certification program, with a "Personal Productivity Device" certification being key.
- Real-world examples include ZoomCuts (using Plugin SDK) and Elgato Stream Deck (using Device SDK).

## Why it matters
Software engineers and data practitioners should care because these SDKs offer distinct, powerful pathways to build deep, low-friction integrations—whether extending application functionality (Plugin SDK) or providing real-time hardware/widget control (Device SDK).
