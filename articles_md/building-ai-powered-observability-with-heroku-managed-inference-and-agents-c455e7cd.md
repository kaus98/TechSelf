---
title: "Building AI-Powered Observability with Heroku Managed Inference and Agents"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/building-ai-powered-observability-with-managed-inference-and-agents/"
author: "Karunasri (Karuna) Garigipati"
published: "2026-02-13"
fetched_at: "2026-12-16T10:33:11+00:00"
tags: []
---

# Building AI-Powered Observability with Heroku Managed Inference and Agents

_Original: https://www.heroku.com/blog/building-ai-powered-observability-with-managed-inference-and-agents/_

[![Karunasri (Karuna) Garigipati](https://secure.gravatar.com/avatar/f3f572e7bfc16da41ee23a0fc75a44d990abe42385e98a7ad06b026f460532c5?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/karunasri-garigipati/)

Posted By [Karunasri (Karuna) Garigipati](https://www.heroku.com/blog/author/karunasri-garigipati/)

- Last Updated: February 13, 2026

## Key takeaways

- This pattern connects your AI coding assistant to observability platforms (Splunk, Honeycomb, Sentry) using the Model Context Protocol (MCP) and Heroku Managed Inference and Agents.
- Each platform is exposed through MCP’s consistent tool interface. If you can call an API, you can expose it as an MCP tool using the same approach.
- Deployment is one heroku create, one heroku addons:create, credentials via config vars, and a git push heroku main. Team members configure their IDE with a single token.
- Engineers query production telemetry in plain English from their IDE. No SPL, no Honeycomb query syntax, no tab-switching mid-incident.
- The AI correlates across platforms, not just returns generic error counts. It can trace error spikes to geographic regions, subnets, or specific services automatically.

If you’ve ever debugged a production incident, you know the drill: IDE on one screen, Splunk on another, Sentry open in a third tab, frantically copying error messages between windows while your PagerDuty keeps buzzing.

You ask “What errors spiked in the last hour?” but instead of an answer, you have to context-switch, recall complex query syntax, and mentally correlate log timestamps with your code. By the time you find the relevant log, you’ve lost your flow. Meanwhile the incident clock keeps ticking away.

The workflow below fixes that broken loop. We’ll show you how to use the [Model Context Protocol (MCP)](https://www.heroku.com/ai/mcp-on-heroku/) and [Heroku Managed Inference and Agents](https://www.heroku.com/ai/managed-inference-and-agents/) to pipe those observability queries directly into your IDE, turning manual hunting into instant answers.

## Connecting telemetry to code for AI-powered observability

The system connects AI coding assistants to observability platforms through the Model Context Protocol (MCP), with Managed Inference and Agents handling the transport layer.

![A flowchart shows a developer using an AI assistant to call a Splunk tool, with requests and responses passing through Heroku Managed Inference, MCP servers, and resulting JSON output.](https://www.heroku.com/wp-content/uploads/2026/02/heroku-mcp-sequence-diagram.png)What we built for AI-powered observability with Heroku Managed Inference and Agents

### Building the MCP servers

#### Unified tool interface

We expose each observability platform through MCP’s consistent tool interface. Here’s how we define a Splunk search tool:

```go
searchTool := mcp.NewTool("search_splunk",
    mcp.WithDescription("Execute a Splunk search query and return the results."),
    mcp.WithString("search_query", mcp.Description("The search query to execute")),
    mcp.WithString("earliest_time", mcp.Description("Start time for the search")),
    mcp.WithString("latest_time", mcp.Description("End time for the search")),
    mcp.WithNumber("max_results", mcp.Description("Maximum number of results")),
)
```

The AI assistant sees this as a callable tool with typed parameters. When a user asks about errors, the assistant decides which tool to call and constructs the appropriate arguments.

#### Handling tool calls

Tool handlers translate MCP requests into platform-specific API calls:

```go
s.AddTool(searchTool, func(ctx context.Context, request mcp.CallToolRequest) (*mcp.CallToolResult, error) {
    searchQuery, _ := request.RequireString("search_query")
    earliestTime := request.GetString("earliest_time", "-24h")
    latestTime := request.GetString("latest_time", "now")
    maxResults := request.GetInt("max_results", 100)

    results, err := client.Search(ctx, searchQuery, earliestTime, latestTime, maxResults)
    if err != nil {
        return mcp.NewToolResultText(fmt.Sprintf("Error: %v", err)), nil
    }

    resultData, _ := json.Marshal(results)
    return mcp.NewToolResultText(string(resultData)), nil
})
```

## Multi-platform support

The same pattern works across observability platforms. For Honeycomb, we expose dataset queries with filters and breakdowns:

```go
queryTool := mcp.NewTool("query_honeycomb",
    mcp.WithDescription("Execute a Honeycomb query with filters and breakdowns"),
    mcp.WithString("dataset", mcp.Description("The dataset to query")),
    mcp.WithString("calculation", mcp.Description("COUNT, AVG, P99, etc.")),
    mcp.WithString("filter_column", mcp.Description("Column to filter on")),
    mcp.WithString("filter_value", mcp.Description("Value to filter for")),
)
```

For Sentry, in addition to Sentry tools, we enabled direct event lookup from URLs—paste a Sentry link and get the full JSON:

```go
eventTool := mcp.NewTool("get_sentry_event",
    mcp.WithDescription("Get event by URL or ID - paste Sentry event URL to fetch full JSON"),
    mcp.WithString("event_url_or_id", mcp.Description("Sentry event URL or event ID")),
)
```

## Deploying with Heroku Managed Inference and Agents

Heroku Managed Inference and Agents provides an MCP gateway that handles the SSE transport layer, letting you deploy MCP servers as simple STDIO processes.

Create app, attach Add-on, configure, and deploy:

```bash
heroku create your-observability-mcp
heroku addons:create heroku-inference:claude-4-5-haiku -a your-observability-mcp
# Set credentials for your observability platform
heroku config:set YOUR_PLATFORM_CREDENTIALS -a your-observability-mcp
# Deploy
git push heroku main
```

Get the inference token:

```bash
heroku config:get INFERENCE_KEY -a your-observability-mcp
```

Team members add this to their Cursor or Claude configuration:

```json
{
  "mcpServers": {
    "splunk": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://us.inference.heroku.com/mcp/sse",
               "--header", "Authorization:Bearer YOUR_INFERENCE_TOKEN"]
    }
  }
}
```

![A list of three installed MCP servers: heroku-honeycomb with 6 tools, heroku-sentry with 8 tools, and heroku-splunk with 5 tools, all toggled on.](https://www.heroku.com/wp-content/uploads/2026/02/mcp-servers.png)

### Contextualizing error spikes

In a traditional dashboard, you see a red bar. With MCP, you get an answer. We asked the agent, *“What error types are most common in production today?”* and it returned the ranked list below.

| Rank | Error Type | Count | Primary Source |
|---|---|---|---|
| 1 | TimeoutException | 847 | checkout-service, payment processing |
| 2 | ConnectionRefused | 312 | database pool exhaustion, redis |
| 3 | NullPointerException | 156 | user-profile-api, missing field handling |
| 4 | RateLimitExceeded | 98 | external-api-gateway, third-party calls |
| 5 | AuthenticationFailed | 67 | session-service, expired tokens |
| 6 | ResourceNotFound | 54 | inventory-api, stale cache references |
| 7 | CircuitBreakerOpen | 41 | payments-api, downstream failures |
| 8 | DeserializationError | 28 | webhook-processor, malformed payloads |

While the distribution might look standard, the AI can help you interpret the security implications. For example, the AI can correlate a rise in `AuthenticationFailed` errors with specific geographic regions to confirm a brute-force attempt or credential attack, or identify that `RateLimitExceeded` errors are coming from a single subnet. This context transforms a generic “error count” into actionable security intelligence.

## Why AI-native observability changes the game

Connecting your observability stack to your IDE via MCP does more than just save you a few clicks; it keeps you in the flow during an incident. By letting Heroku Managed Inference and Agents handle the proprietary query syntax, any engineer can interrogate production data as easily as a platform specialist. Why this works better:

- Automate complex security audits: We processed 175,000+ events in minutes to clear a suspicious account flag, turning hours of manual log analysis into a single natural language question.
- Bypass the syntax barrier: Engineers ask questions in natural language instead of wrestling with complex SPL or Honeycomb queries. No one needs to remember platform-specific syntax at 2 AM.
- Deploy “Day One” observability: New hires can query production state immediately without mastering your specific observability stack or acronyms. The AI translates intent into execution.
- Debug directly in context: Stop toggling between IDE and browser. By pulling telemetry into your local environment, you keep your mental model intact and fix issues where the code lives..
- Instant root cause analysis: Simply paste a URL to get an immediate root cause analysis with suggested fixes, skipping the manual correlation step entirely.

## Extend your AI assistant with any API

Moving from siloed observability tools to an AI-integrated debugging workflow requires bridging the gap between platforms and your IDE. We built this using Heroku Managed Inference and Agents and the Model Context Protocol, and the same pattern works for any API you want to bring into your AI assistant.

Whether it’s observability, internal tools, or customer data — if you can call an API, you can expose it as an MCP tool. Heroku Managed Inference and Agents handles the transport, authentication, and hosting. You focus on the integration.

What will you build? [Get started with Heroku Managed Inference and Agents](https://elements.heroku.com/addons/heroku-inference)

- Originally Published:  February 13, 2026
- [Developer Tools](https://www.heroku.com/blog/tag/developer-tools/)[Managed Inference and Agents](https://www.heroku.com/blog/tag/managed-inference-and-agents/)[MCP On Heroku](https://www.heroku.com/blog/tag/mcp-on-heroku/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/f3f572e7bfc16da41ee23a0fc75a44d990abe42385e98a7ad06b026f460532c5?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/karunasri-garigipati/)

[Karunasri (Karuna) Garigipati](https://www.heroku.com/blog/author/karunasri-garigipati/)

Software Engineering LMTS at Heroku

Heroku Staff

Browse the archives for [Engineering](https://www.heroku.com/blog/category/engineering/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [Engineering](https://www.heroku.com/blog/category/engineering/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
