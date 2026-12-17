---
title: "Trustworthy JavaScript for the Open Web – Mozilla Hacks - the Web developer blog"
article: "trustworthy-javascript-for-the-open-web-mozilla-hacks-the-web-developer-blog-118e4e09.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2026/05/trustworthy-javascript-for-the-open-web/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:30:57+00:00"
---

# Summary: Trustworthy JavaScript for the Open Web – Mozilla Hacks - the Web developer blog

## Summary
The traditional server-based trust model for web applications is insufficient when malicious servers can serve modified code, undermining security even with end-to-end encryption. To address this, the Web Application Integrity, Consistency and Transparency (WAICT) framework ensures that the executed client-side code matches a publicly auditable manifest. By cryptographically binding code to this manifest, WAICT allows browsers to reject unlogged code, making previously invisible attacks observable. This represents a major step toward verifiable security on the open web.

## Key points
- WAICT ensures two essential properties for trustworthy web applications: Integrity (code matches the manifest) and Transparency (manifests are publicly logged).
- WAICT allows websites to cryptographically bind their client-side code to a manifest committed to a public log.
- Opted-in sites enforce WAICT, causing the browser to reject code that hasn't been publicly logged.
- This mechanism makes attacks observable and attributable, ensuring code consistency with public records.
- Collaborators include Cloudflare, the Freedom of the Press Foundation, and Meta.
- An early prototype is available in Firefox Nightly and can be tested at https://waict.dev/.
- The specifications for WAICT are being developed openly on GitHub.

## Why it matters
Software engineers and data practitioners building web applications, especially those handling sensitive data, should care because WAICT provides a foundational layer of verifiable security against compromised servers. This allows developers to trust that the code running in the user's browser is exactly what they intended.
