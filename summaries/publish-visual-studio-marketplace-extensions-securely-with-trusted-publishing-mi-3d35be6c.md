---
title: "Publish Visual Studio Marketplace extensions securely with Trusted Publishing - Microsoft for Developers"
article: "publish-visual-studio-marketplace-extensions-securely-with-trusted-publishing-mi-3d35be6c.md"
source: "Microsoft DevBlogs"
url: "https://devblogs.microsoft.com/blog/trusted-publishing-visual-studio-marketplace/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:05:33+00:00"
---

# Summary: Publish Visual Studio Marketplace extensions securely with Trusted Publishing - Microsoft for Developers

## Summary
Trusted Publishing for Visual Studio Marketplace provides a safer, simpler method to publish VS Code and Visual Studio extensions from CI/CD pipelines without needing to store a long-lived Personal Access Token (PAT). This system utilizes federated identity, granting short-lived access (15 minutes for GitHub Actions) upon verification of the workflow identity. By adopting this, users eliminate the risk associated with managing and rotating publishing secrets, leading to more secure automated releases.

## Key points
- **Core Mechanism:** Uses federated identity to verify release workflows instead of relying on a stored publishing secret (PAT).
- **GitHub Actions:** Requires creating a specific policy on the publisher's Trusted Publishing page, allowing publishing via GitHub OIDC.
- **Azure Pipelines:** Uses a Microsoft Entra-backed Workload Identity Federation (WIF) service connection, and no Marketplace policy is required.
- **Security Benefit:** Eliminates the need to store or rotate a publishing credential in the CI/CD system.
- **GitHub Policy Lifecycle:** Policies are temporarily active for 48 hours upon creation for private repositories, permanently activating after the first successful token exchange.
- **Migration (GitHub):** Involves creating a policy, adding `id-token: write` to the job, updating the command to use OIDC, and then removing the old PAT.
- **Migration (Azure Pipelines):** Requires configuring a WIF service connection and adding its identity as a publisher contributor before updating the publishing step.

## Why it matters
Software engineers and data practitioners managing automated extension releases should care because Trusted Publishing significantly reduces the security burden of CI/CD pipelines by removing the need to manage long-lived publishing secrets.
