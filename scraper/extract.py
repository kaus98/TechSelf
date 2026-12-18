"""Converts saved raw HTML (from fetch.py) into formatted Markdown with YAML front matter.

Usage:
    python scraper/extract.py          # only articles without a .md yet
    python scraper/extract.py --all    # regenerate everything
"""
import argparse
import hashlib
import json
import re
import shutil
import unicodedata
from collections import Counter
from datetime import datetime
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urljoin

import fitz
from bs4 import BeautifulSoup, Comment, NavigableString, Tag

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


MATH_FONT = re.compile(r"^(?!CMBX|CMTI|CMSS)(CM|MS[AB]|STIX|Cambria Math|Symbol)")
MONO_FONT = re.compile(r"Mon|CMTT|Courier", re.I)
CAPTION = re.compile(r"^(Figure|Table|Fig\.)\s*(\d+)[:.]")
EQ_NUMBER = re.compile(r"^\(\d+\)$")
BULLET = re.compile(r"^[•●▪◦]\s*")
ESCAPE = re.compile(r"([\\`*_\[\]<>])")
HYPHEN_KEEP = {"fine", "pre", "post", "multi", "self", "cross", "down", "up", "left", "right", "non", "bi", "uni",
               "sub", "over", "under", "on", "off", "zero", "few", "one", "two", "hyper", "semi", "well", "end", "mid"}
BOILERPLATE = re.compile(r"licensed under|Creative Commons|Permission to make|Publication rights|Copyright \d{4}|Copyright held|©|PVLDB Reference Format|Proceedings of the VLDB|ACM ISBN|published under|DOI:\s*10\.", re.I)
MATH_SYM = set("=+−×∑∏∈∉≤≥≠≈∼|∥∫√∝⟨⟩∀∃→←∞∂∇±·")
BOILERPLATE_STRONG = re.compile(r"VLDB Endowment|Permission to make digital|Publication rights licensed|PVLDB Reference Format")
ARXIV_STAMP = re.compile(r"arXiv:\d{4}\.\d{4,5}v\d\s+\[[^\]]+\]\s+\d{1,2}\s+\w{3}\s+\d{4}")
NUMBERED_HEADING = re.compile(r"^\d+(\.\d+)*\.?\s+[A-Z]")
CODE_TOKEN = re.compile(r"\[?[A-Z]{2,}\]?|https?://\S+|[\w.]+/[\w./-]+")
SPECIAL_HEADINGS = {"Abstract", "References", "Acknowledgments", "Acknowledgements"}


def span_kind(s):
    if MONO_FONT.search(s["font"]):
        return "c"
    if MATH_FONT.match(s["font"]):
        return "m"
    if s["flags"] & 16 or "Medi" in s["font"] or "Bold" in s["font"] or "CMBX" in s["font"]:
        return "b"
    if s["flags"] & 2 or "Ital" in s["font"] or "CMTI" in s["font"]:
        return "i"
    return "p"


def render(spans):
    groups = []
    for s in spans:
        k, t = span_kind(s), s["text"]
        core = t.strip()
        if (k == "b" and len(core) == 1) or (k == "c" and not CODE_TOKEN.fullmatch(core)):
            k = "p"
        if k == "p":
            t = unicodedata.normalize("NFKC", t).replace("\u00ad", "").replace("\u2010", "-").replace("\u2011", "-")
        if k != "c":
            t = ESCAPE.sub(r"\\\1", t)
        if groups and groups[-1][0] == k:
            groups[-1][1] += t
        else:
            groups.append([k, t])
    out = ""
    for k, t in groups:
        core = t.strip()
        if not core:
            out += t
            continue
        lead, trail = t[:len(t) - len(t.lstrip())], t[len(t.rstrip()):]
        wrap = {"b": "**{}**", "i": "*{}*", "c": "`{}`"}.get(k, "{}")
        out += lead + wrap.format(core) + trail
    return ARXIV_STAMP.sub("", out)


def join_lines(texts):
    out = ""
    for t in texts:
        t = t.strip()
        if not t:
            continue
        if out.endswith("-") and re.sub(r"^[*`]+", "", t)[:1].islower() and re.search(r"[A-Za-z]-$", out):
            head = out[:-1]
            last = head.split(" ")[-1]
            out = head + t if last.lower() not in HYPHEN_KEEP and "-" not in last else out + t
        else:
            out = f"{out} {t}" if out else t
    return out


def paragraphs(lines):
    out, cur = [], []
    for l in lines:
        r = render(l["spans"]).strip()
        if BULLET.match(r):
            if cur:
                out.append(join_lines(cur))
            cur = [BULLET.sub("- ", r)]
        else:
            cur.append(r)
    if cur:
        out.append(join_lines(cur))
    return [p for p in out if p]


def reference_entries(lines):
    x0 = min(l["box"].x0 for l in lines)
    entries, cur = [], []
    for l in lines:
        if cur and l["box"].x0 <= x0 + 1.5:
            entries.append(cur)
            cur = []
        cur.append(render(l["spans"]).strip())
    if cur:
        entries.append(cur)
    return [join_lines(e) for e in entries if e]


def head_style(l):
    return len(l["text"]) <= 120 and all(span_kind(s) in ("b", "i") or not s["text"].strip() for s in l["spans"])


def line_is_head(l):
    return head_style(l) and bool(re.fullmatch(r"\d+(\.\d+)*\.?", l["text"]) or NUMBERED_HEADING.match(l["text"]))


def heading_for(lines, pno, body_size):
    spans = [s for l in lines for s in l["spans"] if s["text"].strip()]
    text = unicodedata.normalize("NFKC", " ".join(l["text"] for l in lines)).strip()
    kinds = {span_kind(s) for s in spans}
    if not spans or len(lines) > 4 or len(text) > 120 or text.endswith(".") or not kinds <= {"b", "i"}:
        return None
    if pno == 0 and lines[0]["box"].y0 < 200 and max(s["size"] for s in spans) > body_size + 1.5:
        return "skip"
    if NUMBERED_HEADING.match(text):
        number = re.match(r"\d+(?:\.\d+)*", text).group(0)
        return "#" * min(number.count(".") + 2, 4) + " " + ESCAPE.sub(r"\\\1", text)
    if kinds != {"b"}:
        return None
    if text in SPECIAL_HEADINGS or text.startswith("Appendix") or (len(text.split()) <= 6 and not re.search(r"\d", text)):
        return "## " + ESCAPE.sub(r"\\\1", text)
    return None


def math_ratio(l):
    tot = sum(len(s["text"].strip()) for s in l["spans"])
    return sum(len(s["text"].strip()) for s in l["spans"] if span_kind(s) == "m") / tot if tot else 0


def x_overlap(a, b):
    return min(a.x1, b.x1) - max(a.x0, b.x0) > 0.5 * min(a.width, b.width)


def union(rects):
    r = fitz.Rect(rects[0])
    for x in rects[1:]:
        r |= x
    return r


def is_prose(text):
    words = text.split()
    return len(words) >= 8 and sum(w[:1].islower() for w in words) >= 0.5 * len(words)


def crop(page, rect, pad=3):
    clip = (fitz.Rect(rect) + (-pad, -pad, pad, pad)) & page.rect
    return page.get_pixmap(clip=clip, dpi=200).tobytes("png")


def pdf_extract(raw_path, entry):
    doc = fitz.open(str(raw_path))
    sizes = Counter()
    for page in doc:
        for b in page.get_text("dict")["blocks"]:
            for l in b.get("lines", []):
                for s in l["spans"]:
                    sizes[round(s["size"], 1)] += len(s["text"].strip())
    body_size = sizes.most_common(1)[0][0]
    parts, footnotes, assets = [], [], {}
    counters = Counter()
    in_refs = False
    words = [w for w in re.split(r"[\s\-]+", entry.get("title", "")) if w]
    title_re = re.compile(r"[\s\-]*".join(re.escape(w) for w in words), re.I) if words else None

    for pno, page in enumerate(doc):
        H = page.rect.height
        lines = []
        for b in page.get_text("dict")["blocks"]:
            if b["type"] != 0:
                continue
            for l in b["lines"]:
                if l["dir"] != (1.0, 0.0):
                    continue
                spans = [s for s in l["spans"] if s["text"].strip()]
                text = "".join(s["text"] for s in spans).strip()
                box = fitz.Rect(l["bbox"])
                if not spans or box.y0 < 40 or box.y1 > H - 30:
                    continue
                lines.append({"box": box, "spans": spans, "text": text, "key": (pno, b["number"]),
                              "size": max(s["size"] for s in spans)})
        lines = [l for l in lines if not (l["text"].isdigit() and not any(
            o is not l and abs(o["box"].y0 - l["box"].y0) < 3 and o["box"].x0 >= l["box"].x1 - 1 and o["text"][:1].isalpha()
            for o in lines))]
        if not lines:
            continue
        cx0 = min(l["box"].x0 for l in lines)
        cx1 = max(l["box"].x1 for l in lines)
        mid = (cx0 + cx1) / 2 - 5
        shapes = [fitz.Rect(d["rect"]) for d in page.get_drawings()] + [fitz.Rect(i["bbox"]) for i in page.get_image_info()]
        shapes = [r for r in shapes if r.height < 0.5 * H and r.width < 0.95 * page.rect.width]
        items = []

        for cap in [l for l in lines if CAPTION.match(l["text"])]:
            band = fitz.Rect(cap["box"])
            same_row = [l["box"] for l in lines if abs(l["box"].y0 - cap["box"].y0) < 3]
            for _ in range(3):
                for b in same_row:
                    if b.x0 < band.x1 + 14 and b.x1 > band.x0 - 14:
                        band |= b
            above = sorted((l for l in lines if not l.get("used") and l["box"].y1 <= cap["box"].y0 + 1
                            and x_overlap(l["box"], band) and cap["box"].y0 - l["box"].y1 < 400),
                           key=lambda l: -l["box"].y1)
            members, top = [], cap["box"].y0
            for l in above:
                part = " ".join(s["text"] for s in l["spans"] if band.x0 - 2 <= (s["bbox"][0] + s["bbox"][2]) / 2 <= band.x1 + 2).strip()
                if top - l["box"].y1 > 120 or is_prose(part) or NUMBERED_HEADING.match(part) and heading_for([dict(l, text=part)], pno, body_size):
                    break
                members.append(l)
                top = l["box"].y0
            near = [r for r in shapes if r.y0 >= top - 2 and r.y1 <= cap["box"].y0 + 1 and x_overlap(r, band)]
            if not near and len(members) < 2:
                continue
            rect = union([m["box"] for m in members] + near)
            for l in lines:
                if l.get("used"):
                    continue
                keep = [s for s in l["spans"] if not (rect.y0 - 2 <= (s["bbox"][1] + s["bbox"][3]) / 2 <= cap["box"].y0 - 1
                                                      and rect.x0 - 2 <= (s["bbox"][0] + s["bbox"][2]) / 2 <= rect.x1 + 2)]
                if len(keep) != len(l["spans"]):
                    l["spans"] = keep
                    l["text"] = "".join(s["text"] for s in keep).strip()
                    l["used"] = not keep
                    if keep:
                        l["box"] = union([fitz.Rect(s["bbox"]) for s in keep])
            m = CAPTION.match(cap["text"])
            if m is None:
                continue
            kind = "table" if m.group(1) == "Table" else "figure"
            counters[kind] += 1
            name = f"{kind}-{counters[kind]:02d}.png"
            assets[name] = crop(page, rect)
            items.append({"box": rect, "kind": "img", "md": f"![{m.group(1)} {m.group(2)}](assets/{name})"})

        cands = sorted((l for l in lines if not l.get("used") and math_ratio(l) >= 0.7 and len(l["text"]) <= 90),
                       key=lambda l: l["box"].y0)
        groups = []
        for l in cands:
            if groups and l["box"].y0 < groups[-1]["rect"].y1 + 2:
                groups[-1]["lines"].append(l)
                groups[-1]["rect"] |= l["box"]
            else:
                groups.append({"lines": [l], "rect": fitz.Rect(l["box"])})
        for g in groups:
            rect = g["rect"]
            def in_group(l):
                if EQ_NUMBER.match(l["text"]):
                    return l["box"].y1 > rect.y0 - 1 and l["box"].y0 < rect.y1 + 1
                return any(span_kind(s) == "m" and rect.x0 - 40 <= (s["bbox"][0] + s["bbox"][2]) / 2 <= rect.x1 + 2
                           and s["bbox"][3] > rect.y0 - 1 and s["bbox"][1] < rect.y1 + 1 for s in l["spans"])
            eqs = [l for l in lines if not l.get("used") and in_group(l)]
            fracs = [d for d in shapes if d.height < 2 and d.width > 4 and d.y0 >= rect.y0 - 3 and d.y1 <= rect.y1 + 3
                     and d.x0 >= rect.x0 - 3 and d.x1 <= rect.x1 + 3]
            gtext = " ".join(l["text"] for l in eqs)
            script = any(span_kind(s) == "m" and s["size"] < body_size * 0.8 for l in eqs for s in l["spans"])
            if len(re.findall(r"[A-Za-z]{4,}", gtext)) >= 4 or not (fracs or script or any(c in MATH_SYM for c in gtext)):
                continue
            pieces = list(fracs)
            for l in eqs:
                if math_ratio(l) >= 0.7 or EQ_NUMBER.match(l["text"]):
                    pieces.append(l["box"])
                    l["used"] = True
                    continue
                pieces += [fitz.Rect(s["bbox"]) for s in l["spans"] if span_kind(s) == "m"]
                l["spans"] = [s for s in l["spans"] if span_kind(s) != "m"]
                l["text"] = "".join(s["text"] for s in l["spans"]).strip()
                l["used"] = not l["text"]
            counters["eq"] += 1
            name = f"eq-{counters['eq']:02d}.png"
            eq_rect = union(pieces)
            assets[name] = crop(page, eq_rect, pad=0.5)
            items.append({"box": eq_rect, "kind": "img", "md": f"![Equation {counters['eq']}](assets/{name})"})

        blocks = {}
        for l in lines:
            if not l.get("used") and l["spans"]:
                blocks.setdefault(l["key"], []).append(l)
        for bl in blocks.values():
            bl.sort(key=lambda l: l["box"].y0)
            merged = []
            for l in bl:
                if merged and re.fullmatch(r"[A-Z]", merged[-1]["text"]) and head_style(merged[-1]) and head_style(l):
                    merged[-1] = dict(merged[-1], text=f"{merged[-1]['text']} {l['text']}", spans=merged[-1]["spans"] + l["spans"],
                                      box=union([merged[-1]["box"], l["box"]]), size=max(merged[-1]["size"], l["size"]))
                else:
                    merged.append(l)
            bl = merged
            segs, cur = [], []
            for l in bl:
                if cur and line_is_head(l):
                    segs.append(cur)
                    cur = []
                cur.append(l)
            segs.append(cur)
            rest_lines = []
            for seg in segs:
                head = []
                while len(head) < 3 and len(head) < len(seg) - 1 and head_style(seg[len(head)]):
                    head.append(seg[len(head)])
                if head and heading_for(head, pno, body_size):
                    items.append({"box": union([l["box"] for l in head]), "kind": "text", "lines": head})
                    seg = seg[len(head):]
                rest_lines += seg
            bl = rest_lines
            if not bl:
                continue
            foot = [l for l in bl if l["size"] < body_size * 0.9 and l["box"].y0 > 0.6 * H]
            rest = [l for l in bl if not any(l is f for f in foot)]
            if rest:
                items.append({"box": union([l["box"] for l in rest]), "kind": "text", "lines": rest})
            if foot:
                items.append({"box": union([l["box"] for l in foot]), "kind": "foot", "lines": foot})

        full = lambda r: r.width >= 0.6 * (cx1 - cx0)
        seq, cols = [], {0: [], 1: []}

        def flush():
            for c in (0, 1):
                seq.extend(sorted(cols[c], key=lambda i: i["box"].y0))
                cols[c].clear()

        for it in sorted(items, key=lambda i: i["box"].y0):
            if full(it["box"]):
                flush()
                seq.append(it)
            else:
                cols[0 if it["box"].x0 < mid else 1].append(it)
        flush()

        start = len(parts)
        for it in seq:
            if it["kind"] == "img":
                parts.append(it["md"])
                continue
            bl = it["lines"]
            text = " ".join(l["text"] for l in bl)
            if len(text) < 800 and (BOILERPLATE_STRONG.search(text) or all(l["size"] < body_size * 0.95 for l in bl) and BOILERPLATE.search(text)):
                continue
            h = heading_for(bl, pno, body_size)
            if h == "skip":
                continue
            if h:
                parts.append(h)
                in_refs = in_refs or h.endswith("References")
                continue
            if it["kind"] == "foot" and not in_refs and not CAPTION.match(text) and (re.match(r"\d{1,2}(?:[A-Za-z]|\s+[A-Z])", text) or footnotes and text[:1].islower()):
                footnotes.extend(paragraphs(bl))
                continue
            if in_refs:
                parts.extend(reference_entries(bl))
            elif CAPTION.match(text):
                parts.extend(f"*{p}*" for p in paragraphs(bl))
            else:
                parts.extend(paragraphs(bl))
        if pno == 0 and title_re:
            parts[start:] = [title_re.sub("", x).strip() for x in parts[start:]]
        parts = [x for x in parts if x]

    doc.close()
    if footnotes:
        parts += ["## Footnotes"] + footnotes
    return {"title": entry.get("title", ""), "author": "", "published": entry.get("published", ""), "tags": [],
            "body": "\n\n".join(parts), "assets": assets}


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
    ap.add_argument("--only", help="regenerate only manifest entries whose URL contains this text")
    ap.add_argument("--pdfs", action="store_true", help="regenerate only PDF entries")
    args = ap.parse_args()

    sources = {s["id"]: s for s in json.loads(SOURCES.read_text(encoding="utf-8"))}
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}
    OUT_DIR.mkdir(exist_ok=True)
    index = []
    done = skipped = 0

    for url, entry in manifest.items():
        if (args.only and args.only not in url) or (args.pdfs and not entry["file"].endswith(".pdf")):
            continue
        source = sources[entry["source"]]
        digest = hashlib.sha1(url.encode()).hexdigest()[:8]
        raw_path = ROOT / entry["file"]
        data = extract(raw_path, dict(entry, url=url), source)
        out = OUT_DIR / f"{slugify(data['title'])}-{digest}.md"
        index.append({"title": data["title"], "source": source["name"], "published": data["published"],
                      "fetched_at": entry["fetched_at"], "file": out.name})
        if out.exists() and not (args.all or args.only or args.pdfs):
            skipped += 1
            continue
        if len(data["body"]) < 200:
            print(f"  ! little text extracted, check selectors: {url}")
        body = data["body"].replace("](assets/", f"](assets/{out.stem}/")
        md = front_matter(data, dict(entry, url=url), source) + f"\n# {data['title']}\n\n_Original: {url}_\n\n" + body + "\n"
        out.write_text(md, encoding="utf-8")
        asset_dir = OUT_DIR / "assets" / out.stem
        shutil.rmtree(asset_dir, ignore_errors=True)
        if data.get("assets"):
            asset_dir.mkdir(parents=True, exist_ok=True)
        for name, png in data.get("assets", {}).items():
            (asset_dir / name).write_bytes(png)
        done += 1
        print(f"  md {out.name} ({len(data.get('assets', {}))} images)")

    if not args.only:
        write_index(index)
    print(f"Done. Wrote {done}, already up to date {skipped}. Output in {OUT_DIR}")


if __name__ == "__main__":
    main()
