---
title: "CRLite: Fast, private, and comprehensive certificate revocation checking in Firefox – Mozilla Hacks - the Web developer blog"
article: "crlite-fast-private-and-comprehensive-certificate-revocation-checking-in-firefox-0a30c896.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2025/08/crlite-fast-private-and-comprehensive-certificate-revocation-checking-in-firefox/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:52:02+00:00"
---

# Summary: CRLite: Fast, private, and comprehensive certificate revocation checking in Firefox – Mozilla Hacks - the Web developer blog

## Summary
CRLite is Firefox's implementation for fast, private, and comprehensive certificate revocation checking, making the latter strategy feasible for the first time. It achieves this by periodically downloading a compact encoding of all revoked certificates from Certificate Transparency logs, updating this list every 12 hours, and querying it privately during TLS connections. This mechanism has proven functional, reliable, and performant across Firefox desktop versions, leading to notable improvements in TLS handshake times (e.g., dropping from 56.4 ms to 39.9 ms at 80% CRLite usage).

## Key points
- CRLite replaces real-time Online Certificate Status Protocol (OCSP) checks, which previously caused privacy leaks by revealing browsing intent.
- Firefox downloads a compact encoding of all revoked certificates, updating it every 12 hours.
- CRLite is significantly more bandwidth-efficient than traditional Certificate Revocation Lists (CRLs), requiring only 300 kB of data per day compared to the 300 MB total size of three thousand active CRLs.
- The implementation utilizes a novel "Clubcard" set membership test, specifically a "partitioned two-level cascade of Ribbon filters."
- Disabling OCSP for domain-validated certificates in Firefox 142 complements efforts like HTTPS-First and DNS over HTTPS.
- The current design includes *all* revocations, which is necessary because distinguishing security-critical revocations from administrative ones is unreliable.
- Future improvements include new Clubcard partitioning strategies and integrating the HTTP compression dictionary transport.

## Why it matters
Software engineers and data practitioners should care because CRLite offers a robust, privacy-preserving standard for certificate validation that can be adopted to improve security and performance in any TLS-reliant application.
