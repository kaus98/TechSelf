---
title: "How Cloudflare WAF helps protect against phpAfterShell and other critical PHP flaws"
article: "how-cloudflare-waf-helps-protect-against-phpaftershell-and-other-critical-php-fl-9cc860f8.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/phpaftershell-waf-protection/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:20:46+00:00"
---

# Summary: How Cloudflare WAF helps protect against phpAfterShell and other critical PHP flaws

## Summary
Cloudflare's WAF provides protection against critical PHP flaws, including the recently disclosed phpAfterShell (CVE-2026-126714), which scores 9.2/10 on CVSS 4.0. The WAF blocks known phpAfterShell attack patterns by default on all plans, and also introduced rules for PHP-FPM (CVE-2026-129289) and two SOAP extension flaws. This defense-in-depth layer helps mitigate risk while customers patch PHP versions 8.2 through 8.6.0.

## Key points
- phpAfterShell (CVE-2026-126714) is a critical RCE vulnerability in PHP's default file-based session handler, fixed in PHP versions 8.2.36, 8.3.37, 8.4.28, 8.5.13, and 8.6.0.
- Cloudflare's WAF blocks phpAfterShell patterns via a rule active by default on the Free Managed Ruleset (Block action).
- Three new rules were added to the Cloudflare Managed Ruleset for paid plans: one for PHP-FPM (CVE-2026-129289) and two for PHP SOAP flaws (CVE-2026-15353 and CVE-2026-129506).
- The new rules default to the Log action on paid plans, allowing customers to confirm legitimacy before switching to Block.
- The WAF cannot block all vectors, as some flaws depend on server configuration or occur during the deserialization step inside PHP.
- The WAF attack score, available on Business and Enterprise plans, adds a machine learning layer to complement the managed rules.

## Why it matters
Software engineers and data practitioners should care because the WAF offers immediate, automatic protection against critical PHP vulnerabilities while they undertake the necessary effort to upgrade their PHP runtimes.
