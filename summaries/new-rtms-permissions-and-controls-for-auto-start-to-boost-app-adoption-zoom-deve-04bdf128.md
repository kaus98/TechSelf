---
title: "New RTMS permissions and controls for auto-start to boost app adoption - Zoom Developer Blog"
article: "new-rtms-permissions-and-controls-for-auto-start-to-boost-app-adoption-zoom-deve-04bdf128.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/rtms-permissions-and-auto-start-controls/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:54:55+00:00"
---

# Summary: New RTMS permissions and controls for auto-start to boost app adoption - Zoom Developer Blog

## Summary
Zoom introduced several enhancements to Realtime Media Streams (RTMS) in the September release to give developers, users, and admins greater control over app access in meetings. Key features include granular auto-start options, standing permissions set by meeting owners, configuration during app installation, and continued app operation when the meeting owner leaves. These controls reduce user friction and streamline app adoption, ensuring apps are ready and authorized for meetings automatically.

## Key points
- **Granular auto-start options:** Users can now specify which meetings an app joins automatically, including meetings they own, join as a team member, or join as an external participant.
- **Standing permissions:** Meeting owners/admins can set app permissions to "Always allow" or "Always ask" for participants, persisting across meetings.
- **Configuration at install:** Auto-start settings and participant permissions can be configured when an app is installed, or when deployed by an admin to groups/the entire account.
- **App persistence:** Apps used by meeting owners continue accessing meeting content even after the owner leaves, provided host permissions are transferred.
- **Host/Admin Control:** Admins can configure these settings for groups or the entire account, simplifying mass adoption.
- **Friction Reduction:** Hosts no longer need to manually approve every participant's app start, and participants don't need to wait for approval every time they join.
- **Integration:** These controls allow for seamless integration, such as sales assistants auto-starting in all relevant meetings.

## Why it matters
Software engineers and data practitioners building Zoom apps should care because these new RTMS controls provide the necessary hooks to build frictionless, highly adopted applications. They allow developers to move beyond simple installation and engineer precise, automated meeting experiences.
