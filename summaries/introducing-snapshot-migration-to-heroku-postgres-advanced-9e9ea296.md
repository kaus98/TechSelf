---
title: "Introducing Snapshot Migration to Heroku Postgres Advanced"
article: "introducing-snapshot-migration-to-heroku-postgres-advanced-9e9ea296.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/introducing-snapshot-migration-heroku-postgres-advanced/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:40:04+00:00"
---

# Summary: Introducing Snapshot Migration to Heroku Postgres Advanced

## Summary
Heroku has released `heroku data:pg:migrate`, a guided CLI workflow to migrate Postgres Classic databases to Heroku Postgres Advanced. This process involves an online preparation phase where the source database remains active, followed by an offline migration phase using the Snapshot method. The outcome is a validated transfer of data and settings, allowing users to switch to Advanced with minimal downtime, which can be scheduled within 24 hours of preparation completion.

## Key points
- The migration is performed via the single command: `heroku data:pg:migrate`.
- The process includes an online "Prepare" phase and an offline "Migrate" phase.
- Key features include automatic rollback, email notifications at every step, and carrying over customized settings.
- The migration uses the Snapshot method, where writes are paused during the copy to ensure data consistency.
- Users can schedule the downtime by starting the migration anytime within 24 hours of preparation finishing.
- Built-in safeguards include detailed failure explanations and a list of unchecked items in the completion email.
- Rehearsals can be run by forking the source database first.
- Future enhancements include "streaming migrations" for shorter cutover times.

## Why it matters
Software engineers and data practitioners using Heroku Postgres Classic should care because this tool automates a complex, high-stakes migration process, significantly reducing manual effort and risk when upgrading to the features of Postgres Advanced.
