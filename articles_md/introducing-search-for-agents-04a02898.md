---
title: "Introducing Search for Agents"
source: "Cloudflare Blog"
source_id: "cloudflare-blog"
category: "company"
url: "https://blog.cloudflare.com/search-for-agents/"
author: ""
published: "2026-11-25"
fetched_at: "2026-12-14T14:33:36+00:00"
tags: []
---

# Introducing Search for Agents

_Original: https://blog.cloudflare.com/search-for-agents/_

![](https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M87EH6J3AHBJGMX9NR8JGR2V.png&w=1999&h=1125&f=webp&fit=cover&position=center)![](data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201%201%22%3E%3Crect%20width%3D%221%22%20height%3D%221%22%20fill%3D%22rgb(243%2C243%2C243)%22%2F%3E%3C%2Fsvg%3E)

[AI Search](https://developers.cloudflare.com/ai-search/), our service that indexes your content and lets you add search to any application or agent without having to build an entire retrieval infrastructure, has supported adding your [website](https://developers.cloudflare.com/ai-search/configuration/data-source/website/) as a data source for a while now, automatically crawling, converting and indexing its pages.

Still, setting up an AI Search instance for your website requires manually creating and configuring it initially, and then doing all the integration work to get the search endpoints available from your domain and to make sure that agents know where to find the index and know how to use it.

Today we're introducing **Search for Agents**, which puts that setup behind a toggle in your Cloudflare dashboard. Turn it on for your zone, and our service will create your AI Search instance, start indexing your content, and make search discoverable and available from your own domain.

## How it works

The idea follows naturally from [Markdown for Agents](https://blog.cloudflare.com/markdown-for-agents/), where Cloudflare's network converts any HTML page to Markdown in real time for enabled zones using content negotiation headers. Similarly, Search for Agents leverages the power of AI Search by automatically creating an index for your zone and exposing APIs that any AI agent can discover and use to search your website, under your domain, all done at the network level.

You can enable Search for Agents using the API, or by going to the dashboard in your zone page, under **Quick Actions**:

![](data:image/bmp;base64,Qk32BAAAAAAAADYAAAAoAAAACAAAAAgAAAABABgAAAAAAMAAAAATCwAAEwsAAAAAAAAAAAAA8u7u7ejn4tvZ3NTR3trW4uLf4OHg2trZ9/X18u7u5uDf39nX4d7c5ubk5efm4ODg////+fj47ejo5eDf5+Xj7e3t7e/u5+np////////9fLx7ejo7+3t9fb29ff38PDw/////////fv69vLy+Pf3/v///v7++PX1/////////////vr6//////////////n3//////////////////////////////r3//////////////////////////////r3)![](https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M87EH2EVV8N78SFFR6HF1RVD.png&w=715&h=238&f=webp&fit=cover&position=center)

Enabling Search for Agents in the dashboard

Search for Agents is available to all customers, including Free (with [limits](https://developers.cloudflare.com/ai-search/platform/limits-pricing/)). Once it’s enabled, Cloudflare will automatically create an AI Search instance, start crawling and indexing the content in your zone. Refer to our [developer documentation](https://developers.cloudflare.com/ai-search/configuration/data-source/website/) to understand how the crawling process works.

You can access your instance directly from this page, or by going to directly to your account’s **AI** > **AI Search** instances view:

![](data:image/bmp;base64,Qk32BAAAAAAAADYAAAAoAAAACAAAAAgAAAABABgAAAAAAMAAAAATCwAAEwsAAAAAAAAAAAAA+vv69vf37+/v7e3t8vHy9fX18vLx6Ono/P38+Pn48PDw7u7u8/Pz9/f39PT06urq////+/z78/Pz8PDw9fX1+vr69/f37e3t////////9/f39PT0+fn5/v7++/v78fHx/////////Pz8+fn5/v3+////////9vb2/////////////v3+////////////+vv6/////////////////////////////f79///////////////////////////////+)![](https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M87EGZWE9TY4SFF7MJJXYC3M.png&w=715&h=426&f=webp&fit=cover&position=center)

Search for Agents AI Search instance

The AI Search instance for your zone is created with default settings, but you can enable reranking or change configuration options like cache settings at any time. Refer to our [documentation](https://developers.cloudflare.com/ai-search/configuration/) for the full list of options.

Once AI Search indexes your content, you or any agent on the Internet can start using Search for Agents, subject to your domain settings (e.g. your bot management settings, [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/) and web application firewall ([WAF](https://developers.cloudflare.com/ai-crawl-control/configuration/ai-crawl-control-with-waf/)) configurations).

### Discoverability

Search isn't much use if the agents don’t know it's there. To facilitate discoverability, Search for Agents automatically advertises the search endpoint on every page of your site.

For example, for HTML responses, we add metadata to the page's <head>:

```
<meta name="agent:instructions" content="Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.">
<meta name="agent:endpoint" content="https://developers.cloudflare.com/.well-known/search?q={query}">
<meta name="agent:method" content="GET">
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/">
```

If you also have [Markdown for Agents](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/) enabled, an agent requesting a page with **Accept: text/markdown** receives the same information in YAML front matter:

```
---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
---
```

The agent will easily pick up these instructions and know what to do next to search your site.

### Searching content

Once the agent knows that your site has a search endpoint, it can start using it:

```
$ curl "https://developers.cloudflare.com/.well-known/search?q=cloudflare+artifacts"
# Search results for: "cloudflare artifacts"

## docs/artifacts/api/workers-binding/index.md (score: 1.000)

# Workers binding · Artifacts · Cloudflare Artifacts docs

Call Artifacts from a Worker binding.

---

## docs/artifacts/index.md (score: 0.951)

# Artifacts · Cloudflare Artifacts docs

Store, version, and share filesystem artifacts across Workers, APIs, and Git-compatible tools.
...
```

Depending on your AI Search configuration, the agent can also use natural language and ask questions to the search endpoint:

```
$ curl --get "https://developers.cloudflare.com/.well-known/search" --data-urlencode "q=What is the maximum push size for Cloudflare Artifacts?"
# Search results for: "What is the maximum push size for Cloudflare Artifacts?"

## docs/artifacts/platform/limits/index.limits-cloudflare-artifacts-docs.md (score: 1.000)

# Limits · Cloudflare Artifacts docs
Section: Limits · Cloudflare Artifacts docs

title: Limits
description: Review Artifacts platform limits.
pcx_content_type: reference
products:
  - artifacts

Limits that apply to creating, importing, cloning, and pushing Artifacts are detailed below.

These limits cover naming rules, storage, request rates for control-plane and Git operations, and the size of each push.

FeatureLimitControl-plane request rate2,000 requests per 10 seconds per Artifacts namespaceGit request rate, per artifact2,000 requests per 10 seconds per artifactMaximum storage per repository1 GB for repos created on or after 2026-09-29. Repos created earlier have a 10 GB limit. See size limit change.Maximum storage per account1 TB (can be raised on request)Maximum number of repositoriesUnlimitedMaximum number of namespacesUnlimitedNamespace name length2–63 charactersNamespace and repo namesStart with a letter or digit. Remaining characters may include letters, digits, ., _, and -.Maximum push size64 MiB per push. Includes all data sent in the push. Split larger work into several smaller pushes.Maximum objects per push50,000 objects, such as file versions, folders, and commits.Maximum file size32 MiB per file. Already-compressed files, like images, video, or zip archives, may be rejected slightly below 32 MiB.Maximum ref updates per push1 MiB of branch and tag updates per push.Maximum entries per folder100,000 files and subfolders in a single folder.
...
```

Note that this search endpoint returns retrieved content, in Markdown, not a generated answer. The agent already has an AI model and a conversation with the user; all it needs is the relevant information from your site, not another AI model's attempt to answer on its behalf.

### Supporting a new HTTP method: QUERY

The new HTTP QUERY method is an IETF Proposed Standard, incidentally coauthored by our own [James Snell](https://blog.cloudflare.com/author/jasnell/), published in June 2026 as [RFC 10008](https://www.rfc-editor.org/rfc/rfc10008.html). A QUERY allows a client to send search criteria in a request body safely and idempotently without modifying server state. This makes it a good fit for AI search.

The adoption of QUERY is underway with major browser vendors [discussing](https://github.com/whatwg/fetch/issues/1938) the RFC and multiple frameworks and clients either adopting ([curl](https://daniel.haxx.se/blog/2026/06/21/query-with-curl/) and [undici](https://github.com/nodejs/undici/releases/tag/v8.6.0), for example), or [discussing](https://github.com/zalando/skipper/issues/4113) adoption.

Search for Agents supports QUERY natively either using a plain text or JSON request body:

```
# Plain text
curl -X QUERY 'https://developers.cloudflare.com/.well-known/search' \
  --data 'What is the maximum payload size per ingestion request in Basin Pipelines?'

# JSON
curl -X QUERY 'https://developers.cloudflare.com/.well-known/search' \
  --header 'Content-Type: application/json' \
  --data '{"q":"How many bulk import requests per minute does Email Service allow?"}'
```

### See it in action

Let’s see it in action during an agentic session. Search for Agents is enabled for our [Developer Documentation](https://developers.cloudflare.com/). When we open an OpenCode session and ask “What is the maximum push size for Cloudflare Artifacts?”, in the logs we can see the agent discovering the search endpoint on the homepage and then fetching **/.well-known/search** with the question for the search results.

![](data:image/bmp;base64,Qk32BAAAAAAAADYAAAAoAAAACAAAAAgAAAABABgAAAAAAMAAAAATCwAAEwsAAAAAAAAAAAAA6+zr5ujn3+Dg4ODh6Ofo7+3u7Ovr4uLh9PX07/Hw6Ojo5ubn7ezt8/Ly8O/v5ubl/v/++vv68vLy7+7v9PP0+Pf49fT07Ozs////////+vr69vX2+vn5/v39+vr68vPy/////////v7++/n6//3+////////9/n4/////////////fv8////////////+/39/////////////vz8/////////////v///////////////vz8////////////////)![](https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M87EH5722B8WRBD1AJQK20Z6.png&w=715&h=344&f=webp&fit=cover&position=center)

A Search for Agents request

The answer comes back a few seconds later and it’s correct.

![](data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201%201%22%3E%3Crect%20width%3D%221%22%20height%3D%221%22%20fill%3D%22rgb(243%2C243%2C243)%22%2F%3E%3C%2Fsvg%3E)![](https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M87EH14N63HTQ6BP0TCW5MSP.png&w=715&h=659&f=webp&fit=cover&position=center)

OpenCode getting its answer while using Search for Agents

Once the agent discovers the search API, it will likely reuse it multiple times within the same session whenever it needs to search for content in the same site.

We enabled Search for Agents for our developer documentation ahead of this announcement and we’ve found that agents do a good job of discovering the search API and using it during their tasks.

![](data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201%201%22%3E%3Crect%20width%3D%221%22%20height%3D%221%22%20fill%3D%22rgb(243%2C243%2C243)%22%2F%3E%3C%2Fsvg%3E)![](https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M87EHA9V98D66CW54Q65Y6AG.png&w=715&h=525&f=webp&fit=cover&position=center)

Sample of Search for Agents requests in our developer documentation

### It’s still an AI Search instance

Because Search for Agents is powered by an AI Search instance in your account, you get all the standard configuration options and features as well. For example, you can enable public [REST API](https://developers.cloudflare.com/ai-search/api/search/public-endpoint/) or [MCP](https://developers.cloudflare.com/ai-search/api/search/mcp/) endpoints, or use it from [Workers](https://developers.cloudflare.com/ai-search/api/search/workers-binding/), or even [embed](https://search.ai.cloudflare.com/) AI Search on your website for human visitors.

![](data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201%201%22%3E%3Crect%20width%3D%221%22%20height%3D%221%22%20fill%3D%22rgb(243%2C243%2C243)%22%2F%3E%3C%2Fsvg%3E)![](https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M87EH3MSXGFPNTMMSW0C35AB.png&w=715&h=581&f=webp&fit=cover&position=center)

AI Search Snippet embedded in the Cloudflare Blog

### Start using Search for Agents

Starting today, Search for Agents is available to all customers. The usage follows the [AI Search pricing](https://developers.cloudflare.com/ai-search/platform/limits-pricing/); that includes ingesting content, storing the index's content, and serving queries, subject to the account's included usage and limits for both the Workers Free and Paid plans.

We also recommend you check our [Agent Readiness](https://isitagentready.com/) page (see [announcement](https://blog.cloudflare.com/agent-readiness/)) and understand how you can make your sites optimized for agents, from guiding agents on how to authenticate, to controlling what content agents can see, the format they receive it in, and how they pay for it.

![](data:image/bmp;base64,Qk32BAAAAAAAADYAAAAoAAAACAAAAAgAAAABABgAAAAAAMAAAAATCwAAEwsAAAAAAAAAAAAA9vf68vP26+zv6Ovt7e/x8PP07O/x4+bo9ff58vP26+3v6evu7vHz8/X37/Hz5ejq9/j78/X37O7x7O7w8vT29/n78/X36ezu+/3/9/n78fP18fP19/n7/f//+fv97/Hz/////v//+Pr89/n7/v//////////9vj6/////////////v///////////////P7/////////////////////////////////////////////////////////////////)![](https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M87EH8SSKQB6B0SJHPQMKGBF.png&w=715&h=302&f=webp&fit=cover&position=center)

Agent Readiness check for Search for Agents

Check out the Search for Agents [developer docs](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/) for more information. [Follow us on X](https://x.com/CloudflareDev) or come and talk to us in the [Cloudflare Developer Discord](https://discord.cloudflare.com). We'd like to hear from site owners making their content searchable to agents.
