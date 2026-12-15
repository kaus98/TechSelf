---
title: "Introducing Team Authorizations"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/introducing-team-authorizations/"
author: "Alberto Sigismondi"
published: "2026-09-30"
fetched_at: "2026-12-15T11:05:31+00:00"
tags: []
---

# Introducing Team Authorizations

_Original: https://www.heroku.com/blog/introducing-team-authorizations/_

[![Alberto Sigismondi](https://secure.gravatar.com/avatar/0595460902473ddaf548d6df347a2a7d2b372534a342959db479666bc20856ce?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/alberto-sigismondi/)

Posted By [Alberto Sigismondi](https://www.heroku.com/blog/author/alberto-sigismondi/)

- Last Updated: September 30, 2026

Team Authorizations let you create and manage API tokens and OAuth authorizations at the team and team’s resources level instead of tying them to one person’s account.

Until now, every API token belonged to an individual. When that person left the team, changed roles, or lost access, any integration, CI/CD pipeline, or automation built on their token could break without warning, and nobody else could easily see what was at risk.

Team Authorizations fixes that. Your integrations keep running no matter who’s on the team.

## Two new ways to create team-level credentials

With Team Authorizations, team admins can now create two kinds of team-level credentials:

- Authorizations are long-lived API tokens created directly from the CLI or Dashboard, owned by the team instead of an individual.
- Authorized Applications are OAuth-based authorizations granted to third-party integrations, now assignable to a team during the authorization flow.

Both are managed from your Team Settings, where admins get a clear, centralized view of every token and OAuth grant tied to the team. No more hunting through individual accounts to figure out what’s connected to what.

## Built for how teams actually work

### Built-in continuity

Team-owned credentials aren’t tied to any one person, so your integrations keep running even as team membership changes.

### Centralized visibility

Admins can see all team-owned tokens and authorized applications in one place, making audits and offboarding far simpler.

### Security by default

Team tokens follow modern token best practices: a maximum one-year lifetime, and secrets are only ever shown once at creation time.

## Get started with Team Authorizations

Team Authorizations are available now for every Heroku team. Learn more in our [Dev Center documentation](https://devcenter.heroku.com/articles/oauth#team-authorization), or head to your Team Settings to create your first team-owned API token or authorized application.

- Originally Published:  September 30, 2026
- [APIs](https://www.heroku.com/blog/tag/apis/)[Security](https://www.heroku.com/blog/tag/security/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/0595460902473ddaf548d6df347a2a7d2b372534a342959db479666bc20856ce?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/alberto-sigismondi/)

[Alberto Sigismondi](https://www.heroku.com/blog/author/alberto-sigismondi/)

Product Management Director at Heroku

Heroku Staff

---

- Fine-Grained Access Control Now Available for All Heroku Customers
- Heroku and GitHub Enterprise Server: Stronger Security, Seamless Delivery
- Heroku GitHub Enterprise Integration: Unlocking Full Continuous Delivery for Enterprise Customers

Browse the archives for [News](https://www.heroku.com/blog/category/news/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [News](https://www.heroku.com/blog/category/news/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
