---
title: "Fine-Grained Access Control Now Available for All Heroku Customers"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/fine-grained-access-control-now-available-all-customers/"
author: "Alberto Sigismondi"
published: "2026-08-21"
fetched_at: "2026-12-15T11:07:01+00:00"
tags: []
---

# Fine-Grained Access Control Now Available for All Heroku Customers

_Original: https://www.heroku.com/blog/fine-grained-access-control-now-available-all-customers/_

[![Alberto Sigismondi](https://secure.gravatar.com/avatar/0595460902473ddaf548d6df347a2a7d2b372534a342959db479666bc20856ce?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/alberto-sigismondi/)

Posted By [Alberto Sigismondi](https://www.heroku.com/blog/author/alberto-sigismondi/)

- Last Updated: August 21, 2026

Fine-Grained Access Controls is now available to all Heroku customers. Heroku’s legacy system gave you predefined roles like admin, member, or collaborator, each with a fixed bundle of permissions. It replaces that system with fine-grained roles like view, deploy, operate, and manage, with specific capability sets. Access control is managed at an app-specific layer, giving your team the capability to tune individual access for each of your apps.

## Why Fine-Grained Access Control matters for your team

### Tighter security and compliance controls

Static permission models force organizations into an all-or-nothing trade-off between developer velocity and system security. Fine-Grained Access Control eliminates this friction by bringing Partial Zero Trust Identity and Access Management (IAM) mechanics directly to Heroku resources. By scoping permissions to specific apps, pipelines, and roles, security teams can enforce precise guardrails without slowing down engineering workflows.

- Principle of least privilege: Scope capabilities, such as view, operate, deploy, or manage, to individual environments. Grant users only the access they need, reducing security risk.
- Compliance readiness: Simplify SOC 2 Type II, HIPAA, and ISO 27001 audit prep. Demonstrate separation of duties by proving that support engineers can read application logs without accessing sensitive production data or billing interfaces.

### Greater team productivity

Managing user access shouldn’t rely on central IT ticket queues or administrative bottlenecks. Fine-Grained Access Control lets you grant everyday app permissions without handing over admin keys, making it easier to onboard new team members and keep application delivery moving while maintaining strict security boundaries.

- Context-aware role assignment: Define permissions that match your team structure and responsibilities. Grant developers access to a single app within a pipeline while withholding access to company-wide add-ons and billing settings.
- Zero-friction team onboarding: Onboard new engineers in minutes by assigning predefined capability sets tied to specific team spaces or pipelines, eliminating manual permission provisioning.
- Self-service delegation: Empower team leads to assign privileges directly within their assigned environments, freeing admins from access request workflows.
- Explicit permission boundaries: Clear capability boundaries let everyone know what they can and cannot do.

## How Fine-Grained Access Control works

Fine-Grained Access Control integrates directly into existing Heroku interfaces, allowing you to manage permissions, automate access via scripts, or synchronize roles with external identity providers.

### 1. Heroku Dashboard

The Heroku Dashboard offers an intuitive interface for viewing and managing team access across organizations, pipelines, and individual apps. Admins can audit member capabilities at a glance and update roles with precision.

### 2. Heroku CLI

Manage permissions directly from your terminal using standard [Heroku CLI commands](https://devcenter.heroku.com/articles/heroku-cli-commands#heroku-access). Command-line access allows platform teams to integrate permission updates into existing automation scripts and onboarding pipelines.

*Note: Heroku CLI v11.10.0 or later is required, [please update](https://devcenter.heroku.com/articles/heroku-cli#staying-up-to-date) if you are on an earlier version.*

```
# View assigned capabilities for a specific application
$ heroku access --app my-app
  email                       role            permissions
──────────────────────────────────────────────────────────────────────────────
  admin@company.com           admin           deploy, manage, operate, view
  existing-user@company.com   collaborator    operate, view

# Add a new team member to your app with operate and view permissions
$ heroku access:add user@company.com --app my-app --permissions operate,view
Adding user@company.com in application ⬢ my-app with operate,view permissions… done

# Update permissions of an existing team member on your app
$ heroku access:update existing-user@company.com --app my-app --permissions deploy,manage
Updating existing-user@company.com in application ⬢ my-app with deploy,manage permissions… done
```

### 3. Heroku Platform API

Build custom internal identity tools or integrate Heroku permission workflows into centralized identity providers (IdPs) like Okta, Microsoft Entra ID, or Ping Identity. The [Platform API](https://devcenter.heroku.com/articles/platform-api-reference#collaborator) exposes endpoints to programmatically assign, update, and revoke capabilities across your entire Heroku footprint.

## Getting started with Fine-Grained Access Control

If you’re already using Heroku, your existing permissions have been automatically migrated to the new model. You don’t need to do anything. Your team’s access continues to work exactly as before.  
 To start taking advantage of the advanced features:

1. If using the Heroku CLI, check your version: Use heroku --version to verify you are on v11.10.0 or later.
2. Review your current permissions: Understand what access your team members have.
3. Identify opportunities to refine access: Look for cases where permissions can be more precise.
4. Update team member roles: Adjust access levels to match actual responsibilities.

To learn more, check out our [Dev Center documentation](https://devcenter.heroku.com/articles/understanding-heroku-user-roles-and-permissions). Have questions about Fine-Grained Access Control? [Contact Heroku Support](https://help.heroku.com/).

- Originally Published:  August 21, 2026
- [Security](https://www.heroku.com/blog/tag/security/)[Security Compliance](https://www.heroku.com/blog/tag/security-compliance/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/0595460902473ddaf548d6df347a2a7d2b372534a342959db479666bc20856ce?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/alberto-sigismondi/)

[Alberto Sigismondi](https://www.heroku.com/blog/author/alberto-sigismondi/)

Product Management Director at Heroku

Heroku Staff

---

- Introducing Team Authorizations
- Heroku and GitHub Enterprise Server: Stronger Security, Seamless Delivery
- Heroku GitHub Enterprise Integration: Unlocking Full Continuous Delivery for Enterprise Customers

Browse the archives for [News](https://www.heroku.com/blog/category/news/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [News](https://www.heroku.com/blog/category/news/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
