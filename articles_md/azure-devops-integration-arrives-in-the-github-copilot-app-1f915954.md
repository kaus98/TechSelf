---
title: "Azure DevOps Integration Arrives in the GitHub Copilot App"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/azure-devops-copilot/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Matt Saunders"
published: "2026-12-15"
fetched_at: "2026-12-15T11:05:22+00:00"
tags: ["azure devops copilot", "DevOps", "Azure", "github"]
---

# Azure DevOps Integration Arrives in the GitHub Copilot App

_Original: https://www.infoq.com/news/2026/12/azure-devops-copilot/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Azure DevOps Integration Arrives in the GitHub Copilot App

[DevOps](https://www.infoq.com/Devops/)

[QCon High-Performing Teams Certification (online, Jan 12): Build a clearer operating model for your team.](https://certification.qconferences.com/leadership?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qcertification-teams27  )

Dec 15, 2026 3 min read

by

- [Matt Saunders](https://www.infoq.com/profile/Matt-Saunders/)

#### Follow us on

Microsoft has announced the public preview of Azure DevOps integration in the GitHub Copilot app, extending the coding agents in GitHub's desktop application to teams whose repositories live in Azure Repos. Writing on the [Azure DevOps blog](https://devblogs.microsoft.com/devops/azure-devops-integration-with-the-github-copilot-app-public-preview/), Dan Hellem, product manager for Azure DevOps, said the integration lets agent sessions work directly with Azure DevOps repositories, covering branch creation, code changes, commits and pull requests.

The Copilot app is a standalone desktop application for delegating coding tasks to AI agents. InfoQ covered its [technical preview in June](https://www.infoq.com/news/2026/06/github-copilot-app/), when GitHub presented the app as a control centre for parallel agent work, with each session isolated in its own git worktree. Until now the app supported GitHub-hosted repositories only. The new integration applies the same session model to Azure Repos.

Within the preview, the workflow starts by connecting an Azure Repos repository to the app, as the [announcement explains](https://devblogs.microsoft.com/devops/azure-devops-integration-with-the-github-copilot-app-public-preview/). From there a developer can ask an agent to explore the codebase, implement a change, fix a bug, or open a pull request, and several sessions can run at the same time so that different tasks progress in parallel. The app also provides a place to review code, add comments and manage pull requests.

The element with the widest reach is Agent Merge. Hellem describes it as a feature under which agents ["can monitor pull requests, address review comments, resolve CI issues, and automatically merge changes when they're ready."](https://devblogs.microsoft.com/devops/azure-devops-integration-with-the-github-copilot-app-public-preview/) The [GitHub changelog](https://github.blog/changelog/2026-11-17-github-copilot-app-microsoft-ignite-releases) adds that a reviewer can click Fix on a review comment to have an agent address it, and that agent merge completes the pull request once Azure DevOps checks and policies pass.

![Agent Merge within the Copilot App](https://res.infoq.com/news/2026/12/azure-devops-copilot/en/resources/1ca-pr-1797019034289.webp)

Enabling the integration is a manual step. Hellem directs users to Settings, then Experimental, to turn it on, and recommends also adding the Azure DevOps Remote MCP Server from the Customize menu. InfoQ reported in August that the [Remote MCP Server reached general availability](https://www.infoq.com/news/2026/08/azure-devops-remote-mcp-ga/), offering a hosted endpoint into work items, pull requests, repositories and pipelines for AI assistants.

The announcement was made as one of a wider set of releases around Microsoft Ignite. Rajesh Ramamurthy, principal director of product, [wrote on the Azure DevOps blog](https://devblogs.microsoft.com/devops/azure-devops-and-github-start-your-agentic-journey-where-you-are/) that the company is bringing "more of that agentic experience to Azure DevOps teams who keep their code in Azure Repos". Copilot Code Review for Azure DevOps reached [general availability in September](https://www.infoq.com/news/2026/09/copilot-code-review-azure-repos/), and Copilot Autofix for GitHub Advanced Security entered [public preview in June](https://www.infoq.com/news/2026/06/azuredevops-copilot-autofix/). InfoQ's [recap of Ignite](https://www.infoq.com/news/2026/11/microsoft-ignite-2026-recap/) described the app as taking Azure DevOps repositories through to merge.

The documentation carries caveats that enterprise teams should consider carefully. The integration is disabled by default, and the [GitHub docs](https://docs.github.com/en/copilot/how-tos/github-copilot-app/manage-azure-devops-work) state that there is no setting to restrict it to selected repositories and no separate audit log. Actions appear in Azure DevOps under the signed-in user's name, and cloud sessions are not available for Azure DevOps repositories.

The documentation also explains what artifacts actually reach the LLM. Azure DevOps content returned to the agent can include private code, pull request descriptions and diffs, review comments and excerpts from build logs, and that content is retained in local session history. Ramamurthy's post notes that GitHub Enterprise Cloud licenses include Azure DevOps Basic usage rights, and that GitHub Enterprise Cloud now includes GitHub Copilot access at no additional seat charge, with AI usage billed separately through AI credits.

Reaction to the announcement itself has been cautious. James Snape [commented on the blog](https://devblogs.microsoft.com/devops/azure-devops-integration-with-the-github-copilot-app-public-preview/) that the integration "doesn't seem to work for DevOps orgs where you are a B2B guest. It can't find projects and orgs." The gap had been visible since May, when Reddit user Lacutis [responded to the app's technical preview](https://www.reddit.com/r/GithubCopilot/comments/1td3neh/github_copilot_app_is_now_available_in_technical/) with a quote of GitHub's line that "Your work already lives in GitHub", adding: "Except for those of us working from Azure DevOps."

Hellem closes by inviting feedback through issues in the [Copilot app's GitHub repository](https://github.com/github/app). For teams that standardised on Azure Repos, the preview offers a way to evaluate agent-driven development without migrating repositories, and the planned work item and Projects support will show whether the app can cover the planning side as well as the code.

## About the Author

#### **Matt Saunders**
