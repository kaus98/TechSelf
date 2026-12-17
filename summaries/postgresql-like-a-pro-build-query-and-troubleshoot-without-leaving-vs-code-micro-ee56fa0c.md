---
title: "PostgreSQL Like A Pro: Build, query, and troubleshoot without leaving VS Code - Microsoft for Developers"
article: "postgresql-like-a-pro-build-query-and-troubleshoot-without-leaving-vs-code-micro-ee56fa0c.md"
source: "Microsoft DevBlogs"
url: "https://devblogs.microsoft.com/blog/postgresql-like-a-pro-vscode/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:03:00+00:00"
---

# Summary: PostgreSQL Like A Pro: Build, query, and troubleshoot without leaving VS Code - Microsoft for Developers

## Summary
The PostgreSQL extension for VS Code integrates common database tasks directly into the editor, allowing developers to explore objects, write/run SQL, and leverage GitHub Copilot contextually. Key functionalities include browsing tables and schemas, using IntelliSense for SQL, visualizing object relationships, and reviewing performance recommendations. This allows engineers to complete the entire development loop—from initial connection to performance tuning—without switching tools.

## Key points
- The extension allows connecting to on-premises or cloud PostgreSQL databases, including Azure via Microsoft Entra ID.
- Users can browse database objects like tables, views, functions, and sequences via the Activity Bar.
- The query editor features IntelliSense for SQL syntax, table, and column names.
- Users can prompt GitHub Copilot to analyze query performance using execution plans and metrics.
- Schema visualization helps trace connections between relevant database objects.
- Database Agent (in Azure PostgreSQL) helps gather evidence for performance issues, suggesting changes.
- A crucial workflow step is reviewing generated SQL and comparing results alongside execution plans.

## Why it matters
Software engineers and data practitioners should care because this extension streamlines the database interaction workflow, drastically reducing context switching time and enabling faster, more informed development decisions directly within VS Code.
