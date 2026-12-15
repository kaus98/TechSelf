# System Design & Engineering Article Sources

Machine-readable version: `sources.json` (used by the scraper).
"Enabled" = verified reachable during setup. Disabled sources are kept for reference.

## Company engineering blogs (official)

| # | Source | Homepage | Discovery | Enabled |
|---|--------|----------|-----------|---------|
| 1 | Meta Engineering | https://engineering.fb.com/ | RSS | yes |
| 2 | Netflix TechBlog | https://netflixtechblog.com/ | RSS | yes |
| 3 | Spotify Engineering | https://engineering.atspotify.com/ | RSS | yes |
| 4 | Uber Engineering | https://eng.uber.com/ | listing | yes |
| 5 | LinkedIn Engineering | https://engineering.linkedin.com/blog | listing | yes |
| 6 | Dropbox Tech | https://dropbox.tech/ | RSS | yes |
| 7 | Slack Engineering | https://slack.engineering/ | RSS | yes |
| 8 | Discord Engineering | https://discord.com/category/engineering | listing | yes |
| 9 | GitHub Blog (Engineering) | https://github.blog/category/engineering/ | RSS | yes |
| 10 | AWS Architecture Blog | https://aws.amazon.com/blogs/architecture/ | RSS | yes |
| 11 | AWS Builders' Library | https://aws.amazon.com/builders-library/ | listing | yes |
| 12 | Cloudflare Blog | https://blog.cloudflare.com/ | RSS | yes |
| 13 | Shopify Engineering | https://shopify.engineering/ | listing | yes |
| 14 | Zalando Engineering | https://engineering.zalando.com/ | listing | yes |
| 15 | Grab Engineering | https://engineering.grab.com/ | RSS | yes |
| 16 | Squarespace Engineering | https://engineering.squarespace.com/ | listing | yes |
| 17 | Microsoft DevBlogs | https://devblogs.microsoft.com/ | RSS | yes |
| 18 | Google Research Blog | https://research.google/blog/ | RSS | yes |
| 19 | Google Cloud Developers & Practitioners | https://cloud.google.com/blog/topics/developers-practitioners | listing | yes |
| 20 | Instacart Tech | https://tech.instacart.com/ | RSS | yes |
| 21 | Airbnb Engineering (Medium) | https://medium.com/airbnb-engineering | RSS | yes |
| 22 | DoorDash Engineering | https://doordash.engineering/ | listing | no (403 to scripts) |
| 23 | Pinterest Engineering (Medium) | https://medium.com/pinterest-engineering | RSS | no (unverified) |
| 24 | Stripe Engineering | https://stripe.com/blog/engineering | listing | no (unverified) |
| 25 | Instagram Engineering | https://instagram-engineering.com/ | listing | no (unverified) |

## System design & architecture publications (curated)

| # | Source | Homepage | Discovery | Enabled |
|---|--------|----------|-----------|---------|
| 26 | ByteByteGo | https://blog.bytebytego.com/ | RSS | yes |
| 27 | The Pragmatic Engineer | https://newsletter.pragmaticengineer.com/ | RSS | yes |
| 28 | High Scalability | https://highscalability.com/ | RSS | yes |
| 29 | Martin Fowler | https://martinfowler.com/ | Atom | yes |
| 30 | InfoQ | https://www.infoq.com/ | RSS | yes |
| 31 | Architecture Notes | https://architecturenotes.co/ | listing | yes |
| 32 | SystemDesign.one | https://systemdesign.one/ | listing | yes |
| 33 | Educative Blog | https://www.educative.io/blog | listing | yes |
| 34 | Quastor | https://quastor.org/ | listing | no (403 to scripts) |

## Reference lists (for discovering more sources, not scraped)

| # | Source | URL |
|---|--------|-----|
| 35 | System Design Primer | https://github.com/donnemartin/system-design-primer |
| 36 | Awesome System Design Resources | https://github.com/ashishps1/awesome-system-design-resources |

## Notes

- **RSS / Atom**: fastest and most reliable; article URLs come straight from the feed.
- **listing**: no usable feed; the scraper reads the listing page and keeps links matching `article_pattern`.
- Some sites block script traffic (403) or were unreachable during setup. Those are disabled, not removed, so they can be re-enabled after checking access.
- To add a source, append an entry to `sources.json` with the same fields.
