---
title: "Cloudsmith Launches AI Skills Registry for Agent Skills Governance"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/cloudsmith-ai-skill-registry/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Claudio Masolo"
published: "2026-12-12"
fetched_at: "2026-12-14T14:29:11+00:00"
tags: ["cloudsmith ai skill registry", "DevOps", "Artifacts & Tools", "Registry", "AI Security", "Artificial Intelligence"]
---

# Cloudsmith Launches AI Skills Registry for Agent Skills Governance

_Original: https://www.infoq.com/news/2026/12/cloudsmith-ai-skill-registry/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Cloudsmith Launches AI Skills Registry for Agent Skills Governance

[DevOps](https://www.infoq.com/Devops/)

[QCon High-Performing Teams Certification (online, Jan 12): Build a clearer operating model for your team.](https://certification.qconferences.com/leadership?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qcertification-teams27  )

Dec 12, 2026 3 min read

by

- [Claudio Masolo](https://www.infoq.com/profile/Claudio-Masolo/)

#### Follow us on

At November KubeCon, Cloudsmith [announced](https://cloudsmith.com/company/press/ai-skills-registry) an AI Skills registry that hosts, caches, and governs agent skills and Claude plugins as versioned package types. The feature lets platform teams proxy trusted GitHub repositories. They can block individual skills or releases by name and version. They can also log skill pulls in the same audit trail as other artifacts.

Cloudsmith sees the issue as a repeating pattern of early cloud adoption. A skill includes the SKILL.md file and the scripts, references, and templates an agent needs. They are shared across Slack, email, Google Drive, Git repositories, and community catalogs. Analysts, operations staff, and other non-engineers now author them too. Each channel has its publishing, versioning, and access model, so many organizations cannot say which skills their agents pull or at which version. Agents run a skill’s instructions and scripts. They often use the access the agent already has. Cloudsmith argues that an unreviewed skill poses the same risks as an unvetted open source dependency, including data leaks and unintended commands.

Cloudsmith [treats](https://cloudsmith.com/blog/give-your-agent-skills-a-trusted-control-plane) each skill as a bundle of files and manages it like any other package. Each release receives a semantic version or a git commit SHA, plus a SHA-256 checksum. Teams can publish through the web app, the API or the Cloudsmith CLI, and repository privileges control who can publish. For public sources, an administrator adds a GitHub repository as an upstream with a token, and Cloudsmith caches its skills and plugins. Private repositories work if the token has access. Developers then pull only from the publishers configured as upstreams.

Allow and deny lists control skills. A deny rule can block a specific skill or version without affecting the rest of the repository. According to Cloudsmith's blog post, a blocked skill does not appear when developers pull or list, and they receive a "nothing found" error, the same behavior as other formats. Cloudsmith's existing activity logging also allows security teams to see which skills and versions users accessed and by whom. The registry supports Claude plugins and the Agent Skills spec. A Cloudsmith repository can also act as a Claude Code plugin marketplace, so developers can add it once and install approved plugins in-session with /plugin install.

Sources describe availability inconsistently. The press release says the registry is available to Cloudsmith customers now, while the blog post says early access is open. GitHub is the only upstream source documented so far, which Cloudsmith attributes to what its customers use. Cloudsmith published no adoption figures or performance numbers. Futurum Group cited a survey figure of 44.7% of decision-makers naming missing governance and control infrastructure as a top-three barrier to expanding AI use.

For teams already running agent skills, the practical starting point is the Cloudsmith documentation on the AI skills registry. Engineers can check where their agents get skills. They can then set up GitHub upstreams for trusted sources and block known-bad releases. Before migrating, companies should check whether the system supports their other skill sources. These may include stand-alone registries or community catalogs. The announcement only covers GitHub.

Cloudsmith enters a field that vendors and large adopters are already working on, and the designs differ mainly in where they put the control point. JFrog announced its [Agent Skills Registry](https://docs.jfrog.com/ai-ml/docs/skills-registry), [together](https://s21.q4cdn.com/528621000/files/doc_news/JFrog-Delivers-Trust-Layer-for-AI-Driven-Software-with-NVIDIA-2026.pdf) with NVIDIA. It sits in the JFrog AI Catalog on top of Artifactory, and Xray scans a skill before it becomes installable. Administrators can add policies that decide which skills may run afterward. JFrog's documentation notes that AI-based scanning only runs once an organization has signed its AI Addendum. Until then, skills register but stay unscanned.

AWS [Agent Registry](https://aws.amazon.com/blogs/machine-learning/manage-agents-tools-and-skills-at-scale-with-aws-agent-registry/) and Google Cloud's [Agent Registry](https://docs.cloud.google.com/agent-registry) take a different approach. They catalog agents, MCP servers, tools, and skills as governed resources inside each cloud's own IAM and lifecycle model. Google's standalone skills support is in Preview, and it validates uploaded archives against the Agent Skills Specification. These registries suit organizations whose agents already run on one cloud. Cloudsmith and JFrog suit teams that want to manage skills like other packages in their existing artifact platform.

## About the Author

#### **Claudio Masolo**
