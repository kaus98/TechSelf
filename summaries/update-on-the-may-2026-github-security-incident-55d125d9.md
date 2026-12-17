---
title: "Update on the May 2026 GitHub security incident"
article: "update-on-the-may-2026-github-security-incident-55d125d9.md"
source: "GitHub Blog (Engineering)"
url: "https://blog.github.com/security/update-on-the-may-2026-github-security-incident/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:33:39+00:00"
---

# Summary: Update on the May 2026 GitHub security incident

## Summary
An attacker stole a GitHub CLI OAuth token from an employee's laptop via a malicious Nx Console (v18.95.0) VS Code extension on May 18, 2026. Using this token, the attacker copied approximately 4,300 internal GitHub repositories and extracted secrets from 11 internal repositories via GitHub Actions workflows. The incident was contained by May 23, 2026, and while no customer data in enterprises or organizations was impacted, a third-party review confirmed some internal customer-provided operational and administrative information was exposed.

## Key points
- The initial compromise occurred on May 18, 2026, via the Nx Console (nrwl.angular-console v18.95.0) extension.
- The attacker copied approximately 4,300 GitHub-internal repositories and queried the internal GitHub API and Slack workspace for secrets.
- The incident was contained as of May 23, 2026, with credential rotation and isolation efforts.
- A third-party review confirmed exposure of limited customer-provided operational and administrative information within GitHub's internal repositories.
- GitHub revoked and rotated all potentially exposed credentials, including the GitHub Enterprise Server update-package signing key.
- Key changes include enforcing allowlists/auto-update controls for VS Code extensions and making workflow logs tamper-resistant.
- The attacker used the token to run workflows that printed secrets, which were later deleted to remove forensic evidence.
- Affected enterprise customers were notified directly on December 10, 2026.

## Why it matters
Software engineers and data practitioners should care because the attack vector utilized a widely used third-party extension, and the exposure included internal operational data that might contain personal or administrative details.
