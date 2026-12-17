---
title: "CocoaPods for Development-Time Modularity"
article: "cocoapods-for-development-time-modularity-0be6a3b1.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2017/03/24/cocoapods-for-development-time-modularity-36f92f63a5d3/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:49:37+00:00"
---

# Summary: CocoaPods for Development-Time Modularity

## Summary
Twitch utilizes CocoaPods not only for integrating external libraries but critically for achieving development-time modularity within their codebase. They maintain over 20 internal, unpublished "independent pods" that each have a separate workspace to ensure code isolation and faster build times. This modular approach reduces the time to build the full iOS app from 60 seconds to just two seconds when testing a specific pod's workspace. This setup allows for faster, more focused testing and easier feature iteration directly within the workspace.

## Key points
- CocoaPods are used for development-time modularity, not just consuming external libraries (e.g., `1PasswordExtension`).
- Twitch maintains over 20 internal, unpublished "independent pods."
- Independent pods have separate workspaces to guarantee dependency isolation (e.g., preventing an `NSString` extension from depending on a video player view controller).
- Building the full Twitch iOS App takes 60 seconds from a clean build, but building `TWFoundationHostTests` from its dedicated workspace takes only two seconds.
- Testing is more focused; tests can be run by targeting a specific workspace, though Fastlane is used to run all tests across all workspaces.
- The pods are consumed as development pods within the main app workspace, allowing direct modification without switching workspaces.
- Using `use_frameworks!` dynamically links pods, which can negatively impact startup performance, suggesting a target of about half a dozen pods.
- Twitch statically links its pods because they do not use Swift, avoiding startup costs associated with dynamic linking.

## Why it matters
Software engineers and data practitioners working on large codebases should care because this pattern significantly improves developer productivity by drastically speeding up local build and testing cycles. It provides a structured way to manage internal code complexity while maintaining fast feedback loops.
