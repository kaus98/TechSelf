---
title: "Using the Open Service Directory CLI to test a support connection"
source: "Zendesk Engineering"
source_id: "zendesk-engineering"
category: "company"
url: "https://zendesk.engineering/using-the-open-service-directory-cli-to-test-a-support-connection-aece74830a09?source=rss----a88376ea904a---4"
author: "Natasha Koh"
published: "2026-12-07"
fetched_at: "2026-12-15T06:05:08+00:00"
tags: []
---

# Using the Open Service Directory CLI to test a support connection

_Original: https://zendesk.engineering/using-the-open-service-directory-cli-to-test-a-support-connection-aece74830a09?source=rss----a88376ea904a---4_

[Agentic Ai](https://medium.com/tag/agentic-ai?source=post_page---header_tags--aece74830a09------------------------------------------)

[Software Engineering](https://medium.com/tag/software-engineering?source=post_page---header_tags--aece74830a09------------------------------------------)

[Api Design](https://medium.com/tag/api-design?source=post_page---header_tags--aece74830a09------------------------------------------)

[Customer Service](https://medium.com/tag/customer-service?source=post_page---header_tags--aece74830a09------------------------------------------)

[Ai Assistant](https://medium.com/tag/ai-assistant?source=post_page---header_tags--aece74830a09------------------------------------------)

[Natasha Koh](https://medium.com/@natasha.koh?source=post_page---byline--aece74830a09------------------------------------------)

6 min read

·

Dec 7, 2026

--

*Part 3 of 3: For platform engineers checking a support integration and developers adding OSD to an AI assistant.*

If you operate a registry or expose a brand’s support service, you need to see what an AI assistant receives: can it find the intended entry, check the brand’s endorsement, and reach the service? If you’re building the AI assistant, those are the steps your client code needs to handle.

The Open Service Directory (OSD) command-line interface, or CLI, lets you exercise that integration before writing a client around it. You can send the search request with curl, but checking the returned entry also involves fetching the brand’s manifest, comparing the entries, and following the service’s connection information. The CLI exposes those steps as commands you can inspect and repeat.

We’ll continue with CoolFlow, the fictional brand from Parts 1 and 2, and its customer’s request to move a repair appointment to Monday. Part 1 showed the AI assistant’s client searching, checking the brand’s publication, and connecting. Here, you’ll use the CLI to inspect those same steps from the terminal. The domains are illustrative, so use a registry and services you operate when trying the commands.

Press enter or click to view image in full size

The OSD CLI lets you inspect the client-side workflow: search for CoolFlow’s service, check its listing against the brand’s publication, and connect.

The grey components carry forward the registry, CoolFlow’s manifest, and its support service from Part 1. The highlighted CLI at the center shows the tool you’ll run to exercise the client’s side of that workflow: search + fetch handles search and the publication check (**steps 1–2**), while the MCP verify step checks the selected card’s listing again before connecting (**step 3**). Let’s start with the registry search.

## Search for CoolFlow from the terminal

Ask the registry for CoolFlow’s appointment support:

```
osd search "CoolFlow move air conditioner repair to Monday" \  --target https://registry.example/ \  --contract-version 0.3.0 \  --verify
```

This searches the selected registry’s own index by text. Part 2’s brand and card-type filters narrowed that example; the CLI does not add those filters or their namespace context automatically.

`-- target` selects the registry, and `--contract-version` identifies the response contract your client expects. `--verify` tells the CLI to fetch each candidate’s brand-domain manifest and compare the returned entry with the brand’s publication. Plain `osd search` checks the response format but does not perform that endorsement comparison.

An illustrative excerpt of the human-readable output looks like this. The score and successful verdict are synthetic:

```
1 result(s):  CoolFlow Support (urn:air:coolflow.example:support:assistant)    score:        96    source:       https://registry.example/search    url:          https://support.coolflow.example/server-card.json    verification: verified
```

- CoolFlow Support and its identifier name the service entry returned by the registry.
- **score** and **source** come from the registry. They report relevance and where the entry was indexed; they do not establish endorsement.
- **url** points to the service’s card, which we’ll use after checking the candidate.
- **verification: verified** is added by the CLI. In this example, the returned entry matched one in CoolFlow’s manifest. An outdated copy could produce a mismatch even if the registry ranked it highly.

The command still leaves the candidate choice with you. Check that the returned brand and service fit the intended business and request. If several candidates look plausible, a high score alone should not silently choose the connection.

## Check the candidate before choosing a connection

The reference for this check is CoolFlow’s publication at `https://coolflow.example/.well-known/ard.json`. CoolFlow authorizes the service; its website operator serves the manifest, potentially prepared and maintained by an authorized support platform. The registry holds another copy of the entry so it can make the service searchable.

The CLI checks that registry candidate against CoolFlow’s published copy. A registry may already have checked the entry when admitting it, but its stored copy can become stale. That is why the client-side comparison still matters.

Our first command already performed that comparison because it included `--verify`. To examine one candidate separately or recheck it after a publication update, repeat that search with `--json` added. Copy the complete chosen object from the JSON response’s `results` array into `candidate.json`, then run:

```
osd verify --candidate candidate.json \  --contract-version 0.3.0
```

## What each verdict tells you to investigate

The verdict names the problem, which keeps your next step specific:

- Verified. The returned entry matched an entry CoolFlow publishes.
- Mismatch. Both copies exist but differ, and the report names the differing fields. An outdated registry copy can produce this result.
- No match. The retrieved manifest held no entry with this identifier, so compare it with what the brand currently publishes.
- Unreachable. The publication could not be retrieved, leaving the check inconclusive rather than failed.

Once a suitable candidate verifies, the entry’s url tells you where to read its connection details.

## Follow the card to the service

### Read the card, then connect

CoolFlow’s example entry points to `https://support.coolflow.example/server-card.json`. That URL serves a document, not the connection itself. A relevant excerpt from the card might be:

```
{  "remotes": [    {      "type": "streamable-http",      "url": "https://support.coolflow.example/api/mcp"    }  ]}
```

The document says that the service accepts the Model Context Protocol (MCP) at `/api/mcp` using the listed transport. The team operating CoolFlow’s support service makes this card available and chooses its location. CoolFlow’s manifest endorses the entry that references it; OSD does not require the example’s `server-card.json` path.

Pass the selected card URL to the CLI:

```
osd mcp "https://support.coolflow.example/server-card.json" \  --target https://registry.example/ \  --verify
```

The command reads the card, resolves the endpoint, connects, and lists the server’s tools. If authorization is required, an interactive run can prompt for browser sign-in. The available tool names and argument schemas come from the MCP service, rather than from an assumed OSD appointment API.

## Who controls what happens next

A successful connection establishes one specific thing: the card describes a reachable service that speaks the protocol it advertised.

Because the example includes `--verify`, the CLI looks up the card’s exact URL in the selected registry and checks the returned entry against the brand’s publication before reading the card. This verification is opt-in: `osd mcp` without `--verify` skips the endorsement check.

CoolFlow’s service handles sign-in and controls which operations the customer may use. Changing the appointment is a separate support action, subject to those permissions and any required customer confirmation.

## A skill for AI assistants

If you’re integrating these commands into an AI assistant, it also needs instructions about when to run them and how to respond to uncertainty.

The CLI bundles a skill in the [Agent Skills format](https://agentskills.io/) for that purpose. It describes the search, verification, and handoff sequence, including clarifying ambiguous matches and obtaining the required human choice before connecting.

The skill tells the AI assistant when to use the commands and which options to enable, including verification before a connection. It supplies those instructions; the CLI and support service perform their respective checks.

## Testing your own integration

The CLI lets you check the registry result, the brand’s publication, and the service connection separately.

You’ve now followed a support entry from a registry search, through the brand check, to a service connection. You can repeat those checks separately when testing your own registry or service to find where a problem occurs. If you’re building an AI assistant, you can use the same workflow and skill in your client.

Try the checks against a registry or service you operate! We welcome questions and feedback in the responses to this article, particularly about the services you want to connect and what your integration needs from the CLI or its skill.
