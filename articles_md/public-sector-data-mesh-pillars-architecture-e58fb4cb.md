---
title: "Public sector data mesh: Pillars & architecture"
source: "Elastic Blog"
source_id: "elastic-blog"
category: "company"
url: "https://www.elastic.co/blog/data-mesh-public-sector"
author: ["Oksana Abramovych"]
published: "2026-11-30"
fetched_at: "2026-12-15T06:07:33+00:00"
tags: []
---

# Public sector data mesh: Pillars & architecture

_Original: https://www.elastic.co/blog/data-mesh-public-sector_

By

[Oksana Abramovych](https://www.elastic.co/blog/author/oksana-abramovych)

November 30, 2026

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/bltabda5fa4bd89d1bb/6b0dd2e9e56da3f89e093047/getty-images-JG_KYlI11qM-unsplash_(1).jpg)

What is a data mesh in the public sector? A data mesh is a way to organize distributed data so that teams can find, access, and analyze it where it already lives without copying it into one central system. Each agency or department owns its data, treats it as a usable product, and shares it securely through a common search layer. For government teams working across cloud, on-premises, and air-gapped environments, a data mesh breaks down silos while keeping ownership and control in place.

Think about the data behind defense intelligence, public health records, and urban planning models. These agencies generate enormous volumes of data all the time. The challenge grows when that data is spread across cloud platforms, on-premises systems, and specialized environments like satellites and emergency response centers. Information becomes hard to find, let alone use. And when teams work with different apps and data formats, interoperability breaks down.

So, how can agencies move past centralized silos? A data mesh offers an answer.

## What is data mesh?

A data mesh overcomes silos. Data collected across the entire network stays available to be retrieved and analyzed at any point in the ecosystem as long as the user has permission to access it. It provides a unified yet distributed layer that simplifies and standardizes how teams work with data.

Here's the short version:

- **Data stays put.** It isn't moved or copied into a central repository.
- **Owners keep control.** The teams closest to the data manage it.
- **Access is unified.** Authorized users search across sources through one layer.
- **Governance is built in.** Security controls check permissions at query time.

Short on time? This 2-minute explainer below breaks down what a data mesh architecture is and how it differs from a data fabric and a data lake.

![Video thumbnail](https://play.vidyard.com/aiUAe3YRY3x4dK4p6qqL52.jpg)

***Summary:****A data mesh architecture connects data sources without duplicating or centralizing them, so data stays with the people who know it best while authorized users securely search it.*

## 4 pillars of data mesh

Data mesh is built on four key principles:

- **Domain ownership:** How agencies and departments manage their own data
- **Data as a product:**Where those domain owners make sure their datasets are high quality and easily accessible
- **Self-service platforms:** Let both internal and external teams find and use high-quality data without IT holdups
- **Federated governance:** Makes sure everything’s working smoothly and securely across systems

Let’s look at each of these a little closer.

### Domain ownership

Instead of relying on a central IT team to manage all data, data ownership is distributed across government agencies and departments. Essentially, you’re building technical teams that mirror how the agency itself is structured. You want the people who are most intimately familiar with that data to own it. This can be applied to just about any public sector use case.

For example, the US Cybersecurity and Infrastructure Security Agency (CISA) uses a data mesh approach to gain visibility into security data from hundreds of federal agencies, while allowing each agency to retain control of its data.

[**Learn how Elastic accelerates CISA Zero Trust as a unified data layer.**](https://www.elastic.co/industries/public-sector/cisa-zero-trust-whitepaper)

This leads us to the second (and arguably most important) pillar — the one that the other three pillars are designed to support.

### Data as a product

Each dataset is treated as a product with clear documentation and quality standards. The department that owns the data needs to make sure it’s easily accessible and organized for when other departments need it. In other words, they are accountable and responsible for sharing that data as a usable product.

In government, this could be census information, emergency response data, or intelligence reports. It all depends on the structure of the project or government agency. What’s important is that this curated data will be ready to use when other teams come looking for it, and they won’t have to spend time cleaning or verifying it.

So, you may ask, isn’t this just another way to silo analytical data? What are the nuts and bolts of how other departments can access it? That leads us to our next pillar.

### Self-service platforms

Departments are being asked to do a lot here, and they’ll need convenient platforms that make their data accessible to others. Searchable catalogs for easy data discovery, query tools for real-time analysis, and the ability for users to clean and integrate data themselves as well as share insights through dashboards and APIs are all tools that can be used.

They’ll also need built-in governance to enforce access controls, which leads us to our final pillar.

### Federated computational governance

So, we’ve established that each department is in control of its own data. However, the data mesh still needs overarching governance protocols to keep it secure and prevent risk.

These security controls should be built into the system that retrieves the data rather than applied separately by each department. The system should check user permissions as part of the search and make sure people only see the data they’re allowed to access right from the start.

In the public sector, this could be anything from privacy regulations in healthcare data to classified information in defense systems.

![elastic vision of the data mesh graphic](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/bltdf8ab2fbc9739f4e/6b11928958ed8efe8e22d408/499118_Data_mesh_blog_1440x840_V1.png)

## Data mesh architecture

What does a data mesh architecture look like? A data mesh architecture is a framework that unites the four pillars into a working process for managing distributed data.

Implementing a data mesh architecture reduces friction in the collaboration process. It’s a game-changer for teams working with domain-specific data for model training and analytics thanks to its more user-centric approach.

A data mesh architecture creates more autonomy and more democratization of data but only if you have scalable, self-serve data observability. Data observability is what lets teams manage all that data under a single pane of glass.

Here's a simple way to tell the two apart:

- **Data observability** keeps eyes on the health and integrity of the data.
- **Data mesh architecture** handles the decentralized management of that data.

To manage data well, you have to see into it in detail. That's why effective observability is built into the architecture of a data mesh.

## Data mesh vs. other approaches

How does data mesh compare to alternative forms of analytical data architecture and storage? Let’s look at two others that often draw comparisons: Data fabric and data lakes.

### Data mesh vs. data fabric

Data mesh and data fabric are similar approaches in that they both take a decentralized approach, collecting data at remote sites. However, a data fabric takes data collected at one site and copies it to another site. This data is shared as individual records and cannot be correlated with other records unless it gets consumed by something that makes sense of it. This approach can often lead to data silos.

A data mesh approach does not rely on copying data and instead indexes data locally upon ingest into a distributed platform where users can search for data locally and across remote sites. In this model, data is unified at the [search platform layer](https://www.elastic.co/platform). Data is indexed once and then is available to any authorized user or use case.

### Data mesh vs. data lake

A data lake collects data and holds it for future use. It's a storage environment for structured, semi-structured, or unstructured data.

Data lakes can help data mesh owners as they process and curate their data products. A team might use a data lake for long-term storage of large, unstructured datasets, such as satellite imagery or public records, that don't have a specific purpose yet. But if a data lake gets disorganized and hard to navigate, it becomes a data swamp: murky, cluttered, and hard to extract value from.

## Data mesh vs. data fabric vs. data lake at a glance

| Approach | How data moves | How it's accessed | Common risk |
|---|---|---|---|
| Data mesh | Stays at the source, indexed once | Searchable locally and across sites through one layer | Requires governance and observability to work well |
| Data fabric | Copied from site to site | Shared as individual records that need consuming | Can create new silos |
| Data lake | Moved into a central pool | Must be processed before it's usable | Can become a disorganized data swamp |

### Data mesh and AI for the public sector

Data mesh can offer a way to democratize[AI and machine learning](https://www.elastic.co/elasticsearch/machine-learning) for public sector agencies. Traditionally, data science teams have operated as centralized hubs, pulling data from multiple sources to build models. That causes redundant work and inconsistencies, which makes models hard to reproduce.

A data mesh flips that model. By embedding AI development inside domain teams, you can clean and refine data at its source and create an AI-driven data product other departments can use.

Take national disaster responses for example. AI models embedded in emergency response teams analyze inputs like satellite imagery, sensor data, and public reports to pinpoint the hardest hit areas. With a data mesh, agencies and first responders can access this information immediately without waiting for centralized processing. As a result, response times improve.

A data mesh also strengthens AI governance because it builds governance from the start, standardizing tasks like model validation, bias detection, explainability, and monitoring for model drift.

Want to see the payoff? This short explainer below covers how a data mesh improves visibility, control, and data quality with a real example from CISA.

![Video thumbnail](https://play.vidyard.com/6EZLVC1gUMPnaQqfrE1RUY.jpg)

***Summary:****A data mesh improves data management through three benefits — broader visibility across connected systems, stronger control because data stays with its owners, and higher data quality because the teams closest to the data maintain it.*

## How to implement data mesh for public sector

Each public sector organization has a unique set of data needs, which is why one-size-fits-all data silos can be slow and stifling to internal and external users. A data mesh can be tailored to each agency from defense to [national security](https://www.elastic.co/industries/public-sector/national-security) to [federal and](https://www.elastic.co/industries/public-sector/civilian) [state and local](https://www.elastic.co/industries/public-sector/state-and-local) governments.

To get started with data mesh, follow these steps:

- Assign responsibility for data to specific departments.
- Treat datasets as well-documented, accessible assets built for internal and external use, and make sure they meet regulatory requirements.
- Give agencies, analysts, and policymakers tools to access and analyze data without relying on central IT.
- Enforce governance across agencies.
- Encourage secure data sharing across organizations to accelerate decisions and improve public services.

### Data mesh, FedRAMP, CMMC, and Zero Trust

How does a data mesh support compliance requirements? Governance in a data mesh should account for the frameworks agencies already operate under. When you enforce access controls, keep these in mind:

- [**FedRAM**](https://www.elastic.co/industries/public-sector/fedramp) standardizes security assessment for cloud services used by federal agencies.
- [**CMMC**](https://www.elastic.co/blog/elastic-cmmc-compliance) sets cybersecurity maturity requirements across the defense supply chain.
- [**Zero Trust**](https://www.elastic.co/what-is/zero-trust) verifies every user and request rather than trusting anything by default.

Because a data mesh checks permissions at query time, it fits naturally with a Zero Trust posture. Access decisions happen as part of the search, not as a separate step.

## Government and defense applications

Data mesh is a natural fit for [government](https://www.elastic.co/industries/public-sector) and defense sectors where vast, distributed datasets have to be securely accessed and analyzed in real time.

- In[defense](https://www.elastic.co/industries/public-sector/defense), it supports faster intelligence gathering and asset management, so operators in the field act on the latest information.
- In[public health](https://www.elastic.co/industries/healthcare), it helps integrate data from hospitals and research labs to respond to outbreaks quickly.
- Transportation departments can analyze traffic and weather data across cities.
- [Education](https://www.elastic.co/industries/public-sector/education) departments can review students' test scores over the past decade and cross-reference them with other data, such as time spent learning remotely versus in person.

### What is a global data mesh, and how does it help in DDIL environments?

A global data mesh extends the data mesh model across widely distributed and disconnected sites. Data stays at its source while remaining searchable and accessible everywhere it's authorized.

Consider the US Navy. Its digital modernization effort depends on the ability to "securely move any information from anywhere to anywhere." But traditional centralized storage is too risky, especially in air-gapped and denied, degraded, intermittent, and limited (DDIL) environments, where connectivity is constrained or intermittent.

A global data mesh lets data remain at its source while staying searchable across the Navy's operational landscape. This keeps operations resilient even if a server or data center fails, and it gives teams a unified view of mission-critical data without moving or duplicating it.

## Data mesh in action with Elastic

Elastic’s data analytics platform serves as a powerful global data mesh, offering[machine learning](https://www.elastic.co/elasticsearch/machine-learning),[natural language processing](https://www.elastic.co/what-is/natural-language-processing),[semantic search](https://www.elastic.co/what-is/semantic-search), alerting, and visualization. In other words, Elastic serves a unifying function by giving agencies full visibility into their data as well as the ability to ingest, organize, access, and analyze it.

Three key features set Elastic apart:

- [Cross-cluster search (CCS)](https://www.elastic.co/guide/en/cloud/current/ec-enable-ccs.html): Runs a single search request against one or more remote clusters, which is how Elastic enables a data mesh without moving data
- [Searchable snapshots](https://www.elastic.co/guide/en/elasticsearch/reference/current/searchable-snapshots.html): Provide a cost-effective way to access and query infrequently used, historical data
- [Role-based access control:](https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/user-roles#roles) Provides integrated security, so permissions are enforced as part of the search

Elastic’s data mesh approach can also serve as a foundation for modern security frameworks like [Zero Trust](https://www.elastic.co/industries/public-sector/zero-trust) and opens up new possibilities for data-driven operations.

[**Learn how to accelerate with Elastic as a global data mesh.**](https://www.elastic.co/industries/public-sector/accelerate-mission-elastic-global-data-mesh)

## Frequently asked questions

### What is a data mesh in the public sector?

A data mesh is a way to organize distributed data, so government teams can find, access, and analyze it where it lives without copying it into one central system. Each agency owns its data, treats it as a product, and shares it securely through a common search layer.

### What are the 4 pillars of a data mesh?

Domain ownership, data as a product, self-service platforms, and federated governance.

### What is the difference between a data mesh and a data fabric?

A data fabric copies data from site to site, which can create new silos. A data mesh keeps data at the source, indexes it once, and makes it searchable across sites through a unified layer.

### What is the difference between a data mesh and a data lake?

A data lake moves data into a central pool that must be processed before it's usable. A data mesh leaves data at its source and makes it searchable in place. A data lake can still support data mesh owners as a storage option for large, unstructured datasets.

### How can agencies break down data silos without moving data?

By indexing data where it lives and searching across sources through one layer. Cross-cluster search lets a single query run against multiple remote clusters, so teams access data without copying it.

### How does a data mesh support FedRAMP, CMMC, and Zero Trust?

A data mesh checks permissions at query time, which aligns with Zero Trust. Governance can be configured to respect FedRAMP and CMMC requirements as agencies enforce access controls across systems.

### How does a data mesh work in DDIL environments?

A global data mesh keeps data at its source and searchable even when connectivity is denied, degraded, intermittent, or limited. Operations stay resilient because data isn't dependent on a single central location.

### Can Elastic be used as a data mesh?

Yes. Elastic's platform acts as a global data mesh using cross-cluster search, searchable snapshots, and role-based access control to unify access without moving data.

###### Explore more data mesh resources for the public sector

- Using Elastic as a global data mesh: Unify data access with security, governance, and policy
- Accelerating CISA Zero Trust with Elastic as a unified data layer

*The release and timing of any features or functionality described in this post remain at Elastic's sole discretion. Any features or functionality not currently available may not be delivered on time or at all.*
