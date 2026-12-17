---
title: "Cloudsmith Launches AI Skills Registry for Agent Skills Governance"
article: "cloudsmith-launches-ai-skills-registry-for-agent-skills-governance-061facd2.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/cloudsmith-ai-skill-registry/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:48:04+00:00"
---

# Summary: Cloudsmith Launches AI Skills Registry for Agent Skills Governance

## Summary
Cloudsmith has launched an AI Skills Registry to govern agent skills and Claude plugins by treating them as versioned packages, similar to software dependencies. This registry allows platform teams to proxy trusted GitHub repositories and enforce controls like blocking specific skills or releases by name and version. This addresses the risk of unreviewed skills, which pose dangers like data leaks, by providing a centralized, auditable control plane for agent capabilities.

## Key points
- The registry hosts, caches, and governs agent skills and Claude plugins as versioned package types.
- Platform teams can proxy trusted GitHub repositories and block individual skills or releases.
- Skills are treated as bundles of files, receiving semantic versions or Git commit SHAs with SHA-256 checksums.
- Publishing can occur via the web app, API, or Cloudsmith CLI, with repository privileges controlling access.
- Allow and deny lists allow blocking specific skills without affecting the rest of the repository.
- The registry supports the Agent Skills spec and can function as a Claude Code plugin marketplace.
- It integrates with existing activity logging to track which skills and versions users accessed.
- Competitors include JFrog's Agent Skills Registry, AWS Agent Registry, and Google Cloud's Agent Registry.

## Why it matters
Software engineers and data practitioners building AI agents should care because this registry provides the necessary governance layer to manage the risk and provenance of the skills their agents utilize. It allows for standardized, auditable control over agent capabilities across various deployment environments.
