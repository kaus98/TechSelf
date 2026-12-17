"""Ranks articles by importance (0.0-10.0) and scores each article against general topics.

Usage:
    python scraper/rank.py topics               # propose the topic list from the collection -> topics/topics.md
    python scraper/rank.py score                # score articles that have no rating yet
    python scraper/rank.py score --all          # re-score everything
    python scraper/rank.py score --slug SLUG    # one article (overwrites)
    python scraper/rank.py score --limit 5      # first N unscored articles
"""
import argparse
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import llm  # noqa: E402
from articles_md import load_articles  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
TOPICS_FILE = ROOT / "topics" / "topics.md"
RATINGS_FILE = ROOT / "importance" / "ratings.json"
MAX_BODY_CHARS = 8000
TOPIC_SAMPLE = 150
MAX_TOPICS = 25

SYSTEM = ("You are a careful editor who rates technical articles for software and data engineers. "
          "Be calibrated and use the full scale. Respond with JSON only.")

TOPIC_PROMPT = """Below are titles of {count} technical articles and research papers about software engineering, data engineering, machine learning and system design.

Propose {n} general topics that together cover them. Each topic must be broad enough to hold many articles, for example "Distributed systems" or "Machine learning". Avoid overlapping topics.

Respond ONLY with a JSON array of objects: [{{"name": "...", "description": "one sentence"}}]. Do not use quotation marks inside names.

Titles:
{titles}
"""

SCORE_PROMPT = """Topics (use these exact names):
{topics}

Title: {title}
Source: {source}

Article:
{body}

Rate this article and respond ONLY with a JSON object with these keys:
- "importance": a number from 0.0 to 10.0 with one decimal place. How significant the work or news is for software and data engineers: novelty, real-world impact, depth, and how many engineers should care. 9-10 landmark or field-changing; 7-8 strong and actionable; 4-6 useful but routine; 1-3 minor, promotional or announcement-only; 0 spam or non-technical.
- "reason": one sentence explaining the score.
- "topics": an object mapping each topic name the article genuinely covers to a number from 0.0 to 10.0 for how central the article is to that topic. Include only topics it covers.
"""


def extract_json(text):
    text = re.sub(r"^```(?:json)?\s*|\s*```$", "", text.strip(), flags=re.IGNORECASE)
    match = re.search(r"[\[{].*[\]}]", text, re.S)
    if not match:
        raise ValueError("no JSON found in model response")
    return json.loads(match.group(0))


def clamp_score(value):
    return round(min(10.0, max(0.0, float(value))), 1)


def clean_name(name):
    return re.sub(r'["\\]', "", str(name)).strip()


def load_topics():
    if not TOPICS_FILE.exists():
        sys.exit(f"No topics yet. Run: python scraper/rank.py topics  ({TOPICS_FILE} missing)")
    text = TOPICS_FILE.read_text(encoding="utf-8")
    return [(m.group(1), m.group(2)) for m in re.finditer(r"^- \*\*(.+?)\*\* — (.+)$", text, re.M)]


def write_topics(topics):
    TOPICS_FILE.parent.mkdir(exist_ok=True)
    lines = ["---", f"topics: {json.dumps([name for name, _ in topics], ensure_ascii=False)}",
             f"generated_at: {json.dumps(datetime.now(timezone.utc).isoformat(timespec='seconds'))}", "---", "",
             "# General topics", ""]
    lines += [f"- **{name}** — {desc}" for name, desc in topics]
    TOPICS_FILE.write_text("\n".join(lines) + "\n", encoding="utf-8")


def cmd_topics(_args):
    articles = load_articles()
    step = max(1, len(articles) // TOPIC_SAMPLE)
    sample = articles[::step][:TOPIC_SAMPLE]
    titles = "\n".join(f"- {a['title']}" for a in sample)
    messages = [{"role": "system", "content": SYSTEM},
                {"role": "user", "content": TOPIC_PROMPT.format(count=len(sample), n=20, titles=titles)}]
    raw = llm.chat(messages, max_tokens=3000, temperature=0.3, timeout=900)
    # Keep every complete {"name", "description"} pair, even if the reply was cut off.
    pairs = re.findall(r'"name"\s*:\s*"([^"]+)"\s*,\s*"description"\s*:\s*"([^"]*)"', raw)
    topics, seen = [], set()
    for name, desc in pairs:
        name, desc = clean_name(name), clean_name(desc)
        if name and name.lower() not in seen:
            seen.add(name.lower())
            topics.append((name, desc))
    topics = topics[:MAX_TOPICS]
    write_topics(topics)
    print(f"Wrote {len(topics)} topics to {TOPICS_FILE}")
    for name, desc in topics:
        print(f"  - {name}: {desc}")


def score_article(article, topics):
    topic_block = "\n".join(f"- {name}: {desc}" for name, desc in topics)
    body = article["body"][:MAX_BODY_CHARS]
    prompt = SCORE_PROMPT.format(topics=topic_block, title=article["title"], source=article["source"], body=body)
    messages = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": prompt}]
    last_error = None
    for _ in range(2):
        try:
            data = extract_json(llm.chat(messages, max_tokens=700, temperature=0.2))
            importance = clamp_score(data["importance"])
            known = {name.lower(): name for name, _ in topics}
            topic_scores = {}
            for name, value in (data.get("topics") or {}).items():
                canonical = known.get(str(name).strip().lower())
                if canonical and clamp_score(value) > 0:
                    topic_scores[canonical] = clamp_score(value)
            return importance, str(data.get("reason", "")).strip(), topic_scores
        except (ValueError, KeyError, TypeError) as e:
            last_error = e
    raise llm.LLMError(f"could not parse a rating: {last_error}")


def load_ratings():
    return json.loads(RATINGS_FILE.read_text(encoding="utf-8")) if RATINGS_FILE.exists() else {}


def save_ratings(ratings):
    RATINGS_FILE.parent.mkdir(exist_ok=True)
    RATINGS_FILE.write_text(json.dumps(ratings, indent=2, ensure_ascii=False), encoding="utf-8")


def write_rating(ratings, article, importance, reason, topic_scores):
    ratings[article["slug"]] = {
        "title": article["title"],
        "article": article["file"],
        "importance": importance,
        "reason": reason,
        "topic_scores": topic_scores,
        "model": llm.MODEL,
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    }
    save_ratings(ratings)


def cmd_score(args):
    topics = load_topics()
    ratings = load_ratings()
    articles = load_articles()
    if args.slug:
        articles = [a for a in articles if a["slug"] == args.slug]
        if not articles:
            sys.exit(f"No article with slug {args.slug!r}")
    elif not args.all:
        articles = [a for a in articles if a["slug"] not in ratings]
    if args.limit:
        articles = articles[: args.limit]

    print(f"Model {llm.MODEL}; {len(topics)} topics; {len(articles)} article(s) to rate", flush=True)
    done = failed = 0
    for i, article in enumerate(articles, 1):
        try:
            importance, reason, topic_scores = score_article(article, topics)
        except llm.LLMError as e:
            failed += 1
            print(f"[{i}/{len(articles)}] FAILED {article['slug']}: {e}", flush=True)
            if "Cannot reach" in str(e):
                sys.exit("LLM is not reachable; start the model server and re-run (finished ratings are kept).")
            continue
        write_rating(ratings, article, importance, reason, topic_scores)
        done += 1
        print(f"[{i}/{len(articles)}] {importance:4.1f}  {article['slug']}", flush=True)
    print(f"Done. Rated {done}, failed {failed}. Ratings in {RATINGS_FILE}", flush=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("topics")
    score = sub.add_parser("score")
    score.add_argument("--all", action="store_true")
    score.add_argument("--slug")
    score.add_argument("--limit", type=int)
    args = ap.parse_args()
    if args.cmd == "topics":
        cmd_topics(args)
    else:
        cmd_score(args)


if __name__ == "__main__":
    main()
