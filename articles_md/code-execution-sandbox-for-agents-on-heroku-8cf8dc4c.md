---
title: "Code Execution Sandbox for Agents on Heroku"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/code-execution-sandbox-for-agents-on-heroku/"
author: "Anush DSouza"
published: "2026-02-17"
fetched_at: "2026-12-16T10:33:05+00:00"
tags: []
---

# Code Execution Sandbox for Agents on Heroku

_Original: https://www.heroku.com/blog/code-execution-sandbox-for-agents-on-heroku/_

[![Anush DSouza](https://secure.gravatar.com/avatar/2e629b2dfd0cbed697d68919b7b44042c6bdf9539fdc9cc318dfcf7218fe3b3f?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/anush-dsouza/)

Posted By [Anush DSouza](https://www.heroku.com/blog/author/anush-dsouza/)

- Last Updated: February 17, 2026

Large language models are good at writing code. Data from Anthropic shows that allowing Claude to execute scripts, rather than relying on sequential tool calls, reduces token consumption by an average of 37%, with some use cases seeing reductions as high as 98%.

Untrusted code needs a secure and isolated place to execute. We solved this with [code execution sandboxes](https://github.com/heroku/mcp-code-exec-python) (powered by [one-off dynos](https://devcenter.heroku.com/articles/one-off-dynos)), launched alongside [Heroku Managed Inference and Agents](https://elements.heroku.com/addons/heroku-inference) in May 2025.

You can leverage these sandboxes in two ways:

- Built-in tools, within our Managed Inference and Agents API
- MCP tool, by deploying our open-source Model Context Protocol (MCP) servers to connect the sandbox to any client, including Agentforce, Claude Desktop, or Cursor

## How agents improve with code execution tools

Every tool definition and intermediate output is forced through the model’s context window. This is highly inefficient. For example, if you analyze a 10MB log file, the entire file consumes your context even if you only need a brief summary of the errors.

The better pattern, which Anthropic calls [programmatic tool calling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling), lets the model write code that orchestrates everything.

If you’re using Salesforce and want to ask Agentforce to find at-risk deals in your Q1 pipeline, the agent writes a script that queries thousands of opportunities, cross-references activity history, filters for deals with no recent engagement, and returns just the 12 that need attention. The tool execution and reasoning and analysis can happen in the Heroku sandbox and only the summary hits the model’s context.

## Isolation via one-off dynos

To execute untrusted code safely, we use [one-off dynos](https://devcenter.heroku.com/articles/one-off-dynos). This is the same infrastructure that has been used for administrative or maintenance tasks on Heroku for over a decade. Because these dynos are spun up on demand and terminate after use, they provide a naturally isolated, cost-effective, and secure environment, which means the blast radius of LLM generated code is limited to an ephemeral container.

## How to use the built-in tools

If you’re using the [Managed Inference and Agents API](https://devcenter.heroku.com/articles/heroku-inference-api-v1-agents-heroku), include [code_exec_python](https://github.com/heroku/mcp-code-exec-python) (or [code_exec_ruby](https://github.com/heroku/mcp-code-exec-ruby), [code_exec_node](https://github.com/heroku/mcp-code-exec-node), [code_exec_go](https://github.com/heroku/mcp-code-exec-go)) in your tool list:

```bash
curl "$INFERENCE\_URL/v1/agents/heroku" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $INFERENCE\_KEY" \\
  -d '{
    "model": "claude-4-sonnet",
    "messages": [
      {
        "role": "user",
        "content": "Calculate the standard deviation of [23, 45, 67, 12, 89, 34, 56, 78, 90, 11]"
      }
    ],
    "tools": [
      {
        "type": "heroku_tool",
        "name": "code_exec_python"
      }
    ]
  }'
```

The agent writes Python, we execute it in a dyno, and stream back the result:

```bash
{  
  "choices": [  
    {  
      "message": {  
        "role": "assistant",  
        "content": "The standard deviation is 30.19. Here's what I calculated:\n\nMean: 50.5\nVariance: 911.39\nStd Dev: 30.19\n\nThe data has fairly high spread - values range from 11 to 90."  
      }  
    }  
  ]  
}
```

You can pass `runtime_params` with `max_calls` to limit how many times the tool runs during a single agent loop.

## Deploying your own code execution MCP server

For Agentforce, Claude Desktop, Cursor, or custom frameworks, deploy the MCP server directly:

```bash
git clone https://github.com/heroku/mcp-code-exec-python
cd mcp-code-exec-python
heroku create my-sandbox
heroku config:set API_KEY=$(openssl rand -hex 32)
git push heroku main
```

The server implements the Model Context Protocol. Point your client at it and you get the same sandboxed execution. We have implementations for [Python](https://github.com/heroku/mcp-code-exec-python), [Ruby](https://github.com/heroku/mcp-code-exec-ruby), [Node](https://github.com/heroku/mcp-code-exec-node), and [Go](https://github.com/heroku/mcp-code-exec-go). Each repo has a deploy button if you prefer one-click setup.

Start building more powerful, efficient AI agents by [trying out our code execution sandboxes](https://devcenter.heroku.com/articles/heroku-inference-tools#heroku-tool-code_exec_) today.

- Originally Published:  February 17, 2026
- [Heroku AI](https://www.heroku.com/blog/tag/heroku-ai/)[Managed Inference and Agents](https://www.heroku.com/blog/tag/managed-inference-and-agents/)[MCP On Heroku](https://www.heroku.com/blog/tag/mcp-on-heroku/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/2e629b2dfd0cbed697d68919b7b44042c6bdf9539fdc9cc318dfcf7218fe3b3f?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/anush-dsouza/)

[Anush DSouza](https://www.heroku.com/blog/author/anush-dsouza/)

Senior Product Manager at Heroku

Heroku Staff

---

- Whats New in Heroku AI: New Models and a Flexible Standard Plan
- Building AI Search on Heroku
- Optimize Search Precision with Reranking on Heroku AI

Browse the archives for [News](https://www.heroku.com/blog/category/news/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [News](https://www.heroku.com/blog/category/news/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
