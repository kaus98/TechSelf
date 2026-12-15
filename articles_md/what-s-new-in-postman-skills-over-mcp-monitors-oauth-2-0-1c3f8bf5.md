---
title: "What's new in Postman: Skills over MCP, monitors, OAuth 2.0"
source: "Postman Blog"
source_id: "postman-blog"
category: "company"
url: "https://blog.postman.com/whats-new-in-postman-skills-over-mcp-monitors-oauth-2-0/"
author: "Quinton Wall"
published: "2026-12-11"
fetched_at: "2026-12-15T06:05:45+00:00"
tags: []
---

# What's new in Postman: Skills over MCP, monitors, OAuth 2.0

_Original: https://blog.postman.com/whats-new-in-postman-skills-over-mcp-monitors-oauth-2-0/_

![Quinton Wall](https://blog.postman.com/wp-content/uploads/2026/03/1707347464703-150x150.jpeg)

[Quinton Wall](https://blog.postman.com/author/quinton-wall/)

December 11, 2026

We’ve shipped three updates for developers who build against MCP servers and keep APIs under watch. Postman now supports Skills over MCP across MCP requests, Agent Mode, and the Postman CLI. You can set up a monitor on a single request straight from History. And monitors, scheduled runs, and the Postman CLI now fetch OAuth 2.0 access tokens on their own.

## Skills over MCP in Postman

The [Model Context Protocol](https://modelcontextprotocol.io/) lets a server expose tools, prompts, and resources to a client. With Skills over MCP (SEP-2640), a server can also publish skills, and Postman can browse, fetch, and verify them. We’ve built this into the Postman app, Agent Mode, and the Postman CLI, so the same skill workflow works wherever you’re connected to a server.

Skills over MCP is available in Postman 12.40.3 and the Postman CLI v1.98.0, on the Free, Solo, Team, and Enterprise plans. It works with any MCP server that exposes skills, including servers from Hugging Face and GitHub.

### Browse and fetch skills in MCP requests

When a connected server offers skills, a **Skills** tab appears next to **Tools**, **Prompts**, and **Resources** in your MCP request. Open it to see each skill’s description and when to use it, then fetch the one you need.

You can also send the underlying `skills/list` and `skills/get` requests yourself, from the card UI or the message editor. Each fetched skill opens with a preview of its `SKILL.md` file and its `skill://` URI. Skills that ship extra files alongside `SKILL.md` come back as a full set, and you can inspect any individual file in the response.

### Check every file against the manifest

Every fetched skill is checked against the server’s manifest, which lists each file’s size and SHA-256 hash. Postman shows a **Matches manifest** result when the files line up, so you know the skill you loaded is the one the server published. For a multi-file skill, each file is verified on its own, and the result reads like “2 of 2 files match the manifest.”

### Load a skill from Agent Mode

Ask Agent Mode in plain language to load a skill from a connected MCP server. Agent Mode fetches the skill, verifies it against the manifest, and follows its instructions to complete your task. A prompt like this is enough:

```
Load the code review skill from the connected MCP server and use it on my open pull request.
```

### List, read, and verify with the Postman CLI

The Postman CLI gives you the same skill workflow in the terminal. Use `postman mcp skills list` and `postman mcp skills get` to see a server’s skills and their manifests. Skills also show up in the count from `postman mcp inspect`.

```bash
# See which skills a server publishes, along with their manifests
postman mcp skills list

# Print a file only after it passes verification
postman mcp skills read <skill> [file]

# Check every file in a skill and print a pass/fail report
postman mcp skills verify <skill>
```

The `read` command prints a file only after it passes verification, so what lands in your terminal has already been checked. For scripts and CI, add `--json` for structured output. Exit codes cover three cases: a failed check, a skill name that matches more than one skill, and a server that doesn’t support skills. Saved MCP requests run their `pm.test` scripts on every skill fetch and file read,, so you can write assertions against the skills a server returns.

Read more about [MCP requests](https://learning.postman.com/docs/) and the [Postman CLI](https://learning.postman.com/docs/postman-cli/postman-cli-overview/) in Postman Docs.

## Single Request Monitors

Any request in Postman can now be monitored in a few clicks. Pick a schedule, and Postman creates a monitor on that request, runs it on schedule, and sends the results to your notification channels. Single Request Monitors are available on the Free, Solo, Team, and Enterprise plans.

### Start from History

Select **Monitor Request** on a request in the **History** sidebar to open the Single Request Monitor modal. Postman creates a collection from the request and builds a monitor on top of it. From there:

1. Set how often the monitor runs. Run now is on by default, so the monitor also runs as soon as you create it.
2. Leave everything else on the default monitor values. You can change them later in the monitor’s settings.

### Add checks for status and response time

Each Single Request Monitor can carry checks for the status code and the response time. The status code check defaults to 200, and the response time check defaults to below 400 ms. Turn either one off if you don’t need it.

Each check becomes a test, and the run fails when a check fails. A check on the defaults is equivalent to a test script like this:

```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response time is below 400 ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(400);
});
```

### Get notified where your team works

By default, Postman emails you when a run fails. You can also send run results to Slack, Microsoft Teams, PagerDuty, Splunk, Datadog, and more. See [Postman Monitors](https://learning.postman.com/docs/monitoring-your-api/intro-monitors/) for the full list of notification options.

## OAuth 2.0 token fetching for monitors, scheduled runs, and the Postman CLI

Monitors, scheduled collection runs, private runners, and the collection runner in the Postman CLI now fetch [OAuth 2.0](https://datatracker.ietf.org/doc/html/rfc6749) access tokens for the client credentials and password grants. Tokens come from the **Authorization** tab, the same way the Postman app gets them. A run no longer depends on a token someone saved in the collection, so each run gets a fresh token.

### What changes in your collection

Set up an OAuth 2.0 block with the client credentials or password grant and leave the **Access Token** field empty. At the first request that needs a token, the run fetches one. The pre-request script that used `pm.sendRequest()` to get a token is no longer needed:

```javascript
// Before: a pre-request script fetched the token
pm.sendRequest({
    url: pm.environment.get("token_url"),
    method: "POST",
    header: { "Content-Type": "application/x-www-form-urlencoded" },
    body: {
        mode: "urlencoded",
        urlencoded: [
            { key: "grant_type", value: "client_credentials" },
            { key: "client_id", value: pm.environment.get("client_id") },
            { key: "client_secret", value: pm.environment.get("client_secret") }
        ]
    }
}, function (err, res) {
    pm.environment.set("access_token", res.json().access_token);
});

// After: delete the script and configure OAuth 2.0 on the Authorization tab
```

### Tokens that stay valid through long runs

A run reuses the token and fetches a new one 60 seconds before it expires. When the identity provider returned a refresh token, the run uses it. Long-running collections keep working without a token expiring partway through.

If a token is already saved in the collection, the run uses it as is, except for a JWT within 60 seconds of expiry, which gets replaced. To have each run fetch its own token, clear the **Access Token** field.

### Clear errors from the identity provider

When the identity provider rejects a token request, the run log shows one line with the reason:

```
OAuth 2.0 token request to <host> failed: <status> <error>: <error_description>
```

The collection runner in the Postman CLI prints the same line in the terminal. Secrets and fetched tokens are masked in monitor run logs and CLI output.

### Where it works

OAuth 2.0 token fetching works wherever you set auth today: at the request, folder, or collection level, in classic and v3 collections.

| Where it runs | Request types | Credentials come from |
|---|---|---|
| Monitors and scheduled runs | HTTP, WebSocket, gRPC, MCP over SSE | Environment, collection variables, iteration data, or vault |
| The Postman CLI | HTTP | Environment or vault |

Private runners and the collection runner in the Postman CLI need Postman CLI 1.96.0 or later. A client credentials or password block with an empty **Access Token** field works without any other change. It’s available on the Free, Solo, Team, Consumption Pricing, and Enterprise plans.

## Try it

Here are three quick ways to see these updates in action:

1. Connect an MCP request to a server that publishes skills, open the Skills tab, and look for the Matches manifest result after you fetch one. Then run postman mcp skills verify <skill> against the same server.
2. Open History, select Monitor Request on an endpoint you care about, and keep the default 200 and 400 ms checks for a first run.
3. Take a collection that uses a token script, delete the script, set the OAuth 2.0 client credentials grant on the Authorization tab, and run it from a monitor or the Postman CLI.

## Resources

- Model Context Protocol for the protocol that Skills over MCP extends
- The Postman CLI overview in Postman Docs
- Postman Monitors in Postman Docs
- Authorization in Postman in Postman Docs
- Writing test scripts in Postman Docs
- RFC 6749: The OAuth 2.0 Authorization Framework for the client credentials and password grants
