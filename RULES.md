# Scraping Rules

These rules are enforced by `scraper/fetch.py` (step 2) and `scraper/extract.py` (step 3).

## Scope
1. Only collect publicly available articles. No logins, paywalls, or captcha bypassing.
2. Sources are defined in `sources/sources.json`. Only entries with `"enabled": true` are used.

## Politeness
3. Respect `robots.txt` for every host. If `robots.txt` returns 401/403, the host is treated as fully disallowed.
4. One request at a time. Wait a random 4-9 seconds between requests to the same host.
5. At most 10 new articles per source per run (override with `--limit`).

## Rotation
6. Sources are interleaved round-robin, so one source does not dominate a run.
7. The User-Agent is picked at random from a pool of real browser strings for each request.
8. Rotation is for normal access only. It must never be used to get past a block. A 403 or a captcha page means the source is disabled, not retried with a different identity.

## Retries
9. 429 and 5xx responses are retried up to 3 times with increasing backoff.
10. Other failures are logged and skipped. They are retried on the next run because they are not recorded in the manifest.

## Storage
11. Raw HTML is saved byte-for-byte, unmodified, in the single folder `raw_html/`.
    File name: `<source-id>__<sha1(url)[:12]>.html`.
12. `state/manifest.json` records every saved article: URL, source, file, fetch time, SHA-256, and feed title/date when available.
13. Articles already in the manifest are never downloaded again.
14. Extracted Markdown goes to `articles_md/`. Each file has YAML front matter with the original URL, so the source is always traceable.

## Use
15. This collection is for personal offline reading and study. Do not republish article content. Always keep the original URL and credit the author/company.
