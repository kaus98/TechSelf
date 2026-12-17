---
title: "Using the Open Service Directory CLI to test a support connection"
article: "using-the-open-service-directory-cli-to-test-a-support-connection-d029fefe.md"
source: "Zendesk Engineering"
url: "https://zendesk.engineering/using-the-open-service-directory-cli-to-test-a-support-connection-aece74830a09?source=rss----a88376ea904a---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:35:34+00:00"
---

# Summary: Using the Open Service Directory CLI to test a support connection

## Summary
The Open Service Directory (OSD) Command-Line Interface (CLI) allows engineers to test the entire workflow of a support integration, moving beyond simple search requests to verify endorsements and establish service connections. By running commands like `osd search` and `osd mcp`, users can inspect the registry search, compare the result against a brand's published manifest, and finally connect to the service endpoint. The outcome is a clear validation of the integration, indicating whether the service is reachable and endorsed, which is crucial for building reliable AI assistants.

## Key points
- The OSD CLI exercises the integration workflow for services exposed via a registry.
- `osd search` queries the registry index, accepting parameters like `--target` and `--contract-version`.
- The `--verify` flag in `osd search` automatically fetches and compares the entry against the brand's publication.
- `osd verify` allows re-checking a specific candidate JSON file against the brand's publication.
- Verdicts from verification include: `Verified`, `Mismatch`, `No match`, and `Unreachable`.
- `osd mcp` reads the service's card (e.g., from `server-card.json`), resolves the endpoint, and connects to list tools.
- The CLI bundles a skill in the Agent Skills format to guide AI assistants through the search, verification, and handoff sequence.
- Verification is opt-in; `osd mcp` without `--verify` skips the endorsement check.

## Why it matters
Platform engineers and developers building AI assistants should care because the CLI provides a repeatable, granular way to test every step of the support connection—from initial search to final protocol handshake—before writing client code.
