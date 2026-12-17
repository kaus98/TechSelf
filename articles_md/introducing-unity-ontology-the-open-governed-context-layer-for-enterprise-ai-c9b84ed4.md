---
title: "Introducing Unity Ontology: the open, governed context layer for enterprise AI"
source: "Databricks Engineering"
source_id: "databricks-engineering"
category: "company"
url: "https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai"
author: "@databricks"
published: "2026-12-16"
fetched_at: "2026-12-16T20:30:37+00:00"
tags: []
---

# Introducing Unity Ontology: the open, governed context layer for enterprise AI

_Original: https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai_

Skip to main content

- An open context layer, governed once with your data. Genie Ontology is now Unity Ontology, built into Unity Catalog so the domains, tags and permissions you define for data also govern context. It supports open standard formats and is open sourced in Unity Catalog OSS.
- Retrieval and feedback for any agent. Any MCP-compatible agent can retrieve governed context from the ontology and contribute what it learns back to it.
- A control plane for context. Ontology Manager is Generally Available, giving domain experts and context engineers one place to explore, govern and improve what agents have learned.

The gap in enterprise AI isn't model intelligence — it's business context. Models can reason, write code and orchestrate workflows, yet they still guess at how your business actually works. Give them the right context and the difference is dramatic: this year, Genie, powered by Genie Ontology, answered 91% of business questions correctly in an enterprise [benchmark built with Turing](https://www.databricks.com/blog/genie-genie-ontology-delivers-16-accuracy-less-half-tokens), versus 45% and 58% for two leading frontier agents, while using less than half the tokens.

But context silos are becoming the new data silos. According to the [Databricks AI Index](https://developers.databricks.com/ai-index), 75% of enterprises already use two or more AI models or agent harnesses, and 50% use three or more. Point context solutions have emerged as part of many of those app and agent stacks, so business context is accumulating independently in agent instructions, skills, memories, semantic models and point-to-point MCP integrations. A term like "active customer" ends up being defined differently depending on which agent you ask, and a correction made in one place never reaches the others. The result is inconsistent answers, longer-running tasks, tokens spent relearning what the business already knows, and a new governance risk. Context works; now it needs to work everywhere.

**Building a shared enterprise-wide ontology is becoming the single most important AI investment an enterprise can make**. A horizontal ontology not only ensures higher AI accuracy and lower token costs, but it establishes a unified framework for securing and governing context and data together. Bad context can be just as harmful to agents as bad data, and leaking context has the same business risk as leaking data itself.

**We believe the context layer for AI has to be open and governed**, and that these aren't in conflict. Open, because context, like data, belongs to the customer: it should connect to all data, work with every agent and stay portable through open standards like OWL and RDF. Governed, because context is only trustworthy if it is secured as strongly as the data it describes. Standalone context tools sit outside your catalog, forcing teams to duplicate domains, tags and permissions and risk drift as data changes. Working with customers, we came to a firm view: business context belongs inside the same catalog as your data and AI, grounded in the same domains, governed tags and access controls rather than bolted on from the outside. The lakehouse proved data could be both open and governed at scale. It's time to do the same for context.

Today, we're introducing [Unity Ontology](https://www.databricks.com/product/unity-ontology), evolving Genie Ontology into an open, governed context layer that every business can own. Built into Unity Catalog, which unifies open governance across tables, unstructured data and AI assets, Unity Ontology brings modeled business knowledge like Domains, Pages and Metric Views alongside automatically learned Ontology Snippets into the same catalog as everything they describe. That ensures access is aligned with your existing asset permissions. Unity Ontology is both open and open-sourced, supporting familiar standards so every agent in your organization shares one continuously improving understanding of your business.

To make this possible, we're introducing several new capabilities:

- Open sourcing Unity Ontology as part of Unity Catalog OSS
- Ontology Manager, now Generally Available, the control plane for exploring, governing and improving your ontology
- Unity Ontology MCP and APIs for any agent to retrieve governed business knowledge and context, and contribute back what they learn
- Ontology Management API for managing ontology content as code
- Open standards for import and export, including RDF, OWL, OKF and Ossie

![image4.gif](https://www.databricks.com/sites/default/files/blog_images/introducing-unity-ontology-the-open-governed-context-blog-img-1.gif) Above: Ontology Manager. The control plane for your enterprise ontology.

## Unity Ontology: a governed context layer for every agent

Unity Ontology carries forward [the principle behind Genie Ontology](https://www.databricks.com/blog/announcing-ga-genie-ontology): an ontology built automatically, governed alongside data and used by every agent. Most of its knowledge is learned automatically from data across your enterprise and how people and agents use it, including the queries they run and the artifacts they create. This extends to the documents, applications and systems that capture how your business operates. Teams complement this learned knowledge by governing the concepts that matter most, such as revenue and active customer, using [Domains](https://docs.databricks.com/uc-semantics/domains), [Pages](https://docs.databricks.com/uc-semantics/pages), [Metric Views](https://docs.databricks.com/uc-semantics/metric-views/) and certified assets in Unity Catalog. OntoRank evaluates the authority of both learned and governed knowledge, giving priority to governed definitions while selecting the most relevant context for each agent's question.

## Ontology Manager: the control plane for your enterprise ontology

Ontology Manager, **now Generally Available**, is the control plane for building, governing and continuously improving your ontology. It gives domain experts and context engineers a single view of what the ontology knows and how agents are using that knowledge across the enterprise. Teams can work with agents to enrich the ontology while retaining control over what becomes governed knowledge. Insights from agent activity help teams identify and prioritize important knowledge gaps. Usage metrics help them understand the impact of the ontology across the business. Key capabilities include:

- Domain view: Explore the full ontology across your account, organized by business domain and subdomain. See learned and governed knowledge side by side, with every item traceable to its source.
- Agent-assisted authoring: Use Genie Code to propose Domain structures and draft Pages based on existing enterprise knowledge, reducing the effort required to model business knowledge.
- Draft review: Review, edit and publish Pages drafted by Genie Code and other agents from a single review queue.
- Health metrics: See how many agent conversations cite ontology knowledge and identify the most frequently cited knowledge and top contributors in each domain.
- Insights: Get recommendations on which Domains to create, which assets to add and which to share more widely, prioritized by the number of conversations they could impact.
- Source management: Manage connections to external BI tools and document sources and monitor the status of each ingestion pipeline.

As the ontology grows, stewardship can be delegated by domain, giving the experts who know each area of the business best responsibility for its knowledge. This allows organizations to scale the development and governance of their ontology without relying on a central team.

![image1.png](https://www.databricks.com/sites/default/files/blog_images/introducing-unity-ontology-the-open-governed-context-blog-img-2.png)  Above: Displaying key metrics in Ontology Manager

To learn more about Ontology Manager, read the [companion blog](https://www.databricks.com/blog/introducing-ontology-manager-control-plane-your-enterprise-ontology).

## An agentic ontology built for self-improvement

A core part of the value proposition of an agentic context layer is that it’s constantly improving. We built Unity Ontology to benefit from every interaction an agent has with it. Any MCP-compatible agent, from general-purpose assistants like Claude and ChatGPT to agents embedded in business applications or built by your own teams, can now draw on Unity Ontology **and contribute back** what they learn. The more agents use the ontology, the richer and more useful it becomes.

The new Ontology MCPs expose tools for both directly retrieving and contributing knowledge. This allows any agent to not only retrieve both modeled and learned knowledge within Ontology to improve their accuracy, but also provide feedback and deposit and correct new information. This means a marketing manager using ChatGPT or Genie can not only share the same definition of ‘active users’ as the product engineer using Claude Code, but can also contribute to the understanding of the marketing leads stages definition for the product team, simply by using the agent of their choice.

### How this works

Consider a finance analyst using a custom-built agent to answer the question: "What was net revenue retention in EMEA last quarter?"

- Retrieve knowledge: The agent calls ontology_search which returns the most relevant OntoRanked results, including a Page documenting Finance's approved definition of net revenue retention, a Snippet that references the relevant Metric View for how to calculate NRR, and a Snippet about how to correctly filter for EMEA.
- Provide feedback: The agent calls ontology_submit_feedback to report which knowledge it used and how useful it was, helping domain experts understand what agents rely on.
- Contribute knowledge: When the analyst introduces a new business rule to exclude the divested Benelux entity from comparisons after Q2, the agent calls ontology_create_page to capture it as a draft Page for the Finance steward to review and publish.

![image3.png](https://www.databricks.com/sites/default/files/blog_images/introducing-unity-ontology-the-open-governed-context-blog-img-3.png)

In a single conversation, the agent has benefited from existing business knowledge and contributed to it. Rather than accumulating within individual agents, business knowledge accumulates in the ontology, **making it richer and more valuable to every agent the more it is used**.

For a more detailed example, see the [Unity Ontology MCP tools documentation](http://docs.databricks.com/agents/mcp-tools/unity-ontology).

## A complete map of your enterprise estate

Unity Ontology captures and infers business knowledge from structured and unstructured data, both inside and outside Databricks, giving agents a shared understanding of business definitions, rules and relationships. But agents often need to go deeper, finding and reading the underlying documents, wikis and tickets across applications like Google Drive, SharePoint, Confluence and Jira. Connecting to each of these systems individually via MCP adds latency, increases token consumption and risks missing relevant information in systems the agent doesn't know to search.

**Unity Search** (formerly Genie Search) indexes enterprise content alongside its source permissions. By making Unity Search and Unity Ontology tools available via MCP, any agent can quickly and efficiently find relevant business knowledge and underlying source content while respecting the user's permissions. When agents need to retrieve real-time information or take action in source applications, **Unity Gateway** governs live MCP connections with centralized visibility, auditing and runtime guardrails. Together, these capabilities give every agent both a governed understanding of how your business works and governed access to the systems where work happens.

## Governed in sync with your data, with every answer traceable

Standalone context layers and semantic tools introduce a new governance challenge. When business context is managed separately from the data it describes, organizations must maintain separate permissions and policies, increasing the risk of agents exposing sensitive business knowledge. Unity Ontology is built directly into Unity Catalog, which unifies governance across structured and unstructured data and AI assets, giving enterprises one foundation for governing both their data and the business knowledge derived from it.

**One governance model, always in sync with your data.** Domains, Pages and Metric Views are governed directly in Unity Catalog using the same constructs as everything else in your data and AI estate. For example, the Finance domain you created to organize tables, Metric Views and dashboards is the same domain that organizes Finance’s Pages and Ontology Snippets, with the same delegated stewardship model. Learned Ontology Snippets inherit the permissions of the underlying assets they come from. Every request is evaluated against the calling user's access rights—so if a user loses access to a table, dashboard or document, their agents immediately stop seeing context derived from it.

**Every piece of context is traceable to its source.** Unity Ontology preserves the provenance of the knowledge it returns, including governed Pages, metric definitions and learned Ontology Snippets. Domain experts can inspect the underlying sources to verify the knowledge agents are using and determine whether it needs to be corrected or refined.

**Agent access is controlled centrally.** Together with Unity Gateway, security and compliance teams control which agents and models can connect to the ontology, enforce runtime guardrails and policies, and monitor usage and costs—giving enterprises one governance framework across data, AI and business context.

## Open standards and open source keep your context portable

Business context is becoming one of the enterprise's most valuable assets. When that knowledge is locked inside individual agents or proprietary systems, adopting new models or tools can mean rebuilding much of it. Unity Ontology is designed so that your business context remains yours, regardless of which agents, models or applications you choose to use.

Any MCP-compatible agent can connect to Unity Ontology, and teams can programmatically access modeled knowledge through the Ontology Management API. Support for import and export using open standards and formats, including RDF, OWL, OKF and Ossie (coming soon), allows organizations to build on their existing investments in knowledge graphs and make their ontology knowledge available to other systems.

![image5.gif](https://www.databricks.com/sites/default/files/blog_images/introducing-unity-ontology-the-open-governed-context-blog-img-4.gif) Above: Importing an external ontology in Ontology Manager

## Curation and governance in code

For teams that prefer to manage their ontology as code, the [Ontology Management API](https://docs.databricks.com/api/knowledge/v1/page) enables them to apply the same development and governance practices they use for data, including agent-assisted authoring, source control, review and deployment pipelines. Teams can programmatically manage Domains and their assets, author Pages and publish drafts, import business glossaries in bulk and manage stewardship permissions. A Finance team, for example, can maintain its metric definitions in a source-controlled repository, review changes through pull requests and independently deploy approved updates through existing pipelines.

The following example shows how a Finance team can use the API to create a draft Page from a metric definition maintained in source control.

python

```python
from databricks.sdk import WorkspaceClient
from pathlib import Path
import requests

w = WorkspaceClient()

# Create a draft Page from a source-controlled definition
requests.post(
    f"{w.config.host}/api/2.0/knowledge/pages",
    headers=w.config.authenticate(),
    json={
        "domain": "domains/<finance-domain-id>",
        "display_name": "Net Revenue Retention",
        "synonyms": ["NRR"],
        "body": Path("metrics/nrr.md").read_text(),
        "state": "DRAFT"
    }
).raise_for_status()
```

## Unity Ontology is now open source

In 2024, we open-sourced Unity Catalog because open table formats alone were not enough to prevent walled gardens. Today, the same shift is happening with enterprise context: open standards matter, but the context layer itself needs to be open. Because Unity Catalog is the only open-source catalog that unifies governance across structured data, unstructured data, and AI assets, it provides the foundation an open enterprise context layer requires.

Today, we are releasing an initial open-source implementation of Unity Ontology on a [branch in Unity Catalog OSS](https://github.com/unitycatalog/unitycatalog/tree/ontology). This initial release includes:

- Core ontology data model and APIs: Domains, Pages (with full CRUD APIs) and a streamlined model for Ontology Snippets, designed as raw, “bronze” knowledge that teams can review and promote into governed Pages.
- Bulk ingestion API: Ingestion APIs that let teams and partners build connectors to external SaaS applications and enterprise tools, so they can import and sync Snippets and Pages into their ontology.
- Ontology MCP: Open MCP tools that let agents search the ontology and retrieve relevant Pages and Snippets, inspect asset metadata, draft new Pages, and submit feedback to improve the ontology.
- Ontology Manager UI: A lightweight UI to explore your ontology in Unity Catalog OSS.

We did not release Unity Ontology as a standalone project, and that is deliberate. An open ontology that sits apart from the catalog recreates the problem we set out to solve: context governed separately from data. Shipping it in Unity Catalog OSS means the open-source version gets the same define-once governance model as the managed one.

![](https://www.databricks.com/sites/default/files/inline-images/ontology-tour-oss2.gif) Above: Tour of Unity Ontology in Unity Catalog OSS

Together, Unity Catalog OSS and Unity Ontology bring data, AI, and enterprise context under one open governance model, giving every organization full control over its business knowledge without vendor lock-in.

## Get started

If you use Genie Ontology today, you are already building your Unity Ontology. Your existing Ontology Snippets, Metric Views, Domains and Pages carry forward, and Genie continues to use the same knowledge.

- Open Ontology Manager from the Discover page or the Ontology tab in Genie
- Connect your agents with the Unity Ontology MCP tools documentation
- Learn how to manage ontology content as code with the API reference
- Visit the Unity Ontology web page and product documentation
- Explore the Unity Catalog open-source project
- Read the Introducing Ontology Manager blog for a deeper look, and the Genie Ontology General Availability announcement for the background

We can't wait to see how Unity Ontology helps every agent across your enterprise work from the same governed understanding of your business. This is only the beginning, and we have much more planned for Unity Ontology in the months ahead.

## FAQs

**What is Unity Ontology?** Unity Ontology is the open, governed context layer for enterprise AI, built into Unity Catalog. It gives every agent one shared understanding of your business. It combines knowledge learned automatically from your data and how people use it with definitions your teams govern, such as Domains, Pages and Metric Views. Because it lives in the same catalog as your data, context is secured with the same permissions.

**What happens to my existing Genie Ontology?** Genie Ontology is now Unity Ontology, and your existing knowledge carries forward. Your Ontology Snippets, Metric Views, Domains and Pages stay in place, and Genie continues to use the same knowledge. The difference is that this knowledge is now available to any MCP-compatible agent and not only to Genie.

**Can agents other than Genie use Unity Ontology?** Yes, any MCP-compatible agent can use Unity Ontology through the Unity Ontology MCP tools. That includes general-purpose assistants like Claude and ChatGPT and agents your teams build themselves. Agents can retrieve governed context and contribute back by submitting feedback and drafting new Pages for domain experts to review. For programmatic access, teams can use the Ontology Management API.

**How does Unity Ontology keep business context secure?** Unity Ontology is governed in Unity Catalog using the same domains, tags and permissions as your data. Learned Ontology Snippets inherit the permissions of the assets they come from, and every request is checked against the calling user's access rights. If a user loses access to a table, dashboard or document, their agents stop seeing context derived from it. With Unity Gateway, security teams can also control which agents and models connect to the ontology.

**Is Unity Ontology open source?** Yes, an initial open-source implementation of Unity Ontology is available on a branch in Unity Catalog OSS. It includes the core ontology data model and APIs, bulk connector ingestion APIs, Ontology MCP tools and a lightweight Ontology Manager UI. Unity Ontology also supports import and export in open standards, including RDF, OWL, OKF and Ossie (coming soon).

Related tags:

[Announcements](https://www.databricks.com/blog/tag/announcements)

### Get the latest posts in your inbox

Subscribe to our blog and get the latest posts delivered to your inbox.

## Sign up

[View all blogs](https://www.databricks.com/blog)
