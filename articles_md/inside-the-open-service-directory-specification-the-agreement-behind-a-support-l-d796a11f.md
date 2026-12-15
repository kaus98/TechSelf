---
title: "Inside the Open Service Directory specification: the agreement behind a support listing"
source: "Zendesk Engineering"
source_id: "zendesk-engineering"
category: "company"
url: "https://zendesk.engineering/inside-the-open-service-directory-specification-the-agreement-behind-a-support-listing-f86144253242?source=rss----a88376ea904a---4"
author: "Natasha Koh"
published: "2026-11-05"
fetched_at: "2026-12-15T06:06:38+00:00"
tags: []
---

# Inside the Open Service Directory specification: the agreement behind a support listing

_Original: https://zendesk.engineering/inside-the-open-service-directory-specification-the-agreement-behind-a-support-listing-f86144253242?source=rss----a88376ea904a---4_

[Agentic Ai](https://medium.com/tag/agentic-ai?source=post_page---header_tags--f86144253242------------------------------------------)

[Software Engineering](https://medium.com/tag/software-engineering?source=post_page---header_tags--f86144253242------------------------------------------)

[Customer Service](https://medium.com/tag/customer-service?source=post_page---header_tags--f86144253242------------------------------------------)

[AI](https://medium.com/tag/ai?source=post_page---header_tags--f86144253242------------------------------------------)

[Ai Assistant](https://medium.com/tag/ai-assistant?source=post_page---header_tags--f86144253242------------------------------------------)

[Natasha Koh](https://medium.com/@natasha.koh?source=post_page---byline--f86144253242------------------------------------------)

8 min read

·

Nov 5, 2026

--

*Part 1 of 3: For support-platform engineers making their services discoverable, and developers connecting AI assistants to them.*

A customer can ask an AI assistant to make an appointment, request a replacement, or follow up on an issue. The AI assistant may understand what the customer wants and still need to find a suitable support service and check the brand’s endorsement before connecting. A wrong destination or a dead end can leave the customer starting over.

Our announcement introduced the Open Service Directory (OSD), a specification and directory for discovering brand-endorsed support services. The specification was designed to complement a range of AI-agent interaction protocols, including the [Personal Agent Protocol](https://personalagentprotocol.org) (also known as *Poppy*), by providing a shared way to discover and check support listings. When an AI assistant finds a listing, it needs to answer three questions:

***What does the listing describe? Where does it lead? How can the AI assistant check the brand’s endorsement?***

[The OSD specification](https://docs.openservicedirectory.org/0.3.0/specifications) defines the fields and publication rules an AI assistant uses to read and check a listing. Let’s take a look at how this works with *CoolFlow*, a fictional brand that sells and services air conditioners. Its customer asks their AI assistant: “Can you move my air conditioner repair to Monday?” Following that request from search to connection will show us what CoolFlow’s listing needs to contain and how the AI assistant uses it.

Press enter or click to view image in full size

An AI assistant reaches CoolFlow’s support using a registry entry, the brand’s manifest to connect to is service

CoolFlow’s service listing is an entry: a record of what its support service handles and where to find its connection details. In this example, the registry holds a copy for search, and CoolFlow publishes the entry in a manifest on its own domain. The AI assistant finds a candidate (**step 1**) and checks it against CoolFlow’s publication (**step 2**). Once it selects a suitable matching entry, it reads the entry’s card, the document that holds the connection details, and connects to the service (**step 3**).

A platform prepares the entry and connection details and coordinates publication with the brand. To learn more about this process, let’s start with what the service entry needs to contain.

## The service entry: what the AI assistant needs to know

[Agentic Resource Discovery (ARD)](https://agenticresourcediscovery.org/) defines the JSON entry format for describing a service and locating its connection document. [OSD uses this format](https://docs.openservicedirectory.org/concepts/osd-and-ard/) and adds the business’s name and publication domain, so the same description supports both registry search and the brand check.

The CoolFlow entry below uses illustrative service details and example domains.

Press enter or click to view image in full size

Components of an OSD entry

The figure groups the fields by their role in the workflow:

**A. Resource identity and search descriptions.**`identifier` uses ARD’s domain-anchored URN form, `urn:air:<publisher>:<namespace>:<agent-name>`. The publisher domain anchors discovery identity independently of the card’s location; displayName gives it a readable name. ARD recommends two to five `representativeQueries` describing user requests such as “move my repair to Monday.” These examples and the description help the registry match the appointment request during **search (step 1)**.

**B. Connection details / How to connect.** `type` says the linked document is a Model Context Protocol (MCP) Server Card: a JSON document containing connection details for a service that exposes tools and data through MCP. During connection**(step 3)**, the AI assistant reads the card at url to find the connection endpoint. An entry can instead contain the complete card in data; ARD requires exactly one of `url` or `data`.

**C. Which brand and domain.** OSD requires `osd:brandName`, `osd:brandDomain`, and the `@context` declaration. These identify CoolFlow as the represented business and coolflow.example as the domain where the AI assistant **checks the brand’s publication (step 2)**.

These fields establish a baseline for discovery. Beyond this basic structure, entries can be adapted to fit different connection protocols and include extra brand context. Seeing how these pieces come together can help you work with various setups and inform you when to add custom details when necessary.

### Service entries for MCP and A2A

CoolFlow’s entry points to an MCP Server Card, which leads the AI assistant to an MCP connection. A service using Agent2Agent (A2A), a protocol for communication between agents, would point to an A2A Agent Card instead.

The registry uses the same HTTP search interface for either entry type; the AI assistant needs the protocol client appropriate to the card when connecting. Discovery is **protocol agnostic** because a service can use a different connection protocol without requiring a different discovery interface.

### The Personal Agent Protocol (Poppy)

The Personal Agent Protocol ([https://personalagentprotocol.org](https://personalagentprotocol.org)), also called Poppy, describes how personal AI assistants discover and use a company’s interfaces, which can include MCP APIs. If CoolFlow offered appointment support through Poppy, it could describe that route with another OSD entry. Its connection fields could look like this:

```
{  "@context": {    "osd": "https://openservicedirectory.org/ns#"  },  "description": "Support for air conditioner repairs and appointment changes through the Personal Agent Protocol.",  "displayName": "CoolFlow Support",  "identifier": "urn:air:coolflow.example:support:poppy",  "osd:brandDomain": "coolflow.example",  "osd:brandName": "CoolFlow",  "representativeQueries": [    "Move my repair to Monday",    "Change my appointment"  ],  "type": "application/poppy+json",  "url": "https://coolflow.example/.well-known/poppy.json"}
```

A Poppy-aware client using OSD could search for CoolFlow’s appointment support and receive that entry. After identifying CoolFlow as the intended business, it would compare the complete entry with CoolFlow’s brand publication. If they match, the client could follow `url` and use its Poppy support to read the company’s interfaces and sign-in options.

You can describe both routes with the same OSD entry format and discover them through the same search interface. Here, the referenced document and protocol client change but the brand fields still identify whose publication to check.

### Enhancing shared entries with brand context

The brand fields in group C are OSD additions to ARD’s entry format. `@context` declares that the `osd: prefix` refers to OSD’s vocabulary, so an AI assistant can interpret `osd:brandName` as OSD’s brand-name field alongside the inherited ARD fields.

Your platform can declare another prefix in `@context` for its own descriptive fields. Registries preserve those published fields even when they do not use them for ranking, so the additional information can travel with the entry through independently built systems.

In this entry, `osd:brandDomain` gives the AI assistant client coolflow.example as the place to check endorsement. To establish that CoolFlow endorses the description returned by the registry, the AI assistant retrieves the entry CoolFlow publishes there.

## The brand manifest: where CoolFlow endorses the entry

CoolFlow publishes its endorsed entries in a manifest: a JSON document on the brand’s own domain. Its location lets a client find the publication using `osd:brandDomain` from the entry.

### The entry inside its manifest

OSD 0.3.0 requires publication at [https://coolflow.example/.well-known/ard.json.](https://coolflow.example/.well-known/ard.json.) Here is a complete illustrative manifest containing the entry from the A/B/C figure:

```
{  "entries": [    {      "@context": {        "osd": "https://openservicedirectory.org/ns#"      },      "description": "Support for air conditioner repairs and appointment changes.",      "displayName": "CoolFlow Support",      "identifier": "urn:air:coolflow.example:support:assistant",      "osd:brandDomain": "coolflow.example",      "osd:brandName": "CoolFlow",      "representativeQueries": [        "Move my repair to Monday",        "Change my appointment"      ],      "type": "application/mcp-server-card+json",      "url": "https://support.coolflow.example/server-card.json"    }  ]}j
```

The entries array can contain several services, such as appointments and billing. Each published entry endorses its own resource. The AI assistant’s application still needs to establish that the domain belongs to the intended business.

### The brand keeps control of its endorsement

An authorized support platform can prepare and maintain the manifest, but it needs the brand’s website operator to serve that file publicly at the required URL on coolflow.example. The card can be hosted on support.coolflow.example or on the platform’s domain. The business controls which entry it publishes while the platform chooses where to host the service and card.

An AI assistant that knows CoolFlow’s domain can read the brand’s endorsed entries directly from its manifest. For AI assistants looking for a service by brand or task across the businesses your platform supports, those descriptions can also feed a searchable index.

## The search result: a copy the AI assistant can check

A registry provides that searchable view. It can match the appointment request against descriptions and representative queries, then return candidate entries. The common POST `/search` interface lets AI assistant clients request those candidates across registries using the same contract release, while each operator chooses its own admission process and ranking.

### A complete entry for the brand check

OSD requires the registry to return the complete entry. If it shortened CoolFlow’s description, the new string could still pass that schema constraint while differing from the publication. Preserving the published values gives the AI assistant both the connection reference and the description it can compare with CoolFlow’s manifest.

The registry adds score, expressing relevance from 0 to 100, and source, identifying where the entry was indexed. These search annotations sit alongside the entry’s fields and are excluded from the comparison. They help the client assess the search result; CoolFlow’s publication supplies the endorsement evidence.

### From a checked entry to a support connection

Once the entry matches CoolFlow’s publication and the application selects the service as suitable, the AI assistant reads the card’s connection details and connects through MCP in this example. The service’s native protocol carries the support interaction from there.

CoolFlow’s service enforces authentication and permissions. The AI assistant’s application obtains any required customer confirmation before changing the appointment.

CoolFlow shows how separate systems can share a discovery route while the business keeps control of its endorsement. You can now identify what your platform would publish and what an AI assistant would check before connecting — the pieces needed to plan a first integration with your own service.

## Making your services discoverable to AI assistants

If you build or operate a support platform, the simplest way to get started is with a service you already run and are authorized to represent. Express its metadata as an OSD entry, partner with the brand to publish the domain manifest, and submit the entry to a registry for indexing.

Consistently stick to a single contract release — such as OSD 0.3.0 in these examples — for all your entry and manifest schemas, as well as publication and matching rules. If you are an AI assistant developer, use that same release for search, compare your results against the brand publication, and pass the selected card to a compatible protocol client.

We welcome your perspective on how this fits your platform: whether the entry describes your services well, which examples would help, and what an independent implementation reveals. The intended benefit is a reusable discovery route between participating systems, with room for each platform’s services and choices.

In Part 2, we’ll build the registry side of this route, from reading a brand’s publication to returning the entry an AI assistant can use and check.
