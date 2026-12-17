---
title: "Take the wheel: manual RTMS stream control for Zoom Contact Center admins - Zoom Developer Blog"
article: "take-the-wheel-manual-rtms-stream-control-for-zoom-contact-center-admins-zoom-de-89d131e8.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/zcc-rtms-manual/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:20:50+00:00"
---

# Summary: Take the wheel: manual RTMS stream control for Zoom Contact Center admins - Zoom Developer Blog

## Summary
Manual RTMS stream control allows Contact Center admins to precisely manage streams by starting, pausing, and stopping them via API calls. To enable this, the "auto" switch must be toggled off in app integration settings, and the `contact_center_rtms:write:admin` scope must be added to the application. This control is executed by making a `PUT` request to the engagement RTMS app status endpoint, specifying the desired action and client ID. This functionality offers flexibility for time-based automation, user interaction responses, and direct flow integration.

## Key points
- Manual control requires toggling the "auto" switch off in app integration settings.
- An admin account with an RTMS license and the `contact_center_rtms:write:admin` scope is necessary.
- Stream control is achieved by calling the `update engagement RTMS app status endpoint` via a `PUT` request.
- The API call requires the specific engagement ID, the desired action (start, stop, pause, resume), and the controlling application's client ID.
- Control can be implemented programmatically (e.g., stopping a stream after 32 minutes using `setTimeout`).
- Stream actions can be tied to flow events using the script widget, or based on user input via the "collect input" widget.
- When using flows, it is recommended to use a middleware layer in production environments over the flow-based approach to mitigate latency.

## Why it matters
Software engineers and data practitioners should care because this feature provides granular control over media streams, allowing them to build highly customized and responsive Contact Center experiences.
