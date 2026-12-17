---
title: "Inside the Open Service Directory specification: the agreement behind a support listing"
article: "inside-the-open-service-directory-specification-the-agreement-behind-a-support-l-d796a11f.md"
source: "Zendesk Engineering"
url: "https://zendesk.engineering/inside-the-open-service-directory-specification-the-agreement-behind-a-support-listing-f86144253242?source=rss----a88376ea904a---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:37:13+00:00"
---

# Summary: Inside the Open Service Directory specification: the agreement behind a support listing

## Summary
The Open Service Directory (OSD) specification provides a standardized directory for discovering brand-endorsed support services, designed to complement AI-agent interaction protocols like the Personal Agent Protocol (Poppy). An AI assistant uses OSD to find a service, check the brand's endorsement via a published manifest, and then connect to the service. This process ensures the AI assistant reaches the correct, verified destination, preventing customer frustration from dead ends.

## Key points
- OSD defines the specification and directory for discovering brand-endorsed support services.
- The OSD entry format is based on Agentic Resource Discovery (ARD) and adds fields for brand identification (`osd:brandName`, `osd:brandDomain`).
- An OSD entry must answer: What it describes, Where it leads, and How to check brand endorsement.
- The service entry contains fields for identity (`identifier`), connection details (`type`, `url`/`data`), and brand context.
- Discovery is protocol agnostic, supporting connections via MCP Server Cards or A2A Agent Cards.
- The brand publishes its endorsed entries in a manifest (e.g., at `https://coolflow.example/.well-known/ard.json`).
- A registry provides the searchable view, returning the complete entry along with search annotations (score, source).
- The final connection involves the AI assistant reading the card details and interacting with the service's native protocol.

## Why it matters
Software engineers and data practitioners building AI assistants or support platforms should care because OSD provides the necessary standardized contract to reliably find, verify, and connect to external support services across various protocols.
