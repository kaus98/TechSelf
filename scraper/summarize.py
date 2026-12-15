"""Writes one Markdown summary per article into summaries/ using the configured LLM.

Usage:
    python scraper/summarize.py                 # only articles without a summary yet
    python scraper/summarize.py --limit 5       # first 5 missing summaries
    python scraper/summarize.py --slug SLUG     # one article (overwrites)
    python scraper/summarize.py --all           # regenerate everything
"""
import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import llm  # noqa: E402
from articles_md import SUMMARIES_DIR, load_articles  # noqa: E402

MAX_INPUT_CHARS = 12000

SYSTEM = ("You summarize technical articles for software engineers and data practitioners. "
          "Use only the article text. Do not add facts that are not in it. Write Markdown only.")

PROMPT = """Summarize the article below as Markdown with exactly these sections:

## Summary
3-5 sentences: the main idea, the key facts or numbers, and the outcome.

## Key points
- 4-8 bullet points with the most important specifics (systems, methods, results).

## Why it matters
1-2 sentences on who should care and why.

Do not write a title or any text before "## Summary".

Title: {title}
Source: {source}

Article:
{body}
"""


def summarize(article):
    body = article["body"][:MAX_INPUT_CHARS]
    messages = [
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": PROMPT.format(title=article["title"], source=article["source"], body=body)},
    ]
    return llm.chat(messages, max_tokens=900, temperature=0.3)


def write_summary(article, text):
    SUMMARIES_DIR.mkdir(exist_ok=True)
    front = {
        "title": article["title"],
        "article": article["file"],
        "source": article["source"],
        "url": article["url"],
        "model": llm.MODEL,
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    }
    lines = ["---"] + [f"{k}: {json.dumps(v, ensure_ascii=False)}" for k, v in front.items()] + ["---", ""]
    lines += [f"# Summary: {article['title']}", "", text, ""]
    (SUMMARIES_DIR / f"{article['slug']}.md").write_text("\n".join(lines), encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--limit", type=int, help="max summaries to generate in this run")
    ap.add_argument("--slug", help="summarize one article by slug (overwrites)")
    ap.add_argument("--all", action="store_true", help="regenerate every summary")
    args = ap.parse_args()

    articles = load_articles()
    if args.slug:
        articles = [a for a in articles if a["slug"] == args.slug]
        if not articles:
            sys.exit(f"No article with slug {args.slug!r}")
    elif not args.all:
        articles = [a for a in articles if not (SUMMARIES_DIR / f"{a['slug']}.md").exists()]
    if args.limit:
        articles = articles[: args.limit]

    print(f"Model {llm.MODEL} at {llm.ENDPOINT}/{llm.API_PATH}; {len(articles)} article(s) to summarize", flush=True)
    done = failed = 0
    for i, article in enumerate(articles, 1):
        try:
            text = summarize(article)
        except llm.LLMError as e:
            failed += 1
            print(f"[{i}/{len(articles)}] FAILED {article['slug']}: {e}", flush=True)
            if "Cannot reach" in str(e):
                sys.exit("LLM is not reachable; start the model server and re-run (already-written summaries are kept).")
            continue
        write_summary(article, text)
        done += 1
        print(f"[{i}/{len(articles)}] ok {article['slug']}", flush=True)
    print(f"Done. Wrote {done}, failed {failed}. Summaries in {SUMMARIES_DIR}", flush=True)


if __name__ == "__main__":
    main()
