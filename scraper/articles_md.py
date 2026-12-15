"""Reads articles_md/*.md (YAML front matter + Markdown body) for the AI tools."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ARTICLES_DIR = ROOT / "articles_md"
SUMMARIES_DIR = ROOT / "summaries"


def parse_front_matter(text):
    match = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n?(.*)$", text, re.S)
    meta = {}
    if match:
        for line in match.group(1).splitlines():
            kv = re.match(r'^(\w+):\s*"?(.*?)"?\s*$', line)
            if kv:
                meta[kv.group(1)] = kv.group(2).replace('\\"', '"')
        return meta, match.group(2)
    return meta, text


def clean_body(body):
    body = re.sub(r"^\s*#\s+.*\r?\n", "", body, count=1)
    body = re.sub(r"^\s*_Original:[^\n]*_\s*\r?\n", "", body, count=1)
    return body.strip()


def load_articles():
    articles = []
    for path in sorted(ARTICLES_DIR.glob("*.md")):
        if path.name.lower() == "index.md":
            continue
        meta, body = parse_front_matter(path.read_text(encoding="utf-8"))
        articles.append({
            "slug": path.stem,
            "file": path.name,
            "title": meta.get("title", path.stem),
            "source": meta.get("source", ""),
            "url": meta.get("url", ""),
            "published": meta.get("published", ""),
            "body": clean_body(body),
        })
    return articles
