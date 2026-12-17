---
title: "How AI-assisted development helped us build the new Dropbox experience"
article: "how-ai-assisted-development-helped-us-build-the-new-dropbox-experience-1c18e540.md"
source: "Dropbox Tech Blog"
url: "https://dropbox.tech/machine-learning/how-aiassisted-development-helped-us-build-the-new-dropbox-experience"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:19:36+00:00"
---

# Summary: How AI-assisted development helped us build the new Dropbox experience

## Summary
Dropbox is rolling out a new experience that allows customers to interact with their files more deeply, enabling actions like asking what changed in a project or having the system organize files based on content. This was achieved by fundamentally changing the development process, leveraging AI-assisted development to tackle complex integrations and meet an ambitious launch deadline. The outcome is a richer, more capable product available across web and desktop, supported by a scalable development workflow.

## Key points
- The new experience allows users to query file content (e.g., "Ask Dropbox what changed") and perform actions like organizing or combining documents with reviewable plans.
- Development involved building new capabilities on web and integrating them into the desktop application using shared code.
- AI was used to trace dependencies and test integration during the prototype phase, comparing approaches like embedded web views versus direct component import.
- Coding agents were used to implement defined interface changes across Home, Library, and file previews, freeing engineers to focus on product behavior.
- Shared React components and adapters allow features to be reused across web and desktop while handling platform-specific services differently.
- AI-assisted development delivered 22 accessibility features, utilizing a process where agents execute tasks based on written plans for engineer review.
- The team delegated cleanup work by dividing it into 53 tasks, which agents completed and tested in one week.
- Automated tests were added for five core web app parts, and agents proactively found issues, such as a lingering deleted item in Chat history.

## Why it matters
Software engineers and data practitioners should care because this showcases a mature workflow where AI moves beyond simple coding assistance to actively delegating and testing defined tasks. This allows engineers to take on broader product ownership while maintaining critical quality and integration oversight.
