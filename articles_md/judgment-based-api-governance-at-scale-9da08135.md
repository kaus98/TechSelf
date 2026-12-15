---
title: "Judgment-Based API Governance at Scale"
source: "Gusto Engineering"
source_id: "gusto-engineering"
category: "company"
url: "https://engineering.gusto.com/judgment-based-api-governance-at-scale-43fe38e0dcb0?source=rss----645edd256348---4"
author: "Sam Collard"
published: "2026-09-21"
fetched_at: "2026-12-15T06:07:46+00:00"
tags: []
---

# Judgment-Based API Governance at Scale

_Original: https://engineering.gusto.com/judgment-based-api-governance-at-scale-43fe38e0dcb0?source=rss----645edd256348---4_

[GraphQL](https://medium.com/tag/graphql?source=post_page---header_tags--43fe38e0dcb0------------------------------------------)

[LLM](https://medium.com/tag/llm?source=post_page---header_tags--43fe38e0dcb0------------------------------------------)

[Ci Cd Pipeline](https://medium.com/tag/ci-cd-pipeline?source=post_page---header_tags--43fe38e0dcb0------------------------------------------)

[Agentic Workflow](https://medium.com/tag/agentic-workflow?source=post_page---header_tags--43fe38e0dcb0------------------------------------------)

[Sam Collard](https://medium.com/@swcollard12?source=post_page---byline--43fe38e0dcb0------------------------------------------)

6 min read

·

Sep 21, 2026

--

Press enter or click to view image in full size

## Introduction

As products and engineering organizations grow, their API grows with them. New features get shipped, old design patterns coexist with new ones, and decisions that once felt obvious become harder to apply consistently across the entire organization.

At a small scale, maintaining a high-quality API is mostly a matter of shared taste and close collaboration between engineers. At a larger scale, it becomes a systems problem.

How can an organization keep API design consistent and high quality when dozens or hundreds of engineers are making schema changes across many distinct product domains? How do you make sure new APIs follow best practices? And just as importantly, how do you find the older parts of the API that were created before those best practices existed?

This post describes how the GraphQL team started using LLMs to identify subjective API design issues that traditional static analysis tools struggle to catch.

## Where Rules End and Judgment Begins

Many API standards are mechanical. Linters and static analysis tools are good at enforcing naming conventions, deprecated field usage, requiring documentation, and error shape consistency. A type or field either follows the convention or it does not.

Other standards are judgment calls that resist a clean rule:

- Should this String actually be an enum?
- Should this list be paginated?
- Should this Int be declared as a custom scalar?
- Could this nullable field be redefined as non-null?
- Is this shape consistent with similar concepts elsewhere in the API?

Returning a String or an untyped JSON blob is not always wrong. We want to combine the API design, the implementation, and the intention behind exposing the data to understand what the best way to model the response for clients is going to be.

We’ve historically leaned on code reviews, office hours, and documentation to inform these decisions. That works, but it doesn’t scale perfectly across a large organization. Delivery timelines get in the way. Best practices evolve faster than old APIs get revisited and migrated.

That left us with two related problems: how do we prevent new design debt from being introduced, and how do we find the design debt that already exists?

Press enter or click to view image in full size

Shifting Left with LLM-Assisted Code Review

Our first step was to encode our API design best practices into a code review agent.

The goal was to give reviewers a second set of eyes, especially for the kinds of schema design questions that are easy to miss during a normal pull request review. In large organizations, it is hard to scale having the platform team additionally review every change to a GraphQL schema, and offloading the preferred set of standards to an AI code reviewer scaled best across all our repos.

Instead of only checking mechanical rules, the agent can evaluate a proposed API change in context. It can look at the schema declaration, the implementation behind the field, and the relevant policy guidance, then ask questions like:

A field called updatedAt is declared as a String. Does the implementation suggest that it actually returns an ISO 8601-encoded date and should use our ISO8601DateTime scalar instead?

or:

The field Company.employees returns a list. There is no natural boundary as a company grows its workforce and it should return a pagination list instead.

This helped us shift left. We could catch new cases earlier, while the API was still being designed, rather than discovering them after clients had already adopted the shape.

Most mature APIs already have a large existing surface area. Some of that surface was built before current standards existed. Some of it reflects tradeoffs that were reasonable at the time. Some of it is simply inconsistent because different teams made similar decisions in slightly different ways.

So we needed a way to look backward.

Press enter or click to view image in full size

Looking Backward: Scoring the Existing API Surface

To find existing API design debt, we built a system that compliments the static analysis tools already responsible for parsing our schema.

At a high level, the system works like this:

1. Traverse the schema by domain to identify fields or types that may require subjective design judgment.
2. Collect the schema declaration and relevant implementation code.
3. Send that context as a prompt to an LLM including our API design policies.
4. Ask the model to evaluate whether the field appears to violate one of our subjective best practices.
5. Record the result, including a review score and explanation.
6. Aggregate findings by product domain or team.

Given that we are performing subjective judgment calls, one important design choice was to avoid treating every finding as a binary pass/fail result. Instead of producing only a violation or non-violation, the system assigns a review score from 1 to 5.

In our current model:

- 1 means the API appears appropriate as designed.
- 2 means there may be a weak signal, but it is probably acceptable.
- 3 means the field deserves human review.
- 4 means the field likely violates the policy.
- 5 means the field is a very clear example of the pattern we are trying to avoid.

For example, a String field that returns arbitrary user-generated text should score low. A String field called errorCode backed by a hardcoded set of three values would score high.

This scoring approach gives us a more useful signal than a simple list of violations. Teams can focus first on the highest-confidence issues, while still having visibility into lower-confidence areas that may require deeper review. The middle ground provides feedback to our platform team on how we should refine our judgment prompts to get more confident results.

## Turning Findings into Action

Scoring the full API surface and aggregating findings by domain into a dashboard gave each owning team a concrete view of the API design tech debt in its area. Instead of relying on scattered anecdotes or one-off review comments, teams could see a prioritized list of fields and types that may need migration.

This also enabled a [ratcheting](https://www.notion.com/blog/how-we-evolved-our-code-notions-ratcheting-system-using-custom-eslint-rules) model in our continuous integration pipeline. The goal isn’t to fix every issue immediately (unrealistic for a large API with many production clients), but to stop the problem from getting worse while the existing surface improves gradually:

- New API changes are held to the current standard.
- Existing issues are tracked as known debt, not silently ignored.
- Teams migrate or deprecate older patterns as the acceptable threshold tightens over time.

This matters most for public or widely consumed APIs, where cleanup is constrained by client migration. The output of the system isn’t “delete all bad fields.” It’s a prioritized map of where the API no longer matches our current standards.

## Why LLMs Are Useful Here

LLMs aren’t perfect judges of API design here. What they’re good at is reading code and schema together against policy written in plain language, then producing a structured assessment for cases a static rule can’t enforce.

A static rule can tell us a field is a list. It can’t tell us whether that list is unbounded based on user input and should be paginated. An LLM can inspect the resolver, compare it against policy examples, and explain why a field does or doesn’t match the pattern.

That explanation matters more than the score itself. We want to know why the system flagged something, so the owning team can quickly judge whether the finding is real and plan a migration.

## What This Does Not Solve

LLM-based review does not remove the need for API ownership or design judgment.

There are still false positives, cases where the implementation doesn’t tell the full story, and product constraints that make an imperfect shape the right tradeoff anyway.

The system also does not automatically migrate clients or make breaking changes safe. It can identify API debt, but teams still need to plan migrations carefully.

What it does give us is a scalable way to find patterns that were previously limited by human review. We can encode our guidelines for AI, run them consistently, and use the results to drive better conversations.

## Conclusion

We shifted left with an LLM-assisted code review agent, then turned the same approach backward to score our existing API surface and ratchet down the debt we found. The result isn’t a fully automated governance system, but it does make API quality visible enough for teams to actually act on it. Next, we’re tightening those thresholds and extending the model to more of our schema.

*Gusto is hiring engineers who care about API design and code quality at scale. Learn more at*[*gusto.com/about/careers*](https://gusto.com/about/careers)*.*
