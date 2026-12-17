---
title: "Part 4: Test, Edit, And Publish Content — Squarespace Engineering Blog"
article: "part-4-test-edit-and-publish-content-squarespace-engineering-blog-4dc45760.md"
source: "Squarespace Engineering"
url: "https://engineering.squarespace.com/blog/2023/part-4-test-edit-and-publish-content"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:01:25+00:00"
---

# Summary: Part 4: Test, Edit, And Publish Content — Squarespace Engineering Blog

## Summary
This article details the final stages of technical writing—testing, editing, and publishing—which transforms raw content into official technical documentation. The author proposes the A-TEAM process (Away, Test, Edit, Approve, Merge) to guide this workflow, emphasizing that revision is crucial for uncovering bugs and improving documentation. By following these steps, content is validated, refined against style guides, approved by stakeholders, and finally published via a CI/CD process, often utilizing a "docs-as-code" methodology.

## Key points
- The process of testing, editing, and publishing content is what officially makes writing "technical documentation."
- The recommended workflow is the A-TEAM acronym: Away, Test, Edit, Approve, Merge.
- **Testing** involves reviewing content from an app user's perspective against specific guides (e.g., Getting started, Tutorials, Reference).
- **Editing** should be done with a style guide (like the Google developer documentation style guide), focusing on code example correctness and clarity.
- **Approving** content requires sharing it with reviewers (stakeholders/peers) and managing feedback loops, sometimes by asking for directional input on a scale of 1-5.
- **Merging** content is typically done via a pull request (PR) containing a Markdown file, which is then transformed to HTML by a CI/CD process.
- The methodology described is known as **docs-like-code** (or docs-as-code).

## Why it matters
Software engineers and data practitioners should care because this structured process ensures that the technical documentation they rely on is accurate, helpful to the end-user, and consistently maintained through automated publishing pipelines.
