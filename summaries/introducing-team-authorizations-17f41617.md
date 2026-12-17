---
title: "Introducing Team Authorizations"
article: "introducing-team-authorizations-17f41617.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/introducing-team-authorizations/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:40:19+00:00"
---

# Summary: Introducing Team Authorizations

## Summary
Team Authorizations allows users to manage API tokens and OAuth authorizations at the team level rather than tying them to a single individual's account. This solves the problem where integrations break when an individual leaves or changes roles, ensuring continuity for CI/CD pipelines and automations. Team admins can now create two types of team-level credentials: long-lived Authorizations and Authorized Applications. The outcome is centralized visibility, built-in continuity, and enhanced security for all Heroku teams.

## Key points
- Team Authorizations enables managing API tokens and OAuth authorizations at the team and team’s resources level.
- Two new credential types are available: Authorizations (long-lived API tokens) and Authorized Applications (OAuth-based authorizations).
- Credentials are managed centrally within Team Settings, providing a clear view of all connected tokens and grants.
- Team-owned credentials ensure integrations continue running even when team membership changes (built-in continuity).
- Security best practices include a maximum one-year lifetime for tokens and secrets only being shown once upon creation.
- Availability is now present for every Heroku team.

## Why it matters
Software engineers and data practitioners should care because it guarantees that their critical integrations and automation pipelines will remain functional regardless of personnel changes on the team. This centralization simplifies auditing and offboarding processes significantly.
