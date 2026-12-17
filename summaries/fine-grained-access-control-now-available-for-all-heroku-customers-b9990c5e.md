---
title: "Fine-Grained Access Control Now Available for All Heroku Customers"
article: "fine-grained-access-control-now-available-for-all-heroku-customers-b9990c5e.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/fine-grained-access-control-now-available-all-customers/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:07:38+00:00"
---

# Summary: Fine-Grained Access Control Now Available for All Heroku Customers

## Summary
Fine-Grained Access Control is now available to all Heroku customers, replacing the legacy system of fixed roles (like admin or member) with specific capabilities such as view, deploy, operate, and manage. This control is managed at an app-specific layer, allowing for precise permission tuning per application. This shift enables tighter security by enforcing the principle of least privilege and simplifies compliance readiness for standards like SOC 2 Type II and HIPAA. The outcome is enhanced security and greater team productivity by reducing administrative bottlenecks.

## Key points
- Replaces predefined roles with fine-grained capabilities (view, deploy, operate, manage).
- Access control is managed at an app-specific layer.
- Supports Partial Zero Trust Identity and Access Management (IAM) mechanics on Heroku resources.
- Allows for context-aware role assignment, scoping permissions to individual apps or pipelines.
- Integration points include the Heroku Dashboard, Heroku CLI (v11.10.0+), and the Heroku Platform API.
- CLI commands allow viewing, adding, and updating user permissions directly from the terminal.
- Enables self-service delegation, letting team leads assign privileges within their environments.
- Simplifies compliance by demonstrating separation of duties across specific apps/roles.

## Why it matters
Software engineers and data practitioners should care because this feature allows them to move beyond all-or-nothing access models, enabling them to maintain high developer velocity while ensuring strict security and compliance guardrails are in place for every application.
