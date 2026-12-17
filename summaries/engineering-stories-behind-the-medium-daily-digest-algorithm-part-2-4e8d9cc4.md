---
title: "Engineering stories behind the Medium Daily Digest Algorithm: Part 2"
article: "engineering-stories-behind-the-medium-daily-digest-algorithm-part-2-4e8d9cc4.md"
source: "Medium Engineering"
url: "https://medium.engineering/engineering-stories-behind-the-medium-daily-digest-algorithm-part-2-c977ad0b134f?source=rss----2817475205d3---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:04:42+00:00"
---

# Summary: Engineering stories behind the Medium Daily Digest Algorithm: Part 2

## Summary
Medium engineers migrated away from relying heavily on Bloom Filters for filtering the Daily Digest algorithm to user-based direct database queries. This shift resulted in the digest being 10% more likely to convert users to paying members, while also becoming less expensive to run, more flexible, and easier to maintain. The migration specifically addressed the limitations of Bloom Filters, such as the inability to delete data and the complexity of maintaining counters, leading to a more robust filtering system.

## Key points
- Bloom Filters are used to efficiently filter stories from feeds based on rules like "muted," "read," or "presented" multiple times.
- The filtering process for a single user feed can involve up to 15,000 questions when sourcing an initial shortlist of 5000 stories.
- A major downside of Bloom Filters is the lack of deletion capability, forcing the system to grow indefinitely or retire entire filters.
- The "Muted Filter" was replaced by fetching all muted writers for a user and cross-referencing them with the shortlist, which is very cheap on average with DynamoDB.
- The "Presentation Filter" required layering three Bloom Filters to simulate a counter (checking if a post was presented $\ge 3$ times).
- Approach B for the Muted Filter is advantageous because most users mute few writers, resulting in reading less than 1 item from DynamoDB per feed on average.

## Why it matters
Software engineers and data practitioners working on large-scale recommendation systems should care because this demonstrates a practical migration strategy from probabilistic data structures (Bloom Filters) to direct database queries to overcome scalability and maintenance limitations.
