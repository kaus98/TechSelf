---
title: "Authorization just got easier with Auth0 Relationship Sync"
source: "Auth0 Blog"
source_id: "auth0-blog"
category: "company"
url: "https://auth0.com/blog/auth0-relationship-sync-early-access/"
author: "@auth0"
published: "2026-12-14"
fetched_at: "2026-12-15T06:03:48+00:00"
tags: []
---

# Authorization just got easier with Auth0 Relationship Sync

_Original: https://auth0.com/blog/auth0-relationship-sync-early-access/_

For companies building B2B SaaS products, identity and authorization work hand in hand: Auth0 manages the foundational "who" (authentication, tenant identity, and SSO), while Auth0 FGA governs the granular "what, where, and when" of contextual permissions and dynamic relationships. But the hardest part of adopting FGA is not modeling the permissions, it is keeping the data from multiple systems synchronized across every one of your customers’ tenants.

When B2B SaaS organizations start to adopt Auth0's B2B features such as [Tenancy-as-a-Service](https://auth0.com/blog/introducing-auth0-tenancy-as-a-service/) (that is, [Organizations](https://auth0.com/docs/manage-users/organizations#auth0-organizations), [Self-Service Enterprise Configuration](https://auth0.com/docs/authenticate/enterprise-connections/self-service-enterprise-configuration)) and Auth0 FGA, they encounter a critical bottleneck: data synchronization between Auth0 and Auth0 FGA.

Until now, keeping Auth0 users, organizations, and roles aligned with [Auth0 FGA relationship tuples](https://auth0.com/blog/implementing-rbac-fastapi-auth0-fga/) meant building, hosting, and maintaining custom synchronization pipelines. When those pipelines lag or fail, permissions drift: leading to access delays, security vulnerabilities, and the risk of unauthorized data exposure.

Today, we are thrilled to announce that **Auth0 Relationship Sync is in Early Access (EA)**. This feature makes it easy to use the Auth0 Events API to update FGA, so B2B organizations can scale without the operational complexity involved.

## The "Sync Tax": The Friction of Connecting Identity to Authorization

FGA permission decisions are only as accurate as the real-time identity data feeding it.

B2B products are rarely single-tenant with flat, static roles. A single permission check often depends on several relationships at once: organization membership, role hierarchies, admin privileges, and resource ownership, resolved together, not in isolation. Take for example, if an employee wants to check: "*Can this user comment on this document?*", FGA would need to process:

*"Users can comment if they are owner/editor/commenter OR they are an admin of the org that owns the document OR they are a member of the org and the doc is shared org-wide."*

This requires syncing FGA data with Auth0 (your identity source of truth) to access organization membership, role hierarchies, admin privileges and document ownership.

| Does not require Auth0 Relationship Sync | Would benefit from Auth0 Relationship Sync |
|---|---|
| **Rule:** "User can comment if they are owner, editor, or commenter"   
  
Application writes relations to resources in FGA (commenter, editor, on documents) | **Rule:** "User can comment if owner/editor/commenter OR admin of org OR org member with org-wide sharing"   
  
Application writes relations to resources in FGA (commenter, editor, on documents) Can easily leverage Relationship Sync to write relations to organizations, groups, roles in FGA (document belongs to org, user member of org, etc.) |

For customers using Auth0 as their source of truth for org membership, and do not use the native Auth0 to FGA integration, teams face two possible paths to bridge this gap:

**1. Build synchronization themselves:** Writing and maintaining custom webhooks, event pipelines, and glue code to keep identity data in sync.

- Trade-off: Slower feature velocity. Developers spend sprint cycles developing and maintaining sync pipelines instead of shipping features that differentiate your product.

**2. Use [token claims as contextual tuples](https://docs.fga.dev/modeling/token-claims-contextual-tuples) in every request:** Instead of pre-syncing identity data into FGA, make sure the context you need (org membership, groups, roles) lands in the user’s token. Some of it may already be there and the rest can be injected with Auth0 Actions. Then, pass those claims to FGA as contextual tuples.

- Trade-off: Since the data lives in the token, it is only as up-to-date as the token. Any changes to a user’s groups, roles, permissions will not be reflected until they re-authenticate. As well, since this is not stored in FGA, the customer cannot leverage FGA Permissions Index.

For customers not using Auth0 as their source of truth for org membership: they must write to Auth0 and have their app keep FGA in sync.

## Automate Data Synchronization to FGA with Auth0 Relationship Sync

Auth0 Relationship Sync makes it easy to use the Auth0 Events API to update FGA.

Instead of forcing developers to build complex synchronization services from scratch, Auth0 Relationship Sync translates your identity data (organizations, roles, permissions, and memberships) into Auth0 FGA relationship tuples in real-time. This minimizes development time and operational overhead so your teams can spend that time building the features that differentiate your product.

When users, organizations, groups, connections, or roles change in Auth0, the events Auth0 emits are translated into FGA relationship tuples using mapping rules you define, without having to write and operate your own event consumer.

![Auth0 Relationship Sync](https://images.ctfassets.net/23aumh6u8s0i/124KsmEi5T2HiF6yPzSy5l/7d94b600680eace82f95e4ecf10cd78c/Auth0RelationshipSync.png)

**Core capabilities:**

1. Automated, Event-Driven Sync: Auth0 Relationship Sync ingests lifecycle events directly from the Auth0 Events API. For any organizational changes made (i.e new customer onboarded, new user added to an organization, roles assigned or removed to/from a user, updates to user or organization metadata), tuples are written or deleted automatically based on customer-defined rules.
2. Rules-Based Mapping Engine: Write rules that translate Auth0 events into FGA relationship tuples. Guards and expressions let you add conditional logic to a mapping — for example, routing static and custom roles differently. Tuple filters let you reconcile or clean up existing tuples when a single event does not map to a simple write - for example, handling cascading deletes that Auth0 does not emit on its own.
3. Deep Integration with Auth0 Organizations: Designed natively for B2B multi-tenancy, Relationship Sync is the bridge to enable organizational context, enabling per-organization role assignments and strict boundary enforcement across your customers' workspaces.

Auth0 Relationship Sync also supports more use cases such as [B2B using connections](https://docs.staging.fga.dev/relationship-sync/use-cases/b2b-connections), [workforce using SCIM groups](https://docs.staging.fga.dev/relationship-sync/use-cases/workforce-scim-groups), [attributes and metadata](https://docs.staging.fga.dev/relationship-sync/use-cases/attributes-and-metadata).

## How Relationship Sync Works for an Enterprise Customer

Consider a B2B SaaS organization that has just closed a deal with a 500-person enterprise customer. This customer uses the SaaS platform to collaborate on financial planning, and their IT team manages all identity through their own identity provider.

Let's walk through how Auth0 Relationship Sync handles their authorization across 3 critical scenarios:

**1. Automated Employee Onboarding and Offboarding (SCIM to FGA)**

When the customer's IT team adds a new Finance Assistant, Sarah, to their "Finance" group, that group membership flows through SCIM into Auth0, and Relationship Sync maps it directly into FGA relationship tuples.

- **Onboarding:** Sarah’s first login already reflects the correct access and permissions to the budgets tied to her role, without a support ticket or a manual step from the vendor's operations team.
- **Offboarding:** The same process applies in reverse. If that customer undergoes a reorganization and reduces its finance team, the moment IT deactivates those accounts in Okta, access is revoked across Auth0 and FGA simultaneously. The gap closes before anyone has to request that a former employee's access to sensitive financial documents be removed.

![Automated Employee Onboarding and Offboarding (SCIM to FGA)](https://images.ctfassets.net/23aumh6u8s0i/3PSxJRlFP0Agh7luhi3jwc/af2f9a76c9d112494fcc61b7a8087d43/AutomatedEmployeeOnboarding.png)

**2. Role Changes and Expanding Access**

Promotions change a user's access. Sarah is promoted from Finance Assistant to Finance Manager, and the IT admin moves her to the "Finance Managers" group.

- As a Finance group member, Sarah can: read, edit, and comment on budgets.
- Then, as a Finance Manager, Sarah has all of the above, plus approving, creating, and deleting budgets.

![Role Changes and Expanding Access](https://images.ctfassets.net/23aumh6u8s0i/Q2cexgPxP0naAH3sUkUZJ/d95104a83b436305d0c3501d17898ba4/RollChanges.png)

The change flows through SCIM into Auth0, and Relationship Sync maps the new group membership directly into FGA relationship tuples. Sarah does not wait on a ticket, and no one on the vendor's side has to manually update their permissions one resource at a time. The next time she logs in, she already has access to everything tied to the Finance Manager role.

**3. Granular Access to Resources**

Now consider the complexity of permissions when we introduce additional stakeholders. As a Finance Manager, Sarah adds Curtis, an external auditor assigned to her team, as a collaborator on a FY28 budget she created, granting him *Commenter* access. That single action creates a new FGA relationship tuple, but the budget already has several layers of access logic stacked on top of it:

- Resource-level: The FY28 budget is explicitly shared with Curtis (Commenter)
- Organization-level: Only members of the Finance group can comment
- Role-level: Any org Admin can always access it, regardless of explicit sharing
- Attribute-level: The budget’s owner can always edit, even if their role changes

So when Curtis tries to comment on the budget, FGA evaluates:

- Can Finance members comment? Yes.
- Is he a member of Finance? No.
- Is he explicitly shared with commenting rights? Yes
- Decision: Allow.

![Granular Access to Resources](https://images.ctfassets.net/23aumh6u8s0i/6Te9LHP9Y3AC0rVWddPyHF/94d7d67dfa8fb2d846c5f97c098298ce/GranularAccess.png)

Auth0 Relationship Sync helps keep all this context in sync automatically.

**4. Permissions Take on Organizational Context**

When Sarah leaves the organization, that change flows through Auth0 Relationship Sync and her access to the FY28 budgets (and all other files that she’s inherited access to via her groups) is removed.

![Permissions take on Organizational Context](https://images.ctfassets.net/23aumh6u8s0i/2dOQWPotAzKtXzrwgKjTr0/9797f1e682b7be4a06d7290dee7defe6/Permissions.png)

Similarly, for Curtis, once his contract ends with the organization and IT offboards his account in Auth0, his access to the FY28 budget will be removed. If Curtis is onboarded again as a contractor, he also will not automatically have access to that budget file. This ensures permission decisions reflect current organizational context.

![Permissions take on Organizational Context](https://images.ctfassets.net/23aumh6u8s0i/4IGI4buzYbP4TdBv4XKIOc/f32150f86daaec4c86e89672dbd1eb7f/Permissions2.png)

In both scenarios, the outcome is the same: Sarah and Curtis’ access is removed from the FY28 budget. In Sarah’s case, it is a result of cleaning up her tuples on the IDP (user/group removal). In Curtis’ case, his account was deactivated at an individual level, showcasing individual user deletions.

## Driving B2B SaaS Growth: Value Across Your Organization

Auth0 Relationship Sync transforms authorization from an operational bottleneck into a direct driver of B2B SaaS growth: delivering measurable impact across customer experience, engineering velocity, and security.

### Elevate the customer experience

Deliver a frictionless experience for enterprise admins and end users alike. By eliminating sync lag, role changes and SCIM provisioning in Auth0 reflect immediately in your application. Customer admins gain true self-service autonomy to manage their own organizations, teams, and workspaces without opening support tickets, while end users experience immediate, uninterrupted access across every workflow.

### Accelerate time-to-market

Reclaim engineering velocity by eliminating custom sync infrastructure entirely. Instead of spending sprint cycles building, hosting, and debugging home-grown webhook handlers or polling pipelines, your team can adopt Auth0 FGA in days rather than quarters. A fully managed authorization pipeline frees your developers to focus on core product differentiation and ship agentic, multi-tenant features faster.

### Protect the brand and maintain trust

With Auth0 and FGA in sync, users that are de-provisioned and/or removed from a group lose access instantly, helping to prevent unauthorized cross-tenant exposure and broken object-level access vulnerabilities. This delivers audit-ready governance enterprise buyers demand.

## Unlock Enterprise Readiness and Scale Today

Modern B2B SaaS demands scalable, flexible, and fine-grained access control. By removing the sync barrier between Auth0 and Auth0 FGA, your team can deliver enterprise-grade authorization from day one.

*This feature is available to select customers. If you are interested, please fill out the [sign up form](https://forms.gle/F3sanfxbA54tnEfo6) to request access.*

- Learn more with our Auth0 Relationship Sync documentation.
- Review our pricing page.
- If you do not have an Auth0 account yet, create one for free.
