"""Converts saved raw HTML (from fetch.py) into formatted Markdown with YAML front matter.

Usage:
    python scraper/extract.py          # only articles without a .md yet
    python scraper/extract.py --all    # regenerate everything
"""
import argparse
import hashlib
import json
import re
from datetime import datetime
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urljoin

from bs4 import BeautifulSoup, Comment, NavigableString, Tag
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "sources" / "sources.json"
MANIFEST = ROOT / "state" / "manifest.json"
OUT_DIR = ROOT / "articles_md"

CONTENT_SELECTORS = [".entry-content", ".post-content", ".post-body", ".article-body", ".article-content",
                     "article", "main", "[role=main]", ".post", "#content"]
NOISE_CLASS = re.compile(r"share|social|newsletter|subscribe|related|comment|cookie|advert|promo|sidebar|breadcrumb|author-bio", re.I)
SKIP = {"script", "style", "noscript", "iframe", "svg", "form", "button", "nav", "footer", "aside", "input", "select", "textarea"}
BLOCK = {"p", "div", "section", "article", "header", "figure", "blockquote", "ul", "ol", "pre", "table", "hr", "li",
         "h1", "h2", "h3", "h4", "h5", "h6"}
HEADINGS = {f"h{i}" for i in range(1, 7)}
SITE_RULES = {
    "slack-engineering": {
        "author_block": ".c-article__author",
        "author": ".c-article__author__name",
        "tags": ".ts-tags-section .ts-tag",
        "remove": [".c-article__author", ".ts-tags-section", ".ts-post-pagination", ".ts-post-unfurl", ".hiring"],
    },
    "google-cloud-architecture": {
        "remove": ["[track-metadata-module]", "article > section", "section.DA9Qj"],
    },
}


def inline_text(node, base):
    parts = []
    for c in node.children:
        if isinstance(c, Comment):
            continue
        parts.append(re.sub(r"\s+", " ", str(c)) if isinstance(c, NavigableString) else inline_tag(c, base))
    return "".join(parts)


def inline_tag(t, base):
    if t.name in SKIP:
        return ""
    if t.name == "br":
        return "  \n"
    if t.name == "img":
        src = t.get("src") or t.get("data-src")
        alt = t.get("alt", "").strip()
        if alt.startswith(("http://", "https://")):
            alt = ""
        return f"![{alt}]({urljoin(base, src)})" if src else ""
    if t.name == "code":
        return f"`{t.get_text()}`"
    inner = inline_text(t, base)
    stripped = inner.strip()
    if not stripped:
        return inner
    if t.name in ("strong", "b"):
        return f"**{stripped}**"
    if t.name in ("em", "i"):
        return f"*{stripped}*"
    if t.name == "a" and t.get("href") and not t["href"].startswith("#"):
        return f"[{stripped}]({urljoin(base, t['href'])})"
    return inner


def list_md(node, base, ordered, depth=0):
    lines, n = [], 0
    for li in node.find_all("li", recursive=False):
        text = "".join(inline_text(c, base) if isinstance(c, Tag) and c.name not in ("ul", "ol")
                       else (re.sub(r"\s+", " ", str(c)) if isinstance(c, NavigableString) else "")
                       for c in li.children).strip()
        subs = li.find_all(["ul", "ol"], recursive=False)
        if not text and not subs:
            continue
        n += 1
        lines.append("  " * depth + (f"{n}. " if ordered else "- ") + text)
        for sub in subs:
            lines.append(list_md(sub, base, sub.name == "ol", depth + 1))
    return "\n".join(lines)


def table_md(node, base):
    rows = [[inline_text(c, base).strip().replace("|", "\\|") for c in tr.find_all(["th", "td"])] for tr in node.find_all("tr")]
    rows = [r for r in rows if r]
    if not rows:
        return ""
    width = max(len(r) for r in rows)
    rows = [r + [""] * (width - len(r)) for r in rows]
    return "\n".join(["| " + " | ".join(rows[0]) + " |", "|" + "---|" * width]
                     + ["| " + " | ".join(r) + " |" for r in rows[1:]])


SHELL_CMD = re.compile(r"^\s*(\$\s*)?(agents-cli|uvx?|pip3?|gcloud|gsutil|export|curl|npm|npx|git|docker|kubectl|terraform|cd|python3?)\b", re.M)
PYTHON_CODE = re.compile(r"^\s*(import |from \S+ import |def |async def |class |@)", re.M)


def code_lang(code):
    if SHELL_CMD.search(code):
        return "bash"
    return "python" if PYTHON_CODE.search(code) else ""


def blocks(node, base):
    chunks = []
    for child in node.children:
        if isinstance(child, Comment):
            continue
        if isinstance(child, NavigableString):
            text = re.sub(r"\s+", " ", str(child)).strip()
            if text and text != "Loading...":
                chunks.append(text)
            continue
        if child.get("data-text-to-copy"):
            code = child["data-text-to-copy"].rstrip()
            chunks.append(f"```{code_lang(code)}\n{code}\n```")
            continue
        if not isinstance(child, Tag) or child.name in SKIP or child.get("data-loadingmessage"):
            continue
        n = child.name
        if n in HEADINGS:
            chunks.append("#" * int(n[1]) + " " + inline_text(child, base).strip())
        elif n == "p":
            chunks.append(inline_text(child, base).strip())
        elif n == "pre":
            lang = next((c.replace("language-", "") for c in child.get("class", []) + (child.code.get("class", []) if child.code else [])
                         if c.startswith(("language-", "lang-"))), "")
            chunks.append(f"```{lang}\n{child.get_text().strip(chr(10))}\n```")
        elif n == "blockquote":
            quoted = "\n\n".join(blocks(child, base))
            chunks.append("\n".join(("> " + line) if line else ">" for line in quoted.splitlines()))
        elif n in ("ul", "ol"):
            chunks.append(list_md(child, base, n == "ol"))
        elif n == "table":
            chunks.append(table_md(child, base))
        elif n == "hr":
            chunks.append("---")
        elif child.find(BLOCK):
            chunks.extend(blocks(child, base))
        else:
            chunks.append(inline_text(child, base).strip())
    return [c for c in chunks if c]


def find_content(soup):
    for sel in CONTENT_SELECTORS:
        best = max(soup.select(sel), key=lambda el: len(el.get_text(strip=True)), default=None)
        if best is not None and len(best.get_text(strip=True)) > 300:
            if best.name == "article":
                return [s for s in soup.find_all("article") if s.get("class", [""])[0] == best.get("class", [""])[0]]
            return [best]
    return [soup.body or soup]


def meta(soup, *names):
    for name in names:
        el = soup.find("meta", attrs={"property": name}) or soup.find("meta", attrs={"name": name})
        if el and el.get("content", "").strip():
            return el["content"].strip()
    return ""


def norm_date(value):
    try:
        dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        try:
            dt = parsedate_to_datetime(value)
        except (TypeError, ValueError):
            return ""
    return dt.date().isoformat()


def slugify(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")[:80] or "article"


def json_ld(soup):
    for script in soup.find_all("script", type="application/ld+json"):
        try:
            data = json.loads(script.string or "")
        except ValueError:
            continue
        nodes = data if isinstance(data, list) else [data]
        nodes = [n for node in nodes if isinstance(node, dict) for n in node.get("@graph", [node])]
        for item in nodes:
            if isinstance(item, dict) and item.get("datePublished"):
                author = item.get("author")
                author = author[0] if isinstance(author, list) and author else author
                return {"datePublished": item["datePublished"],
                        "author": author.get("name", "") if isinstance(author, dict) else (author or "")}
    return {}


SECTION = re.compile(r"^(\d{1,2}(?:\.\d{1,2}){0,2})\.?\s+([A-Z][^\n]{2,90})$")
PDF_HEADING = re.compile(r"^(Abstract|ABSTRACT|Introduction|References|REFERENCES|Acknowledg\w*|Conclusion\w*)\b")
PDF_FOOTER = re.compile(r"^(Permission to make|Copyright|ACM ISBN|Publication rights|Proceedings of|© )")


def is_heading(line):
    section = SECTION.match(line)
    if section:
        title = section.group(2)
        dotted_single = section.group(1).isdigit() and line[len(section.group(1))] == "."
        max_words = 4 if dotted_single else 8
        return len(title.split()) <= max_words and not title.endswith((".", ",", ";", ":", "(")) and title.count("(") == title.count(")")
    return bool(PDF_HEADING.match(line)) and len(line.split()) <= 8


def pdf_extract(raw_path, entry):
    text = "\n".join(page.extract_text() or "" for page in PdfReader(str(raw_path)).pages)
    text = re.sub(r"(\w)-\n(\w)", r"\1\2", text)
    paras, buf = [], []

    def flush():
        if buf:
            paras.append(" ".join(buf))
            buf.clear()

    for line in (l.strip() for l in text.splitlines()):
        if not line:
            flush()
            continue
        if is_heading(line):
            flush()
            section = SECTION.match(line)
            depth = section.group(1).count(".") + 2 if section else 2
            paras.append("#" * min(depth, 4) + " " + line)
        elif buf and buf[-1].endswith((".", "?", "!")) and line[:1].isupper() and len(" ".join(buf)) > 200:
            flush()
            buf.append(line)
        else:
            buf.append(line)
    flush()
    paras = [p for p in paras if not PDF_FOOTER.match(p)]
    return {"title": entry.get("title", ""), "author": "", "published": entry.get("published", ""), "tags": [],
            "body": "\n\n".join(paras)}


def extract(raw_path, entry, source):
    if raw_path.suffix == ".pdf":
        return pdf_extract(raw_path, entry)
    soup = BeautifulSoup(raw_path.read_bytes(), "lxml")
    base = entry["url"]
    title = meta(soup, "og:title", "twitter:title") or (soup.title.get_text(strip=True) if soup.title else "") or entry.get("title", "")
    title = " ".join(title.split())
    head, sep, site = title.rpartition(" | ")
    if sep and len(site.split()) <= 4:
        title = head
    author = meta(soup, "author", "article:author", "twitter:creator")
    ld = json_ld(soup)
    time_tag = soup.find("time", attrs={"datetime": True})
    microdata = soup.find("meta", attrs={"itemprop": "datePublished"})
    candidates = [meta(soup, "article:published_time", "og:published_time", "datePublished", "date", "pubdate", "dc.date", "parsely-pub-date"),
                  ld.get("datePublished", ""), microdata["content"] if microdata else "",
                  time_tag["datetime"] if time_tag else "", entry.get("published", "")]
    published = next((d for d in map(norm_date, candidates) if d), "")
    if not published:
        visible = re.search(r"\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? (\d{1,2}), (\d{4})\b",
                            (soup.body or soup).get_text(" ", strip=True)[:1500])
        if visible:
            published = datetime.strptime(f"{visible.group(1)} {visible.group(2)} {visible.group(3)}", "%b %d %Y").date().isoformat()
    author = author or ld.get("author", "")
    keywords = [k.strip() for k in meta(soup, "keywords").split(",") if k.strip()][:10]
    rule = SITE_RULES.get(source["id"], {})
    if rule.get("author_block"):
        names = [n.get_text(strip=True) for b in soup.select(rule["author_block"]) for n in b.select(rule["author"])]
        author = ", ".join(names) or author
    if rule.get("tags"):
        keywords = [t.get_text(strip=True).lstrip("#") for t in soup.select(rule["tags"])]
    for sel in rule.get("remove", []):
        for el in soup.select(sel):
            el.decompose()

    body = []
    for content in find_content(soup):
        for tag in content.find_all(list(SKIP) + ["header"]):
            tag.decompose()
        total = len(content.get_text(strip=True))
        for tag in content.find_all(attrs={"class": NOISE_CLASS}):
            if len(tag.get_text(strip=True)) < total * 0.5:
                tag.decompose()
        body += blocks(content, base)
    body = [b for b in body if not b.startswith("# ")]
    text = "\n\n".join(body)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    return {"title": title, "author": author, "published": published, "tags": keywords, "body": text}


def front_matter(data, entry, source):
    fields = {"title": data["title"], "source": source["name"], "source_id": source["id"],
              "category": source["category"], "url": entry["url"], "author": data["author"],
              "published": data["published"], "fetched_at": entry["fetched_at"], "tags": data["tags"]}
    lines = ["---"]
    for k, v in fields.items():
        lines.append(f"{k}: {json.dumps(v, ensure_ascii=False)}" if not isinstance(v, list)
                     else f"{k}: [{', '.join(json.dumps(x, ensure_ascii=False) for x in v)}]")
    return "\n".join(lines) + "\n---\n"


def write_index(manifest_entries):
    rows = sorted(manifest_entries, key=lambda e: e["published"] or e["fetched_at"], reverse=True)
    lines = ["# Articles Index", "", "| Date | Source | Title |", "|---|---|---|"]
    lines += [f"| {e['published'][:10]} | {e['source']} | [{e['title'].replace('|', '/')}]({e['file']}) |" for e in rows]
    (OUT_DIR / "INDEX.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--all", action="store_true", help="regenerate even if the .md exists")
    args = ap.parse_args()

    sources = {s["id"]: s for s in json.loads(SOURCES.read_text(encoding="utf-8"))}
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}
    OUT_DIR.mkdir(exist_ok=True)
    index = []
    done = skipped = 0

    for url, entry in manifest.items():
        source = sources[entry["source"]]
        digest = hashlib.sha1(url.encode()).hexdigest()[:8]
        raw_path = ROOT / entry["file"]
        data = extract(raw_path, dict(entry, url=url), source)
        out = OUT_DIR / f"{slugify(data['title'])}-{digest}.md"
        index.append({"title": data["title"], "source": source["name"], "published": data["published"],
                      "fetched_at": entry["fetched_at"], "file": out.name})
        if out.exists() and not args.all:
            skipped += 1
            continue
        if len(data["body"]) < 200:
            print(f"  ! little text extracted, check selectors: {url}")
        md = front_matter(data, dict(entry, url=url), source) + f"\n# {data['title']}\n\n_Original: {url}_\n\n" + data["body"] + "\n"
        out.write_text(md, encoding="utf-8")
        done += 1
        print(f"  md {out.name}")

    write_index(index)
    print(f"Done. Wrote {done}, already up to date {skipped}. Output in {OUT_DIR}")


if __name__ == "__main__":
    main()
