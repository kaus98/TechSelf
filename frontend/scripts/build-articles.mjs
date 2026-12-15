// Reads articles_md/*.md (YAML front matter + Markdown body) and writes src/data/articles.json.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const SRC_DIR = resolve(here, '../../articles_md')
const SUMMARY_DIR = resolve(here, '../../summaries')
const OUT_FILE = resolve(here, '../src/data/articles.json')

function parse(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  const meta = {}
  if (m) {
    for (const line of m[1].split(/\r?\n/)) {
      const kv = line.match(/^(\w+):\s*(.*)$/)
      if (kv) meta[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1').replace(/\\"/g, '"')
    }
  }
  return { meta, body: m ? m[2] : text }
}

// The UI renders title and original link itself, so drop the duplicated heading lines from the body.
function cleanBody(body) {
  return body
    .replace(/^\s*#\s+.*\r?\n/, '')
    .replace(/^\s*_Original:[^\n]*_\s*\r?\n/, '')
    .trim()
}

// AI summaries written by scraper/summarize.py; the first heading line is dropped because the UI renders its own.
function summaryFor(slug) {
  const path = join(SUMMARY_DIR, `${slug}.md`)
  if (!existsSync(path)) return ''
  return parse(readFileSync(path, 'utf8')).body.replace(/^\s*#\s+Summary:.*\r?\n/, '').trim()
}

const articles = readdirSync(SRC_DIR)
  .filter(f => f.endsWith('.md') && f.toLowerCase() !== 'index.md')
  .map(file => {
    const { meta, body } = parse(readFileSync(join(SRC_DIR, file), 'utf8'))
    return {
      slug: basename(file, '.md'),
      title: meta.title || basename(file, '.md'),
      source: meta.source || '',
      sourceId: meta.source_id || '',
      category: meta.category || '',
      url: meta.url || '',
      author: meta.author || '',
      published: meta.published || '',
      fetchedAt: meta.fetched_at || '',
      body: cleanBody(body),
      summary: summaryFor(basename(file, '.md')),
    }
  })
  .sort((a, b) => (b.published || '').localeCompare(a.published || '') || a.title.localeCompare(b.title))

mkdirSync(dirname(OUT_FILE), { recursive: true })
writeFileSync(OUT_FILE, JSON.stringify(articles, null, 2))
console.log(`Wrote ${articles.length} articles to ${OUT_FILE}`)
