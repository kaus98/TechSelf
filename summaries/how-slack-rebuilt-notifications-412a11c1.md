---
title: "How Slack Rebuilt Notifications 📣"
article: "how-slack-rebuilt-notifications-412a11c1.md"
source: "Slack Engineering"
url: "https://slack.engineering/how-slack-rebuilt-notifications/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:27:28+00:00"
---

# Summary: How Slack Rebuilt Notifications 📣

## Summary
Slack rebuilt its complex notification system to promote clarity and calm, addressing widespread user frustration with notification overload. The project unified four conflicting mental models into a single, consistent architecture across desktop and mobile. Key outcomes include a 5x increase in settings engagement and a significant decrease in support tickets related to notification confusion. This overhaul allows users to confidently control noise by decoupling *what* they are notified about from *how* they receive those notifications.

## Key points
- The legacy system suffered from four conflicting mental models (e.g., mobile "nothing" vs. desktop "Off").
- A major architectural challenge was the hidden coupling between notification *what* (e.g., mentions) and *how* (e.g., push).
- The Preference Refactor migrated millions of users from four systems to one unified model, introducing `desktop_push_enabled`.
- Auto-save behavior was introduced to the notification modal, eliminating the need to manually click "Save" after every change.
- The system now features a clear hierarchy: What to notify (All, Mentions, Mute) and How to receive (Push on desktop/mobile, etc.).
- The cross-platform parity effort involved rewriting legacy iOS app code to match the new desktop structure.
- Post-launch data showed settings engagement increased 5x and remained elevated for weeks.
- The new default preference ("Mentions and DMs") proved highly successful for the majority of users.

## Why it matters
Software engineers and data practitioners should care because this project demonstrates how deep architectural refactoring, guided by user pain points, can yield measurable UX improvements. It provides a blueprint for solving complex state management and consistency issues at scale.
