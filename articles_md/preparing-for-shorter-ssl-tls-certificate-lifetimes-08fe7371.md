---
title: "Preparing for Shorter SSL/TLS Certificate Lifetimes"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/preparing-for-shorter-ssl-tls-certificate-lifetimes/"
author: "Emily Huang"
published: "2026-03-06"
fetched_at: "2026-12-16T10:32:14+00:00"
tags: []
---

# Preparing for Shorter SSL/TLS Certificate Lifetimes

_Original: https://www.heroku.com/blog/preparing-for-shorter-ssl-tls-certificate-lifetimes/_

[![Emily Huang](https://secure.gravatar.com/avatar/da60a440b0130fe5722e20a904c00be73d2cd9536eeb3caab8619e41111fa4c5?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/emily-huang/)

Posted By [Emily Huang](https://www.heroku.com/blog/author/emily-huang/)

- Last Updated: March 06, 2026

The web browser and certificate authority industry is shortening the maximum allowed lifetime of TLS certificates. These changes will improve security on the Web, but you may have to change certificate maintenance practices for apps you run on Heroku.

The good news is that if you’re using [Heroku Automated Certificate Management](https://devcenter.heroku.com/articles/automated-certificate-management), no changes are required: Heroku already refreshes and updates certificates on your apps according to the new policies.

If you maintain and upload certificates for your Heroku applications yourself, here is what the changes will mean for you.

## Industry shift towards shorter certificate lifetimes

The CA/Browser Forum [is phasing in shorter maximum lifetimes for all publicly trusted SSL/TLS certificates](https://cabforum.org/working-groups/server/baseline-requirements/documents/CA-Browser-Forum-TLS-BR-2.2.2.pdf). While the final goal is a 47-day limit by 2029, the first major milestone is approaching quickly.

Starting **March 15, 2026**, the maximum validity period for publicly trusted SSL/TLS certificates will be reduced to **200 days**.

| Effective Date | Maximum Certificate Lifespan |
|---|---|
| Current | 398 days |
| **March 15, 2026** | **200 days** |
| March 15, 2027 | 100 days |
| March 15, 2029 | 47 days |

## Why this is happening

Shorter certificate lifespans improve security by:

- Reduced exposure: Shrinks the window of exposure if a private key is compromised
- Modern standards: Ensures certificates rotate frequently to adopt the latest cryptographic standards
- Automation: Encourages a shift toward automated certificate management

## Recommended actions for manual certificate users

If you use [custom SSL certificates](https://devcenter.heroku.com/articles/ssl#manually-upload-certificates) on Heroku (certificates you obtain and upload yourself), you will need to:

- Plan for more frequent renewals: After March 15, 2026, you’ll need to renew certificates at least every 200 days (approximately every 6.5 months) rather than annually.
- Update your renewal processes: Ensure your team or certificate management tools can handle the increased renewal frequency.
- Check your current certificates: Review the expiration dates of your existing certificates.Note: Certificates issued before March 15, 2026 with longer validity periods will remain valid until they expire, but renewals after that date must comply with the new 200-day maximum.

## Automating certificate renewals with Heroku ACM

Consider switching to [**Heroku Automated Certificate Management (ACM)**](https://devcenter.heroku.com/articles/automated-certificate-management). ACM automatically provisions and renews certificates for your custom domains at no additional cost, eliminating the need for manual certificate management.

To enable ACM for your app:

```bash
heroku certs:auto:enable -a your-app-name
```

Learn more: [Heroku ACM Documentation](https://devcenter.heroku.com/articles/automated-certificate-management)

## Have questions about certificate management?

If you have questions about these changes or need assistance with your certificate strategy, please contact Heroku Support or visit our documentation:

- SSL Certificates on Heroku
- Automated Certificate Management

We’re committed to helping you navigate these industry changes smoothly.

- Originally Published:  March 6, 2026
- [Security](https://www.heroku.com/blog/tag/security/)[SSL](https://www.heroku.com/blog/tag/ssl/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/da60a440b0130fe5722e20a904c00be73d2cd9536eeb3caab8619e41111fa4c5?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/emily-huang/)

[Emily Huang](https://www.heroku.com/blog/author/emily-huang/)

Software Engineering MTS at Heroku

Heroku Staff

---

- Automated Certificate Management is Moving to ECDSA Certificates

Browse the archives for [News](https://www.heroku.com/blog/category/news/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [News](https://www.heroku.com/blog/category/news/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
