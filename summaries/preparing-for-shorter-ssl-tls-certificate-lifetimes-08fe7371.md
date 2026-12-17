---
title: "Preparing for Shorter SSL/TLS Certificate Lifetimes"
article: "preparing-for-shorter-ssl-tls-certificate-lifetimes-08fe7371.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/preparing-for-shorter-ssl-tls-certificate-lifetimes/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:03:57+00:00"
---

# Summary: Preparing for Shorter SSL/TLS Certificate Lifetimes

## Summary
The web browser and certificate authority industry is reducing the maximum allowed lifetime for TLS certificates to enhance web security. Starting March 15, 2026, the maximum validity period will drop from 398 days to 200 days, with further reductions to 100 days (2027) and 47 days (2029). Users relying on Heroku's Automated Certificate Management require no action, but those managing certificates manually must adjust their renewal schedules to meet the new, shorter maximum lifespans.

## Key points
- The CA/Browser Forum is phasing in shorter maximum lifetimes for publicly trusted SSL/TLS certificates.
- The first major milestone mandates a maximum lifespan of **200 days** starting **March 15, 2026**.
- Future milestones include 100 days by March 15, 2027, and 47 days by March 15, 2029.
- Shorter lifespans improve security by reducing exposure time if a private key is compromised and encouraging adoption of modern standards.
- Manual certificate users must plan for renewals at least every 200 days after the 2026 deadline.
- Heroku Automated Certificate Management (ACM) handles these updates automatically for custom domains.
- ACM can be enabled via the command: `heroku certs:auto:enable -a your-app-name`.

## Why it matters
Software engineers and data practitioners running applications on Heroku must care because manual certificate maintenance processes will require significant updates to handle more frequent renewals. Utilizing Heroku ACM is the recommended path to ensure compliance with these industry-wide security shifts without operational overhead.
