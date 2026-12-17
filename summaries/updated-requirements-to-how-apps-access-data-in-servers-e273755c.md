---
title: "Updated Requirements to How Apps Access Data in Servers"
article: "updated-requirements-to-how-apps-access-data-in-servers-e273755c.md"
source: "Discord Engineering"
url: "https://discord.com/blog/updated-requirements-to-how-apps-access-data-in-servers"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:33:56+00:00"
---

# Summary: Updated Requirements to How Apps Access Data in Servers

## Summary
Effective immediately, Discord is updating requirements for how apps access server data, including member lists, user presence, and message content, by implementing stronger protections. Key changes include raising the user threshold for review from 100+ servers to 10,000+ total users, and mandating annual reapplication for continued access. Most apps will continue functioning as normal, but those that fail the review process may see impacted features, such as a shift from text commands to slash commands.

## Key points
- Changes affect access to server members, user presence, and message content data.
- Apps reaching 10,000 or more total users must undergo a review process to maintain data access.
- The review threshold is changing from being based on server count (previously 100+ servers) to user count.
- Apps must now reapply for continued data access every year (annual review).
- Developers are being notified and have 90 days to adapt or apply for continued access.
- Functionality may be impacted if an app does not complete the new review process or is denied access.
- Example disruption: Text commands might be redesigned to use slash commands.
- No new data is being shared; this is a change to the threshold for accessing existing data.

## Why it matters
Software engineers and data practitioners building or using Discord apps should care because these changes introduce stricter governance and potential feature limitations on their applications. This ensures that data access is tied to the actual user reach and current necessity of the app.
