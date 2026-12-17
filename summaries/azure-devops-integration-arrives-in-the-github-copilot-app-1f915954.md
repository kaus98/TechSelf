---
title: "Azure DevOps Integration Arrives in the GitHub Copilot App"
article: "azure-devops-integration-arrives-in-the-github-copilot-app-1f915954.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/azure-devops-copilot/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:32:33+00:00"
---

# Summary: Azure DevOps Integration Arrives in the GitHub Copilot App

## Summary
Microsoft has released the public preview of Azure DevOps integration within the GitHub Copilot app, extending AI coding agents to repositories hosted in Azure Repos. This integration allows agents to manage tasks like branch creation, code changes, commits, and pull requests directly within the Azure DevOps ecosystem. The key feature, Agent Merge, enables agents to monitor PRs, address review comments, resolve CI issues, and automatically merge changes upon policy approval. This provides a powerful, agent-driven development workflow for teams already invested in Azure Repos.

## Key points
- The integration extends GitHub Copilot app's agent sessions to repositories in Azure Repos, previously limited to GitHub-hosted repos.
- Developers can use the app to ask agents to explore codebases, implement changes, fix bugs, or open PRs in Azure Repos.
- Agent Merge allows agents to monitor PRs, address review comments, resolve CI issues, and automatically merge changes after Azure DevOps checks pass.
- The integration is enabled manually via Settings > Experimental in the Copilot app.
- Azure DevOps content returned to the agent includes private code, PR descriptions/diffs, review comments, and build log excerpts, retained in local session history.
- The integration is disabled by default, and there is no specific setting to restrict it to selected repositories or a separate audit log.
- Copilot Code Review for Azure DevOps reached general availability in September, and Copilot Autofix for GitHub Advanced Security entered public preview in June.
- A known caveat is that the integration may not work for B2B guest DevOps organizations, as noted by James Snape.

## Why it matters
Software engineers and data practitioners using Azure Repos should care because this integration allows them to leverage AI agents for end-to-end development tasks directly within their existing Azure DevOps environment without needing to migrate repositories.
