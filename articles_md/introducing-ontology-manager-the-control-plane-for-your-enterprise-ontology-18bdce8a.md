---
title: "Introducing Ontology Manager: The control plane for your enterprise ontology"
source: "Databricks Engineering"
source_id: "databricks-engineering"
category: "company"
url: "https://www.databricks.com/blog/introducing-ontology-manager-control-plane-your-enterprise-ontology"
author: "@databricks"
published: "2026-12-16"
fetched_at: "2026-12-16T20:32:18+00:00"
tags: []
---

# Introducing Ontology Manager: The control plane for your enterprise ontology

_Original: https://www.databricks.com/blog/introducing-ontology-manager-control-plane-your-enterprise-ontology_

Skip to main content

- Ontology Manager, now Generally Available, is the control plane for Unity Ontology. It lets you build, explore and continuously improve everything your ontology knows, from what agents learn automatically to what your teams govern. Built-in health metrics show how your ontology is used, and proactive recommendations help you prioritize the most impactful improvements.
- Teams can build on what Unity Ontology has already learned, use Genie Code to speed up ontology development, connect knowledge sources like Power BI and delegate stewardship of each domain to domain experts.
- Ontology Manager is also where you'll be able to model the relationships and actions that connect your core business concepts through an interactive graph, and import and export ontologies in open standards like OWL, RDF, OKF and Ossie.

The quality of an agent's answers depends on how well it understands your business. To answer accurately, agents need to know where to find the right data, which sources to trust and how to interpret that data in the context of your business.

As we [announced today](https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai), [Unity Ontology](https://www.databricks.com/product/unity-ontology) is the open, governed context layer for enterprise AI, built into Unity Catalog. It provides this context by combining knowledge continuously learned from agent interactions, dashboards, human queries, notebooks and BI semantic models with business definitions your teams govern in Unity Catalog.

As organizations build out their ontologies, they need to understand what the ontology knows, how it is being used and where it needs improvement. They also need tools to manage and enrich it, and the ability to delegate ownership to the domain experts who best understand each area of the business.

Today we are announcing the General Availability of Ontology Manager, the control plane for building, governing and continuously improving your ontology. [Ontology Manager](https://docs.databricks.com/unity-ontology/ontology-manager) provides a single place to explore business knowledge by domain, monitor the performance of your ontology and act on recommendations to improve it. You can organize what the ontology has learned, fill in what it missed, delegate each domain to the experts who know it best and, in the future, model the relationships and actions that connect the core concepts of your business.

![](https://www.databricks.com/sites/default/files/inline-images/Hero.gif?v=1797375704) Above: A brief walk-through of the Ontology Manager UI

A lightweight version of the Ontology Manager UI is also included in the initial open-source release of Unity Ontology in Unity Catalog OSS. To learn more, read the [Unity Ontology announcement blog](https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai).

## Exploring your ontology

Ontology Manager provides a single view of your ontology, organized by business domain and subdomain. Within each domain, you can explore the knowledge the ontology has learned automatically alongside the knowledge your teams govern, and see how the two relate, scoped to the workspace you’re currently in.

- Learned knowledge appears as Ontology Snippets, each one linked to the asset it was derived from so you can trace where the knowledge originated, who authored the source and how OntoRank assessed its authority.
- Modeled knowledge includes Pages, Metric Views, certified tables, Genie agents, dashboards and other assets your teams have associated with the domain. You can select any piece of knowledge or asset to inspect its contents, sources and contributors directly within Ontology Manager.

You can also see Domains Unity Ontology has inferred on its own and knowledge not yet associated with any domain, which helps you identify where to organize next. Because Unity Ontology is built into Unity Catalog, governance carries through. Ontology Snippets inherit the permissions of the assets they were learned from, so people and their agents only see knowledge derived from data they can access.

![image7.gif](https://www.databricks.com/sites/default/files/blog_images/introducing-ontology-manager-the-control-plane-for-blog-img-2.gif?v=1797362994) Above: Exploring Unity Ontology Domains

## Building on what agents have learned

Once you can see what the ontology contains, the next step is to refine it. Because Unity Ontology has already learned much of your business context, you do not need to model everything from scratch. Instead, you start from what's already there: group it into Domains, add Pages where agents need more context and delegate stewardship of each domain to the experts who know it best.

The starting point is your domain structure. [Domains and subdomains](https://docs.databricks.com/uc-semantics/domains) group knowledge and assets by business area, so when an agent encounters a term that means different things to different teams it can apply the definition that fits the question. You can create Domains manually or work conversationally with Genie Code, which asks questions about your organization, proposes a structure and lets you iterate before applying changes. Once Domains are in place, you can associate relevant tables, Metric Views, dashboards and Genie agents with each one so that agents know which sources to trust for each area of the business.

Where agents need context that goes beyond what they have learned, you can create [Pages](https://docs.databricks.com/uc-semantics/pages) to document business concepts, definitions and processes. Pages can be authored manually, created programmatically via APIs or drafted by Genie Code from files, free-form text or existing documentation accessible through MCP connections. Organizations with existing business glossaries can also bulk import them. Learn more about Pages in our [recent announcement](https://www.databricks.com/blog/unity-catalog-pages-governed-home-your-business-knowledge-genie-ontology).

Organizing the ontology by domain also determines who is responsible for maintaining it. Rather than relying on a central team to model and maintain knowledge across the entire business, you can delegate stewardship of each domain to the experts who know that area best. Domains are governed in Unity Catalog, and curator permissions control who can manage each domain, so Finance and Marketing can each curate their own definitions without waiting on a central team. To learn more about domain permissions, [read our product documentation](https://docs.databricks.com/uc-semantics/domains#curator-permissions).

![image6.gif](https://www.databricks.com/sites/default/files/blog_images/introducing-ontology-manager-the-control-plane-for-blog-img-3.gif?v=1797362994) Above: Curating Unity Ontology with Genie Code.

## Tracking ontology health

Once you have explored and built out your ontology, you need to know whether it is actually helping agents answer questions. Ontology Manager's health metrics show how your ontology is used in conversations over time.

Across the whole ontology, you can see how many conversations took place, how many needed the ontology, and how many cited ontology content, such as an asset, Page or Ontology Snippet, in the final answer. Within a domain, you can see how many conversations retrieved content from that domain and how many cited it. If your Finance domain's content is retrieved in hundreds of conversations but rarely cited, that may be a signal that the domain needs additional business context or better-curated assets.

Ontology Manager also surfaces the most frequently cited Pages and Ontology Snippets, both across the full ontology and within individual domains. This helps domain experts understand which knowledge agents rely on most, so they can prioritize keeping it accurate and current. You can also see the top contributors to each domain, which makes it easier to identify the right people to involve when knowledge needs to be reviewed or updated.

![](https://www.databricks.com/sites/default/files/inline-images/Health-Metrics.png?v=1797387777) Above: Ontology Manager shows health metrics for Unity Ontology.

## Improving your ontology with proactive recommendations

Health metrics tell you where the ontology is strong and where it is thin. The **Insights** section goes further by recommending specific actions you can take to close the gaps.

Insights surfaces three types of recommendations based on your organization's data estate and how people use agents like Genie. It can recommend **Domains to create** based on patterns in your existing assets, giving you a starting point for organizing parts of the ontology that are not yet structured. It can identify **high-authority assets to add** to existing Domains, strengthening the sources agents draw on. And it can flag **assets to share more broadly** when your agents frequently try to use an authoritative asset but cannot because users lack access to it.

Each recommendation shows the estimated number of monthly conversations it could affect, so you can prioritize based on actual demand rather than intuition. You can review, edit, accept or dismiss recommendations directly from Ontology Manager.

Insights will also surface **knowledge gaps**. Unity Ontology finds the concepts and metrics people ask about most that lack governed definitions, and Ontology Manager puts them in a review queue where admins route each one to the domain expert best placed to close it.

![image5.png](https://www.databricks.com/sites/default/files/blog_images/introducing-ontology-manager-the-control-plane-for-blog-img-5.png?v=1797362994) Above: Knowledge insights in Ontology Manager.

## Connecting additional knowledge sources

The ontology can only learn from sources it can reach. Much of an organization's business logic already lives in the semantic models of BI tools, and much of its working knowledge lives in the documents, tickets and wikis where teams record decisions. Ontology Manager gives platform admins a central place to see the status of these sources, from the pipelines that feed the ontology to the Unity Search connectors that agents use alongside it. Knowledge sources currently supported include:

- External knowledge sources. Customers can connect to their Power BI semantic models, enabling their already defined business logic to become part of the ontology without being rebuilt. Support for more connectors, like Tableau, Sigma and Looker, is coming soon.
- Unity Search. Unity Search (formerly Genie Search) indexes enterprise content from Google Drive, Jira, Confluence and Workday, with SharePoint in Beta alongside its source permissions. With Unity Search and Unity Ontology tools available via MCP, any agent can find relevant business knowledge and the underlying documents, wikis and tickets while respecting the user's permissions.

Admins can also monitor the status of Databricks sources that feed the ontology, including when each asset type was last processed and which assets were skipped or failed. This makes it easier to troubleshoot issues, such as understanding why a particular asset is not yet represented in the ontology.

![image2.png](https://www.databricks.com/sites/default/files/blog_images/introducing-ontology-manager-the-control-plane-for-blog-img-6.png?v=1797362994) Above: Administration with Ontology Manager.

## What's next for Ontology Manager

If you've already modeled your business using open standards like OWL, RDF, OKF and Ossie, you'll be able to import that ontology into Ontology Manager instead of rebuilding it from scratch.

![](https://www.databricks.com/sites/default/files/inline-images/Import1.gif?v=1797375902) Above: Importing external ontologies through Ontology Manager.

Then, in a new Graph view, you'll be able to keep building on it: draw the relationships between concepts and define actions, such as approving a refund or reserving inventory, either by hand or by asking Genie Code to make the changes for you. Unity Ontology uses what you model alongside what it has learned, so agents follow the relationships that matter most to your business.

![image9.gif](https://www.databricks.com/sites/default/files/blog_images/introducing-ontology-manager-the-control-plane-for-blog-img-8.gif?v=1797362994) Above: Curating Unity Ontology directly in the graph view.

When you need it elsewhere, you'll be able to export your ontology in the same open formats to use in other systems.

![image4.gif](https://www.databricks.com/sites/default/files/blog_images/introducing-ontology-manager-the-control-plane-for-blog-img-9.gif?v=1797362994) Above: Exporting Unity Ontology via the Ontology Manager UI.

Once your concepts and relationships are in place, you will be able to define what agents can do with them. Soon, actions will become a new building block of the ontology. Teams will be able to define business operations, such as approving a refund or reserving inventory, and register them alongside Domains, Pages and Metric Views. Agents will discover which actions are available to them through the ontology and execute them within the same governance framework.

![image11.gif](https://www.databricks.com/sites/default/files/blog_images/introducing-ontology-manager-the-control-plane-for-blog-img-10.gif?v=1797362994) Above: Sneak peek of Actions in Ontology Manager

We are also investing in ways to keep the ontology accurate as your business changes. Teams will be able to promote useful Ontology Snippets into governed Pages, so the learned knowledge agents rely on most can become knowledge your teams own. Drift detection will benchmark the ontology against your own set of questions and show when accuracy changes over time.

## Getting started

Ontology Manager is now Generally Available. Open it from the Discover page in your Databricks workspace or in Genie One by selecting the Ontology tab. For more information please refer to the [Ontology Manager product documentation](https://docs.databricks.com/unity-ontology/ontology-manager).

## FAQs

**What is Ontology Manager?** Ontology Manager is the central place to explore, build, monitor and govern your organization's ontology in Databricks. It brings together learned and modeled knowledge into a single experience organized by business domain, and it provides domain experts and context engineers with the tools to manage and improve the ontology over time. Ontology Manager is now Generally Available.

**Who can use Ontology Manager?** Anyone in your organization can explore the ontology and see the knowledge associated with each business domain, subject to their existing Unity Catalog access controls. Platform admins and the domain experts and context engineers they designate can also build out Domains, associate assets, create Pages and act on recommendations to improve ontology coverage.

**Do I need to build my ontology from scratch?** No. Unity Ontology continuously learns knowledge from your organization's data and metadata, so Ontology Manager already has a foundation to explore and build on. You can organize what Unity Ontology has learned into business domains, enrich it with Pages and use Genie Code to draft new knowledge from existing documentation or files.

**How does Ontology Manager help me prioritize ontology improvements?** Ontology Manager tracks health metrics such as how many conversations needed the ontology and how many cited ontology content, both across your entire ontology and within individual domains. The Insights section surfaces recommendations for Domains to create, assets to add and assets to share more broadly, each showing the estimated number of monthly agent conversations it could affect.

**Can Ontology Manager connect to business knowledge that lives outside Databricks?** Yes. Ontology Manager gives platform admins a central place to see the status of external knowledge sources, with links to the account console to set them up. You can import Power BI semantic models to incorporate existing business logic into your ontology. For documents, wikis and tickets in systems such as Confluence, Jira and Google Drive, Unity Search indexes that content alongside its source permissions, so any agent can find the underlying source content together with the business knowledge in your ontology while respecting the user's permissions.

**Can I import an existing ontology into Ontology Manager?** Not yet. Import and export in open standards like OWL are coming next, so you can bring in an ontology you've modeled elsewhere or export yours to use in other systems.

Related tags:

[Announcements](https://www.databricks.com/blog/tag/announcements)

### Get the latest posts in your inbox

Subscribe to our blog and get the latest posts delivered to your inbox.

## Sign up

[View all blogs](https://www.databricks.com/blog)
