---
title: "Why Discord is Sticking with React Native"
article: "why-discord-is-sticking-with-react-native-56e4cda5.md"
source: "Discord Engineering"
url: "https://discord.com/blog/why-discord-is-sticking-with-react-native"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:53:41+00:00"
---

# Summary: Why Discord is Sticking with React Native

## Summary
React Native has proven to be highly successful for Discord, driving iOS user adoption from zero to millions by enabling reusable code and supporting a small team. Despite challenges like immature long lists and startup delays, the framework allows for unparalleled engineering speed. The overall gains from efficiency and rapid iteration significantly outweigh the costs, leading Discord to continue investing in the platform.

## Key points
- Discord achieved millions of daily active users on its iOS app with a team of two engineers using React Native.
- React Native allows leveraging nearly all business logic and tooling from the web front-end to iOS.
- The team benefits from engineers focusing on iOS without needing deep Android proficiency.
- Key advantages include faster UI component iteration (using Storybook) and quicker React Native fork upgrades.
- Pain points addressed include immature long lists (using custom UITableView implementation) and high-priority updates (by portaling components into native iOS views).
- Startup delay (TTI) is notable, with a 1.5s delay for a 15mb bundle on an iPhone X.
- Discord maintains a high engineer-to-user ratio of 40 engineers to 130M+ users.

## Why it matters
Software engineers and data practitioners should care because this demonstrates how a single mobile framework can drastically boost team efficiency and product velocity, even when dealing with inherent platform limitations.
