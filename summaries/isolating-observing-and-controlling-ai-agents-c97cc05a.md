---
title: "Isolating, observing and controlling AI agents"
article: "isolating-observing-and-controlling-ai-agents-c97cc05a.md"
source: "Netflix TechBlog"
url: "https://netflixtechblog.com/isolating-observing-and-controlling-ai-agents-c8f6e4c505e7?source=rss----2615bd06b42e---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:41:31+00:00"
---

# Summary: Isolating, observing and controlling AI agents

## Summary
Netflix implemented a layered, isolation wrapper strategy to securely run AI agents across various developer-chosen runtimes, ensuring agents inherit developer trust without compromising security. This involved using `bubblewrap` and `seatbelt` to create isolated environments, which are managed by a Man-in-the-middle proxy and a central management server. The outcome was a system that allows agents to run where needed while providing unique identities, fleetwide observability, and enforceable policies, significantly improving security while maintaining developer productivity.

## Key points
- Agents are considered secure if they have a unique identity, are observable fleetwide, and critical policies are enforceable fleetwide.
- The solution uses an isolation wrapper built with `bubblewrap` (Linux) and `seatbelt` (macOS) to run agents in restricted environments.
- A Man-in-the-middle (MITM) proxy controls L4/L7, TLS, and DNS traffic, while a management server coordinates policies.
- The default tier uses OS-native isolation to allow agents to run directly on the user's machine, balancing security with workflow needs.
- Policies are defined via a custom protobuf schema (represented as YAML/JSON) and can restrict actions down to a single HTTP method or GraphQL mutation.
- Initial policy management used a "learn mode" (deny by default) but struggled with continuous approval requests impacting productivity.
- An attempt to move to command-level policies using "zones" (e.g., `networkless` zone) proved ambiguous and inconsistent.
- The final approach shifted policy ownership to the platform, enabling centralized enforcement based on real usage patterns.

## Why it matters
Software engineers and data practitioners building AI agent workflows should care because this architecture provides a proven, flexible pattern for deploying agents securely without forcing them into rigid, separate environments. It offers a path to scale security by moving policy management from individual teams to a centralized platform.
