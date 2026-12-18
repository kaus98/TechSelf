---
title: "Access: A New Portal for Managing Internal Authorization"
article: "access-a-new-portal-for-managing-internal-authorization-10b5ba86.md"
source: "Discord Engineering"
url: "https://discord.com/blog/access-a-new-portal-for-managing-internal-authorization"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T09:57:46+00:00"
---

# Summary: Access: A New Portal for Managing Internal Authorization

## Summary
Access is a new internal portal built by Discord to manage complex internal authorization, aiming to improve security, transparency, and ease of use. Key features include delegated control, time-bounded access, and comprehensive audit views. Since its deployment over a year ago, Access has unified authorization into a single source of truth, leading to increased user efficiency and reduced risk across Discord's services.

## Key points
- Built to address the challenges of managing permissions, especially given that 74% of all breaches involve the human element.
- Integrates with Okta as the identity provider and enforces the principle of least-privilege.
- Supports self-serve and delegation, preventing operational burden on central IT/Security teams and mitigating the "confused deputy" problem.
- Core mechanism is Role-Based Access Control (RBAC), where roles group users with similar responsibilities.
- Features include Delegated control (owners manage membership), Time-bounded access (automatic expiration), and Access requests.
- Provides Audit views for complete membership and ownership history for every user, group, and role.
- Supports Group and app tagging for applying constraints and aiding compliance reviews.
- Notifications are built-in via webhooks, allowing integration with Discord, email, and other apps.

## Why it matters
Software engineers and data practitioners should care because Access provides a standardized, transparent, and self-service mechanism for managing resource access, which is critical for building secure and scalable systems.
