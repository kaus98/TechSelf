---
title: "Using Machine Learning to Build a Delightful Notification Experience"
article: "using-machine-learning-to-build-a-delightful-notification-experience-a6feddaf.md"
source: "Discord Engineering"
url: "https://discord.com/blog/building-delightful-notifications-using-ml"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:47:02+00:00"
---

# Summary: Using Machine Learning to Build a Delightful Notification Experience

## Summary
A delightful notification experience requires machine learning to decide when, where, and what to notify users about, moving beyond simple event-driven systems. The system architecture involves inputs (like DMs or mentions), a core Smart Notification Service (SNS), and various channels (like push or email). By incorporating "Smart Inputs" and "Smart Channels," the system can efficiently manage delayed or recurring notifications, leading to an industrial state-of-the-art stack.

## Key points
- **Inputs:** Include direct messages (time-sensitive, important, spam), mentions, followed user posts, all posts, and platform-driven events.
- **Channels:** Delivery surfaces such as email, push notifications, in-app notifications, and the app's notification inbox/tab.
- **Basic Framework:** An SNS sits between inputs and channels, deciding whether to drop or send a notification.
- **Loop Closure:** Interaction Logs are crucial, allowing the SNS to be trained using delayed user reactions.
- **Smart Channels:** These allow the channel itself to optimize delivery (e.g., updating a single notification item with many likes).
- **Smart Inputs:** These generators proactively look at older content to determine what to send, whom to send, and when to send, reducing the need for a "reconsider in some time" loop in the SNS.
- **Industrial State of the Art (Fig 6):** Combines simple inputs (e.g., "Creator went live") with smart inputs (e.g., "Email Digest") flowing through the SNS.
- **Design Choice (Fig 7):** Separating the ML-driven **Smart Notification Service** from the core **Notifications Platform** allows for scalable development.

## Why it matters
Software engineers and data practitioners should care because this framework provides a blueprint for building highly optimized, user-centric notification systems by componentizing ML logic into inputs, the core service, and the delivery channels.
