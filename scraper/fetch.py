"""Rotating fetcher: discovers article URLs per source and saves raw HTML. See RULES.md.

Usage:
    python scraper/fetch.py
    python scraper/fetch.py --source spotify-engineering --limit 5
"""
import argparse
import hashlib
import json
import random
import re
import time
import xml.etree.ElementTree as ET
from collections import deque
from datetime import datetime, timezone
from pathlib import Path
from urllib import robotparser
from urllib.parse import urldefrag, urljoin, urlparse

import requests
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "sources" / "sources.json"
RAW_DIR = ROOT / "raw_html"
MANIFEST = ROOT / "state" / "manifest.json"

USER_AGENTS = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_4) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15",
    "Mozilla/5.0 (X11; Linux x86_64; rv:125.0) Gecko/20100101 Firefox/125.0",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:125.0) Gecko/20100101 Firefox/125.0",
]
MIN_DELAY, MAX_DELAY = 4.0, 9.0
MAX_PER_SOURCE = 10
MAX_RETRIES = 3
TIMEOUT = 30


def now_iso():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def local(tag):
    return tag.rsplit("}", 1)[-1]


class Fetcher:
    """Single entry point for HTTP: robots.txt check, per-host delay, UA rotation, retries."""

    def __init__(self):
        self.session = requests.Session()
        self.last_hit = {}
        self.robots = {}

    def robots_allow(self, url):
        parts = urlparse(url)
        root = f"{parts.scheme}://{parts.netloc}"
        if root not in self.robots:
            rp = robotparser.RobotFileParser()
            try:
                r = self.session.get(root + "/robots.txt", timeout=TIMEOUT, headers=self.headers())
                if r.status_code in (401, 403):
                    rp.disallow_all = True
                else:
                    rp.parse(r.text.splitlines() if r.status_code == 200 else [])
            except requests.RequestException:
                rp.parse([])
            self.robots[root] = rp
        return self.robots[root].can_fetch(USER_AGENTS[0], url)

    def wait(self, host):
        last = self.last_hit.get(host)
        if last:
            time.sleep(max(0, last + random.uniform(MIN_DELAY, MAX_DELAY) - time.time()))
        self.last_hit[host] = time.time()

    @staticmethod
    def headers():
        return {
            "User-Agent": random.choice(USER_AGENTS),
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
        }

    def get(self, url):
        """Returns the response, or None if robots.txt disallows the URL."""
        if not self.robots_allow(url):
            print(f"  - robots.txt disallows {url}")
            return None
        for attempt in range(1, MAX_RETRIES + 1):
            self.wait(urlparse(url).netloc)
            try:
                r = self.session.get(url, headers=self.headers(), timeout=TIMEOUT)
            except requests.RequestException as e:
                if attempt == MAX_RETRIES:
                    print(f"  ! network error for {url}: {e}")
                    return None
                time.sleep(10 * attempt)
                continue
            if r.status_code not in (429, 500, 502, 503, 504) or attempt == MAX_RETRIES:
                return r
            time.sleep(10 * attempt)
        return r


def feed_items(fetcher, source):
    r = fetcher.get(source["feed"])
    if r is None or r.status_code != 200:
        return []
    items = []
    for el in ET.fromstring(r.content).iter():
        if local(el.tag) not in ("item", "entry"):
            continue
        children = list(el)
        link = next((c.get("href") or c.text for c in children
                     if local(c.tag) == "link" and c.get("rel", "alternate") == "alternate" and (c.get("href") or c.text)), None)
        if not link:
            continue
        text = lambda names: next((c.text or "" for c in children if local(c.tag) in names), "")
        items.append({"url": urldefrag(link.strip())[0], "title": text(("title",)).strip(),
                      "published": text(("pubDate", "published", "updated")).strip()})
    return items


def listing_items(fetcher, source):
    r = fetcher.get(source["listing"])
    if r is None or r.status_code != 200:
        return []
    pattern = re.compile(source["article_pattern"])
    urls = []
    for a in BeautifulSoup(r.content, "lxml").select("a[href]"):
        url = urldefrag(urljoin(source["listing"], a["href"]))[0]
        if pattern.search(url) and url not in urls:
            urls.append(url)
    return [{"url": u, "title": "", "published": ""} for u in urls]


def discover(fetcher, source):
    if source.get("papers"):
        return [{"url": p["url"], "title": p["title"], "published": p["year"]} for p in source["papers"]]
    try:
        items = feed_items(fetcher, source) if source.get("feed") else listing_items(fetcher, source)
    except (requests.RequestException, ET.ParseError) as e:
        print(f"  ! discovery failed for {source['id']}: {e}")
        return []
    excluded = re.compile(source["exclude_pattern"]) if source.get("exclude_pattern") else None
    return [i for i in items if not (excluded and excluded.search(i["url"]))]


def interleave(queues):
    """Round-robin across sources so each run rotates through all of them."""
    queues = [deque(q) for q in queues]
    out = []
    while any(queues):
        for q in queues:
            if q:
                out.append(q.popleft())
    return out


def load_manifest():
    return json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}


def save_manifest(manifest):
    MANIFEST.parent.mkdir(exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")


def save_raw(source, item, r, manifest):
    digest = hashlib.sha1(item["url"].encode()).hexdigest()[:12]
    path = RAW_DIR / f"{source['id']}__{digest}.{'pdf' if r.content[:4] == b'%PDF' else 'html'}"
    path.write_bytes(r.content)
    manifest[item["url"]] = {
        "source": source["id"], "file": path.relative_to(ROOT).as_posix(), "fetched_at": now_iso(),
        "sha256": hashlib.sha256(r.content).hexdigest(), "title": item["title"], "published": item["published"],
    }


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--source", action="append", help="source id (repeatable); default: all enabled")
    ap.add_argument("--limit", type=int, default=MAX_PER_SOURCE, help="max new articles per source")
    args = ap.parse_args()

    sources = [s for s in json.loads(SOURCES.read_text(encoding="utf-8"))
               if s["enabled"] and (not args.source or s["id"] in args.source)]
    RAW_DIR.mkdir(exist_ok=True)
    manifest = load_manifest()
    fetcher = Fetcher()

    queues, seen = [], set()
    for s in sources:
        found = discover(fetcher, s)
        new = []
        for item in found:
            if item["url"] not in manifest and item["url"] not in seen and len(new) < args.limit:
                seen.add(item["url"])
                new.append(dict(item, source=s))
        print(f"{s['id']}: {len(found)} listed, {len(new)} new")
        queues.append(new)

    saved = failed = 0
    for item in interleave(queues):
        s, url = item["source"], item["url"]
        r = fetcher.get(url)
        if r is None or r.status_code != 200:
            print(f"  x {s['id']} {url} -> {r.status_code if r is not None else 'skipped (robots.txt or network)'}")
            failed += 1
            continue
        save_raw(s, item, r, manifest)
        save_manifest(manifest)
        saved += 1
        print(f"  ok {s['id']} {url}")
    print(f"Done. Saved {saved}, failed {failed}. Raw HTML in {RAW_DIR}")


if __name__ == "__main__":
    main()
