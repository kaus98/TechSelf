---
title: "Building an Open Service Directory registry for your platform’s support services"
source: "Zendesk Engineering"
source_id: "zendesk-engineering"
category: "company"
url: "https://zendesk.engineering/building-an-open-service-directory-registry-for-your-platforms-support-services-4074b0cffc3c?source=rss----a88376ea904a---4"
author: "Natasha Koh"
published: "2026-11-12"
fetched_at: "2026-12-15T06:05:52+00:00"
tags: []
---

# Building an Open Service Directory registry for your platform’s support services

_Original: https://zendesk.engineering/building-an-open-service-directory-registry-for-your-platforms-support-services-4074b0cffc3c?source=rss----a88376ea904a---4_

[Agentic Ai](https://medium.com/tag/agentic-ai?source=post_page---header_tags--4074b0cffc3c------------------------------------------)

[Software Engineering](https://medium.com/tag/software-engineering?source=post_page---header_tags--4074b0cffc3c------------------------------------------)

[Api Design](https://medium.com/tag/api-design?source=post_page---header_tags--4074b0cffc3c------------------------------------------)

[Customer Service](https://medium.com/tag/customer-service?source=post_page---header_tags--4074b0cffc3c------------------------------------------)

[Ai Assistant](https://medium.com/tag/ai-assistant?source=post_page---header_tags--4074b0cffc3c------------------------------------------)

[Natasha Koh](https://medium.com/@natasha.koh?source=post_page---byline--4074b0cffc3c------------------------------------------)

6 min read

·

Nov 12, 2026

--

*Part 2 of 3: For engineers building or operating a registry for their platform’s support services.*

[In Part 1](https://medium.com/zendesk-engineering/inside-the-open-service-directory-specification-the-agreement-behind-a-support-listing-f86144253242), we described CoolFlow’s appointment support as an entry and showed how clients can check its endorsement. We’ll keep that same entry and the customer’s request to move a repair to Monday. In this article, let’s take the **registry operator’s**view: making that service searchable alongside support for other businesses on your platform.

An [Open Service Directory (OSD) registry](https://docs.openservicedirectory.org/0.3.0/docs/reference/registry/) makes those entries searchable. Its interface lets the AI assistant describe the task and constrain the results to the intended business. Your implementation decides which entries to admit and how to rank them, then returns complete entries the AI assistant can check against the brands’ publications.

Building that route involves four connected decisions:

1. Bring published services into the registry. Choose how brands and their support platforms enter your ingestion process.
2. Decide which entries remain searchable. Set admission and maintenance policies while retaining the complete published entry.
3. Match requests to suitable services. Filter by the requested brand domain and card type, then rank entries for the appointment task.
4. Return entries other clients can use. Preserve the brand’s description in a response the client can interpret and check.

We’ll follow CoolFlow’s entry through those stages in a fictional registry at `registry.example`, from its publication to the result an AI assistant receives.

## 1. Bring published services into the registry

Before the customer asks for an appointment change, CoolFlow’s website operator publishes its support entry at `https://coolflow.example/.well-known/ard.json`. An authorized support platform can prepare and maintain that manifest. Your registry ingests the published description so the service can be found through search.

[Agentic Resource Discovery (ARD)](https://agenticresourcediscovery.org/spec/) supplies the entry format and requires web ingestion of published entries. You decide how your pipeline discovers sources, whether brands or their platforms can submit sources for indexing, and whose submissions you accept. The onboarding workflow can fit your platform while the publication format stays shared.

Your registry now has CoolFlow’s published entry. Before making it searchable, you need to check its format and decide what other checks an entry must pass before you include it.

## 2. Decide which entries remain searchable

## Before an entry appears in search

Check CoolFlow’s entry against the OSD 0.3.0 entry schema. Your registry may also require evidence that the person submitting it is authorized to represent CoolFlow, or compare the submitted entry with CoolFlow’s brand-domain manifest. Decide which checks your registry performs and explain what they establish.

Choose storage that fits your platform, keeping the complete published entry available for responses. A search index might use only the description and `representativeQueries`; the client will still need the original identifier, card reference, brand fields, and any other published values to check a result. Keep those values unchanged in the entry you return.

## Updates and removals

CoolFlow may update or withdraw an entry after you index it. Decide how changes reach the index, when publication checks repeat, and how quickly a withdrawn service stops appearing in search. Treat a temporary retrieval failure differently from a confirmed withdrawal, and make those operating expectations clear to the people publishing services through your registry.

The timing of publication checks affects both freshness and search availability. Checking during a query adds a dependency on the brand’s website; maintaining a local copy puts more responsibility on refresh policies. Either approach, however, still leaves the AI assistant responsible for checking its candidate against the brand’s publication.

The registry can now search the stored CoolFlow entry alongside the other entries it has accepted.

## 3. Match requests to suitable services

For this request, assume the application already knows CoolFlow’s brand domain, `coolflow.example`. It asks the registry to find a service for that brand that can handle the appointment change. The AI assistant describes the task through ARD’s common search interface:

```
POST /search HTTP/1.1Host: registry.exampleContent-Type: application/jsonOSD-Accept-Contract-Version: 0.3.0
```

```
{  "query": {    "@context": {      "osd": "https://openservicedirectory.org/ns#"    },    "filter": {      "osd:brandDomain": "coolflow.example",      "type": "application/mcp-server-card+json"    },    "text": "move air conditioner repair to Monday"  },  "federation": "none"}
```

The text describes the appointment task. The `osd:brandDomain` filter keeps the search within entries that name `coolflow.example`. The `type` filter asks for a Model Context Protocol (MCP) Server Card, the connection document this client can use. An entry must satisfy both filters before the registry considers how well it matches the task.

**If the application does not yet know the domain**, it can search for text such as “CoolFlow appointment support” without the `osd:brandDomain` filter. The returned entries provide candidate brand domains. The application still needs to establish which domain belongs to the intended business before using that domain’s publication as endorsement evidence.

The query’s `@context` lets the registry interpret the `osd:` filter, and the version header selects the contract discussed in [Part 1](https://medium.com/zendesk-engineering/inside-the-open-service-directory-specification-the-agreement-behind-a-support-listing-f86144253242). Validate the request before searching and report an unsupported filter explicitly so the client can distinguish a rejected query from one that found no candidates.

Under [ARD’s federation rules](https://github.com/ards-project/ard-spec/blob/aa3e598bb7752a9175897823234311216acfa864/spec/ard.md#54-federation), `federation: “none”` keeps this search in your index. The default `auto` also searches upstream registries; `referrals` returns your results plus other registries the client may query. Honor the requested mode rather than silently treating every request as `none`.

For the request above, keep entries whose `osd:brandDomain` is `coolflow.example` and whose type is `application/mcp-server-card+json`. Rank those entries by how well their descriptions and representative queries fit “move air conditioner repair to Monday.” An appointment-management entry is a better fit for that request than a product-sales entry with the same brand and card type. You can choose how to calculate relevance. The next step returns the selected entries in the shared response format.

## 4. Return entries other clients can use

For each result, return a complete, unchanged copy of the published entry, along with a relevance score and the registry’s source URL. Here is an illustrative response:

```
{  "results": [    {      "@context": {        "osd": "https://openservicedirectory.org/ns#"      },      "description": "Support for air conditioner repairs and appointment changes.",      "displayName": "CoolFlow Support",      "identifier": "urn:air:coolflow.example:support:assistant",      "osd:brandDomain": "coolflow.example",      "osd:brandName": "CoolFlow",      "representativeQueries": [        "Move my repair to Monday",        "Change my appointment"      ],      "score": 96,      "source": "https://registry.example/search",      "type": "application/mcp-server-card+json",      "url": "https://support.coolflow.example/server-card.json"    }  ]}
```

`score` and `source` sit alongside the entry’s fields in each `results[]` object. **The registry supplies them**; they are not additions to CoolFlow’s manifest. The score is an integer from 0 to 100 expressing query relevance, and the `source` identifies the registry endpoint where the entry was indexed. The value 96 here is illustrative, not a measure of endorsement or safety.

Press enter or click to view image in full size

Comparing a registry entry with a brand’s own manifest

Because the registry preserved the entry, the AI assistant can now perform the comparison explained in [Part 1](https://medium.com/zendesk-engineering/inside-the-open-service-directory-specification-the-agreement-behind-a-support-listing-f86144253242). Altering CoolFlow’s URL or dropping essential fields prevents the client from completing this verification, making it essential to present a clear search outcome.

## Make the search outcome clear

Follow the selected release’s response rules so the client can distinguish three situations:

- No candidates: the query succeeded, but nothing matched. Return a successful empty result.
- A request that cannot be processed: return an explicit error for an invalid request or unsupported contract version.
- More candidates are available: return a continuation token that the client passes back unchanged to request the next page.

Successful responses also declare the selected contract version, so the client knows which structures and meanings to use.

## Check what another client receives

Run the selected release’s schema and fixture checks for the request and response structure. Then check these outcomes with a separate client:

- The CoolFlow query returns only entries with the requested brand domain and card type.
- The returned entry retains every published field unchanged and matches an entry in https://coolflow.example/.well-known/ard.json.
- A valid query with no matching services returns a successful empty result; invalid requests or unsupported contract versions return errors.

A match shows that the intended domain published that entry. The application still identifies the intended business and selects a suitable service. The service controls permission to change the appointment.

## A discovery route your platform can build on

Your registry can fit the way your platform already manages services.

You choose how entries are accepted, ranked, and kept up to date, while clients built by other teams use the same search contract. Those clients can work with your registry without knowing its storage or indexing design, and they still check endorsement against the brand’s own publication. For CoolFlow’s customer, this gives a compatible AI assistant a route from the appointment request to support: it finds the relevant entry, checks it against what CoolFlow publishes, and follows the card to the service that can handle the repair.

Once your registry is running, you can point the OSD CLI at its URL to check the integration from a client’s side. In Part 3, we’ll walk through that setup and use `search --verify` to compare the returned entries with the brands’ publications.
