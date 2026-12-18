---
title: "Test your MCP server's skills with the Postman CLI"
article: "test-your-mcp-server-s-skills-with-the-postman-cli-e8f9b9d0.md"
source: "Postman Blog"
url: "https://blog.postman.com/test-mcp-server-skills-postman-cli/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:41:16+00:00"
---

# Summary: Test your MCP server's skills with the Postman CLI

## Summary
The Postman CLI allows engineers to test the integrity of skills published by an MCP server by comparing served files against a published manifest. The CLI supports commands like `list`, `get`, `verify`, and `read` to inspect, retrieve, and validate skill content. The process confirms that the content agents receive matches the server's declared manifest, even when files are deliberately tampered with, ensuring reliable skill usage.

## Key points
- A **skill** is a folder containing `SKILL.md` and optional files (references, templates, scripts).
- **Skills over MCP** (SEP-2640) allows servers to publish skills with URIs like `skill://appointment-management/SKILL.md`.
- The **manifest** lists every file within a skill, including its size and SHA-256 digest.
- `postman mcp skills list` shows published skills, while `postman mcp skills get` retrieves the manifest/frontmatter for a specific skill.
- `postman mcp skills verify` checks every file against the manifest, reporting status and detail.
- `postman mcp skills read` prints the content of a file only if verification passes.
- The CLI handles cases where skills are **unlisted** (requiring URI specification) and when **duplicate names** exist.

## Why it matters
Software engineers and data practitioners building MCP servers should care because the CLI provides a crucial mechanism to validate that the skills agents load are exactly what the server promises, preventing runtime errors due to stale or corrupted data.
