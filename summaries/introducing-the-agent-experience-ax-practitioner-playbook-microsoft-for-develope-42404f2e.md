---
title: "Introducing the Agent Experience (AX) Practitioner Playbook - Microsoft for Developers"
article: "introducing-the-agent-experience-ax-practitioner-playbook-microsoft-for-develope-42404f2e.md"
source: "Microsoft DevBlogs"
url: "https://devblogs.microsoft.com/blog/introducing-the-agent-experience-ax-practitioner-playbook/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:40:27+00:00"
---

# Summary: Introducing the Agent Experience (AX) Practitioner Playbook - Microsoft for Developers

## Summary
The AX Practitioner Playbook is a comprehensive method for evaluating how AI coding agents interact with specific technologies, diagnosing errors, and implementing fixes. It synthesizes learnings from hundreds of agent sessions across technologies like Azure and Cosmos DB, providing a structured evaluation process from setup to shipped fix. The outcome is a defensible understanding of agent capabilities, allowing practitioners to move beyond simple scores to understand the root cause of agent behavior.

## Key points
- The playbook evaluates agent performance by testing code generation against a technology's specifications.
- It moves beyond simple results by providing a trajectory to explain *why* an agent failed (e.g., never loaded vs. applied wrong).
- Key components include setting up evaluation criteria, which must be calibrated and versioned.
- It outlines nine repeating failure patterns that point to specific areas for inspection.
- The process covers testing proposed changes as hypotheses before shipping them to the owning team.
- Evaluations are grounded in real scenarios from technologies like Cosmos DB and SPFx.
- The Playbook can be used with any evaluation system, detailing necessary capabilities to check.
- An interactive "AX Practitioner skill" is available to guide users through the method interactively.

## Why it matters
Software engineers and data practitioners who build or advocate for technology (SDKs, APIs, docs, etc.) should use this playbook because it provides a systematic way to validate if AI agents truly understand their technology, rather than just producing superficially correct code.
