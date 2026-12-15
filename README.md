# Articles Collector

A personal library of engineering blog posts, system design articles and research papers, with AI-written summaries.

- `articles_md/` — collected articles as Markdown (YAML front matter + body)
- `summaries/` — one AI-generated Markdown summary per article
- `sources/sources.json` — the sources the collector reads
- `scraper/` — collection and summary tools (Python)
- `frontend/` — static React site (Vite), deployed to GitHub Pages

## Browse locally

```
cd frontend
npm install
npm run dev
```

The data file is generated from `articles_md/` and `summaries/` before every dev or build run.

## Collect more articles (local only)

```
pip install -r requirements.txt
python scraper/fetch.py          # download raw HTML/PDFs into raw_html/ (not published)
python scraper/extract.py        # convert them to articles_md/*.md
```

## Generate summaries (local only)

Summaries use any OpenAI-compatible server. Set `LLM_ENDPOINT`, `LLM_MODEL`, and `LLM_API_PATH` (and `LLM_API_KEY` if needed) as environment variables, then:

```
python scraper/summarize.py
```

## Publish

Push to `main`. The workflow in `.github/workflows/pages.yml` builds the site and deploys it to GitHub Pages. Enable Pages in the repository settings with source set to **GitHub Actions**.

Only `articles_md/`, `summaries/`, `frontend/`, `sources/` and `scraper/` are committed. Raw downloads, pipeline state and build output stay local (see `.gitignore`).
