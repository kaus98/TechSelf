---
title: "Securing Your Stack: Recent PHP and eMudhra Updates on Heroku"
article: "securing-your-stack-recent-php-and-emudhra-updates-on-heroku-0fde2f22.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/securing-your-stack-recent-php-and-emudhra-updates-on-heroku/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:12:54+00:00"
---

# Summary: Securing Your Stack: Recent PHP and eMudhra Updates on Heroku

## Summary
Two critical remote code execution vulnerabilities (CVE-2026-109618 and CVE-2026-109619) in PHP, stemming from request cleanup and memory handling flaws, were recently disclosed. Concurrently, an eMudhra private key compromise necessitated updates to root certificates across base images. Heroku handled these updates by applying patches to its managed runtimes and base stacks, requiring no action for users on Heroku-22, Heroku-24, and Heroku-26. Engineers should rebuild their PHP applications to deploy these fixes and ensure their dependencies are up-to-date.

## Key points
- PHP vulnerabilities (CVE-2026-109618 and CVE-2026-109619) affect PHP versions 5.4 through 8.5.11.
- The eMudhra compromise required updates to the system `ca-certificates` package to address distrusted intermediate certificates.
- Heroku automatically patched base images and runtimes, simplifying the patching workflow for users.
- Recommended PHP versions to rebuild to include patches are 8.2.35, 8.3.36, 8.4.27, and 8.5.12.
- Users must trigger a rebuild (e.g., via `git commit --allow-empty`) to apply language runtime updates.
- The Heroku CLI should be updated to v11.12.1 to receive patched Node runtime.
- Applications relying on bundled certificates (Go packages, Node.js libraries, Ruby Excon) must inspect and update their dependencies.

## Why it matters
Software engineers and data practitioners using PHP on Heroku must care because these updates address critical RCE risks, and failing to rebuild can leave applications vulnerable to exploits. Proactive rebuilding ensures the stack is protected against both language-level and system-level security flaws.
