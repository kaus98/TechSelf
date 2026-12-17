---
title: "Scaling Git for Agents: Inside Cloudflare’s 40 Million Repository Architecture"
article: "scaling-git-for-agents-inside-cloudflare-s-40-million-repository-architecture-4e079ecc.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/cloudflare-git/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:10:52+00:00"
---

# Summary: Scaling Git for Agents: Inside Cloudflare’s 40 Million Repository Architecture

## Summary
Cloudflare successfully scaled its Git hosting service, Artifacts, to over 40 million repositories, handling approximately 1.5 billion operations monthly, driven by on-demand creation from development platforms. The architecture uses Durable Objects with embedded SQLite databases for each repository, allowing inactive repos to retain data without active compute charges. This design supports both standard Git commands and direct file/commit access, with direct reads exceeding 30 million operations daily.

## Key points
- Cloudflare handles 40 million+ repositories and 1.5 billion operations per month.
- Median repository size is 120 KB, with 500,000+ daily creations and 60,000 daily forks.
- Each repository has its own execution context and embedded SQLite database on Durable Objects.
- Data is stored as compressed Git objects alongside structured SQL tables (commits, directory trees).
- Direct API reads now exceed 30 million operations per day, complementing standard Git commands.
- Pushes incrementally decompress and verify objects before batch writing to SQLite.
- Netlify uses local caches with Amazon S3 storage, employing conditional writes to manage concurrent updates.
- GitHub's Project Rubicon separates immutable objects (Azure Blob Storage) from mutable reference states to reduce coordination.

## Why it matters
Software engineers and data practitioners working with modern development platforms should care because this architecture demonstrates how to efficiently support massive scale and diverse access patterns in Git hosting. It provides blueprints for handling high-volume, short-lived, and read-heavy Git workloads.
