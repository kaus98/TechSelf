---
title: "Why and How Discord Uses Patch to Test Elixir"
article: "why-and-how-discord-uses-patch-to-test-elixir-5bd61c8c.md"
source: "Discord Engineering"
url: "https://discord.com/blog/why-and-how-discord-uses-patch-to-test-elixir"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:53:27+00:00"
---

# Summary: Why and How Discord Uses Patch to Test Elixir

## Summary
Discord's Realtime Infrastructure team uses Elixir and ExUnit for testing, but standard mocking in ExUnit has limitations, particularly with private and local function calls. The team developed a library called Patch, which addresses these issues by ensuring patched functions always return their mock value. This allowed engineers to write more ergonomic and powerful tests, leading to increased adoption over the existing Mock library.

## Key points
- Discord's services are built in Elixir and tested using ExUnit.
- Standard mocking in ExUnit requires developers to manage mocking manually.
- Initial attempts with the Mock library faced issues with private and local function calls.
- The guiding principle for Patch is that "Patched functions should always return the mock value they are given."
- Patch dynamically generates three modules (Facade, Delegate, Original) and a GenServer upon mocking.
- Patch successfully enables mocking of local function calls by transforming them into remote calls to the Delegate.
- Patch allows for easy patching of private functions without needing to change their visibility.
- Patch offers features like call assertions, process listeners, and complex mock values (sequences, exceptions).

## Why it matters
Software engineers and data practitioners working with Elixir should care because Patch significantly lowers the barrier to writing effective and expressive unit tests, especially when dealing with complex module interactions and private logic.
