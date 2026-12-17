---
title: "Unfold's Modern Mobile Release Process and the Subtle Art of Making Them Boring — Squarespace Engineering Blog"
article: "unfold-s-modern-mobile-release-process-and-the-subtle-art-of-making-them-boring--80bb9077.md"
source: "Squarespace Engineering"
url: "https://engineering.squarespace.com/blog/2024/unfolds-modern-mobile-release-process-and-the-subtle-art-of-making-them-boring"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:33:00+00:00"
---

# Summary: Unfold's Modern Mobile Release Process and the Subtle Art of Making Them Boring — Squarespace Engineering Blog

## Summary
Unfold transitioned from chaotic, ad hoc mobile releases to a standardized, "boring" one-week release train for both iOS and Android. This transformation involved implementing a release captain rotation and automating many manual steps, resulting in high-quality, predictable releases. The outcome is that the team has reduced hotfixes from many per month to only 5 times a year, allowing engineers to focus more on product building.

## Key points
- The process shifted from ad hoc releases to a standardized one-week release train for iOS and Android.
- A release captain rotation ensures shared ownership, with each team member taking a turn running the release.
- The process is automated to the point where captains often take no action, merely acknowledging steps.
- QA prepares a test plan with engineering before testing begins, allowing for targeted execution.
- A simple workflow allows engineers to push fixes, which are automatically cherry-picked into a new release candidate.
- Staged rollouts are used across both stores, monitored by Crashlytics and Amplitude to automatically halt rollouts if health metrics drop.
- The initial goal was a biweekly train, but refinement led to a one-week train, reducing the total cycle time to four weeks.
- The team leveraged Xray for test case management, replacing error-prone Google Sheets and enabling metric reporting.

## Why it matters
Software engineers and data practitioners should care because this model demonstrates how process standardization, automation, and clear ownership can dramatically increase release quality and engineering focus. It provides a blueprint for achieving predictable, low-overhead delivery cycles.
