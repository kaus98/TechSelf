---
title: "A 15-Second Health Check for Your Heroku Connect Data Pipeline"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/health-check-for-your-heroku-connect-data-pipeline/"
author: "Nick Prey, Andy Smith"
published: "2026-06-24"
fetched_at: "2026-12-15T11:09:06+00:00"
tags: []
---

# A 15-Second Health Check for Your Heroku Connect Data Pipeline

_Original: https://www.heroku.com/blog/health-check-for-your-heroku-connect-data-pipeline/_

[![Nick Prey](https://secure.gravatar.com/avatar/21a55b6e40775b4b87e8a031347c9027021928af7f74c18b1e112eb8528bf23b?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/nick-prey/)

[![Andy Smith](https://secure.gravatar.com/avatar/9c03905993243f3cd8a1a4db5da721acb238fc9ae0857c5a50b3c598952ad5ce?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/smith-andy/)

Posted By [Nick Prey](https://www.heroku.com/blog/author/nick-prey/), [Andy Smith](https://www.heroku.com/blog/author/smith-andy/)

- Last Updated: June 24, 2026

## Key takeaways

- The `heroku connect:diagnose` command audits both global environment connection stability and table-level data schema alignment.
- This built-in diagnostic utility catches hidden configuration mismatches, like outdated API versions or unsupported field types, that cause sync inefficiencies and problems.
- The CLI output surfaces actionable, direct warnings instead of forcing you to hunt through raw log streams or database states.
- The Heroku Connect CLI plugin integrates seamlessly into your terminal workflow as a proactive check before deploying new schema updates or migrations.

## How do you identify problems affecting your Heroku Connect sync?

[Heroku Connect](https://www.heroku.com/connect/) is a fully managed, bidirectional data sync service between Salesforce and [Heroku Postgres](https://www.heroku.com/postgres/) that lets developers read and write Salesforce data using standard SQL. The sync is straightforward to set up and operates smoothly in the background, but when a field does not update as expected or data seems to lag, you do not need to guess what went wrong. You also do not need to click through multiple dashboards to find the bottleneck.

Instead, you can look to a built-in utility that’s been included in the [Heroku Connect CLI plugin](https://devcenter.heroku.com/articles/heroku-connect-cli) for years. While most of us are used to using the Heroku CLI for logs and config vars, installing the specialized Heroku Connect CLI plugin unlocks a whole separate layer of data management tools.

The `heroku connect:diagnose` command acts as an immediate health check on your data pipeline. Running this audit can save engineering teams hours of manual troubleshooting by pointing out things like configuration mismatches instantly.

```
heroku connect:diagnose --verbose
Diagnosing connection... done
=== Connection: protected-ridge-4963
YELLOW: Salesforce API Version
The latest available Salesforce API version is 66.0. Your connection is using version 55.0. You should re-create your connection to use the latest version.
https://devcenter.heroku.com/articles/heroku-connect-diagnose#check-salesforce-api-version
YELLOW: View/Modify All Data
Your Salesforce user is missing View All Data or Modify All Data permissions.
https://devcenter.heroku.com/articles/heroku-connect-diagnose#check-view-modify-all-data
GREEN: Number of Mappings
GREEN: Database Plan
GREEN: Heroku Postgres
GREEN: Data Locality
GREEN: Configured Logging

=== Account
RED: Unique Identifier
Read-write mappings require a unique identifier to be specified. Unique identifiers must be defined as unique External ID fields in Salesforce.
https://devcenter.heroku.com/articles/heroku-connect-diagnose#check-unique-identifier
GREEN: Binary Fields
GREEN: Calculated Fields
GREEN: Number of Fields
GREEN: Number of Large Text Area Fields
GREEN: Required Fields
GREEN: Salesforce Field Changes
GREEN: Database Field Changes
GREEN: IsArchived Field
GREEN: Polymorphic External ID
GREEN: Maximum Record Size
GREEN: Query Size
GREEN: sObject Is Not Supported by the Bulk API
SKIPPED: Synthetic Fields
SKIPPED: Synthetic Field/Unique Identifier Field Agreement
```

## How the Heroku Connect diagnostic tool audits your data pipeline

When you run the diagnostic command, the CLI plugin analyzes your setup across two distinct operational areas. It prints a sequential log detailing high-level environment health first, followed by structural mapping and field property configurations.

- Connection environment checks: This category evaluates global settings and infrastructure boundaries. It verifies that your overarching connection endpoint, system permissions, and backing database tier have the correct capacity to maintain a stable, unthrottled synchronization pipeline.
- Mapping and field validation checks: This category audits the structural configurations governing your synced tables. It ensures that the database schema and Salesforce fields remain completely aligned by scanning for unsupported field types, missing constraints, or schema variations that could stall synchronization.

## Common diagnostic warnings and how to fix them

The distinct advantage of the diagnostic output is that it replaces manual log hunting with human-readable status flags. When a diagnostic check fails or returns a warning, the status prefix changes from `GREEN` to `YELLOW` or `RED`. This highlights specific areas where your configuration deviates from best practices, making it a great tool to run as a proactive sanity check right before you deploy a major database migration or alter a Salesforce object schema.

### Salesforce API Version warning

An outdated API version status means your configuration is using an old Salesforce API endpoint. This can lead to compatibility drift or missing feature support over time. Because the API version cannot be easily changed on an active connection, resolving this warning requires either submitting a support ticket with Heroku to change the API version or exporting your configuration and recreating the connection with a newer API version.

### Field Type and Sync warnings

A warning for binary or calculated fields highlights data types that conflict with standard near-real-time sync expectations. Binary blobs are unsupported by the Bulk API queries used underneath, while cross-object formula fields calculate dynamically in Salesforce without updating the timestamps required to prompt a database sync.

- **Binary fields**: Base64 binary files stored in objects like attachments or documents are unsupported. Remove binary fields from your active configuration entirely. Instead of syncing heavy blobs, you could store files or images in an external object store like Amazon S3 and pass a simple text URL field between Salesforce and your database.
- **Calculated fields**: Cross-object formula and roll-up summary fields calculate dynamically on Salesforce and do not trigger a sync automatically. Review how these fields calculate to evaluate if you can replace them with standard database triggers, or read the Heroku Dev Center documentation to understand their manual polling constraints.

### Salesforce Field Changes warning

A Salesforce field changes warning means a modification has occurred on the Salesforce side that is not reflected in your current mapping configuration. This usually happens when a field type changes or a new required field is added. To fix this, open your Heroku Connect dashboard and refresh the object schema to realign the mapping.

### Database Field Changes warning

A database field changes warning flags a structural mismatch where the local Postgres database schema has drifted from the expected Heroku Connect configuration. Manually altering synced tables or column constraints can break the pipeline. You can resolve this by reverting conflicting database migrations or updating your mapping to match the new schema.

## Keep your Heroku Connect pipeline green

The next time you are tweaking your application schema or notice an unexpected delay in record updates, skip the manual dashboard digging. Dropping back into the CLI to run `heroku connect:diagnose` gives you an instant, authoritative look at the health of your Salesforce data sync. It is a reliable, built-in utility that helps ensure your [Heroku Connect](https://elements.heroku.com/addons/herokuconnect) data pipelines stay fully optimized and performant.

Keeping your data pipelines green is just the first step. If you want to take your integration further, use [Heroku AppLink](https://elements.heroku.com/addons/heroku-applink) to securely connect and publish your Heroku apps to interact with Salesforce, Data 360, and Agentforce.

For an exhaustive breakdown of every diagnostic status flag and configuration best practices, check out the [Heroku Connect Diagnostics documentation](https://devcenter.heroku.com/articles/heroku-connect-diagnose).

- Originally Published:  June 24, 2026
- [CLI](https://www.heroku.com/blog/tag/cli/)[Heroku Connect](https://www.heroku.com/blog/tag/heroku-connect/)[Salesforce](https://www.heroku.com/blog/tag/salesforce/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Authors

[![](https://secure.gravatar.com/avatar/21a55b6e40775b4b87e8a031347c9027021928af7f74c18b1e112eb8528bf23b?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/nick-prey/)

[Nick Prey](https://www.heroku.com/blog/author/nick-prey/)

Senior Manager, Software Engineering at Heroku

Heroku Staff

[![](https://secure.gravatar.com/avatar/9c03905993243f3cd8a1a4db5da721acb238fc9ae0857c5a50b3c598952ad5ce?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/smith-andy/)

[Andy Smith](https://www.heroku.com/blog/author/smith-andy/)

Growth Marketing Senior Manager at Heroku

Heroku Staff

---

- Securing Your Stack: Recent PHP and eMudhra Updates on Heroku
- 6 Lesser-Known Heroku CLI Commands You Probably Aren’t Using
- How To Set Up a Staging Environment on Heroku in 3 Easy Steps

Browse the archives for [Engineering](https://www.heroku.com/blog/category/engineering/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [Engineering](https://www.heroku.com/blog/category/engineering/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
