---
title: "iOS versioning"
article: "ios-versioning-eb26d6e2.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2016/09/20/ios-versioning-89e02f0a5146/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:41:03+00:00"
---

# Summary: iOS versioning

## Summary
iOS versioning requires managing both a customer-facing Version Number (e.g., "3.9.2") and a unique Build Number (e.g., "2861.41020488"). Apple mandates that Version Numbers must increase sequentially, and Build Numbers must be unique and sequential within a release train. Twitch uses build numbers to embed git commit short revisions, allowing engineers to trace crashes back to exact source code, and they achieve this by dynamically generating the `Info.plist` to avoid constant Git commits.

## Key points
- Version Number (`CFBundleShortVersionString`): Three period-separated integers visible to customers.
- Build Number (`CFBundleVersion`): Three non-negative, period-separated integers, must be unique per release train.
- Twitch embeds the git commit short revision within the build number for debugging.
- Dynamic generation is achieved using Xcode's "Preprocess Info.plist File" setting.
- A custom script (`versions.bash`) is used to inject the current git commit into the `Info.plist` template.
- The build number format is structured as `[Minutes since Epoch].[Decimalized Git Commit]`.
- The total build number must be no longer than 18 characters.
- The script runs in an Aggregate Target's Build Phase, making the app target dependent on it.

## Why it matters
Software engineers and data practitioners working on iOS applications should care because this methodology provides a robust, automated way to ensure every build is uniquely identifiable and traceable back to its source code without cluttering the Git history.
