---
title: "What We Built for Medium Editors This Year (and What I Broke)"
article: "what-we-built-for-medium-editors-this-year-and-what-i-broke-a3c667dc.md"
source: "Medium Engineering"
url: "https://medium.engineering/what-we-built-for-medium-editors-this-year-and-what-i-broke-1213c2746703?source=rss----2817475205d3---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:41:03+00:00"
---

# Summary: What We Built for Medium Editors This Year (and What I Broke)

## Summary
Medium implemented several features to reward editors and mitigate low-quality content, starting with the Editor Partner Program (EPP) which allows editors to assign themselves to submissions. Key mitigation tools introduced include bulk blocking/declining and new submission rules, while usability improvements added features like publishing history visibility and a content calendar. The outcome is a more structured and less anonymous editorial experience, though this rapid iteration led to immediate fixes, such as an hour-long submission outage after deploying decline reasons.

## Key points
- **Editor Partner Program (EPP):** Introduced the ability for editors to assign themselves to submissions, which was the catalyst for many recent changes.
- **AI Slop Mitigation:** Implemented bulk blocking and bulk declining tools to manage low-quality content.
- **Submission Management:** Added tools to view submissions by topic (off-topic/no-topic pills) and allowed editors to set strict submission rules (hard stops).
- **Visibility & Context:** Provided quick glimpses of a user's recent publishing history in the inbox and introduced preset "decline reasons" for actionable feedback.
- **Publication Tools:** Introduced an image focal-point adjuster, a drag-and-drop content calendar, and an "Editors & Writers" page for easier management.
- **Learnings:** Addressed user feedback by implementing "auto assignment" for single-editor publications and increasing the maximum allowed tags from 5 to 10.
- **Future Work:** Planning a Publications Directory, customizable decline reasons, and better draft communication tools.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a full-cycle product development loop—from identifying a core problem (lack of editor incentive) to shipping mitigation tools, gathering feedback, and iterating on those solutions.
