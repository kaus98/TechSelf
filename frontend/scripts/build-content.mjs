// Builds the content the site loads at run time into public/content/:
//   index.json            article list (metadata, excerpt, similar articles) - loaded on start
//   articles/<slug>.md    full article, fetched when opened
//   summaries/<slug>.md   AI summary, fetched when opened (only if it exists)
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const ARTICLES_SRC = resolve(here, '../../articles_md')
const SUMMARIES_SRC = resolve(here, '../../summaries')
const OUT = resolve(here, '../public/content')
const TOP_SIMILAR = 5

const STOPWORDS = new Set(('a about after all also and any are as at be been being but by can could did do does each for from ' +
  'had has have how if in into is it its just like more most not now of on only or other our out over so some such than that ' +
  'the their them then there these they this those through to too under up very was we were what when where which while who why ' +
  'will with would you your').split(' '))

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

function excerpt(markdown, length = 220) {
  const text = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > length ? text.slice(0, length).replace(/\s+\S*$/, '') + '…' : text
}

// TF-IDF word-match similarity (title counts double), computed once here instead of in the browser.
function termCounts(title, body) {
  const text = `${title} ${title} ${body}`.replace(/https?:\/\/\S+/g, ' ').toLowerCase()
  const counts = new Map()
  for (const word of text.match(/[a-z][a-z0-9]{2,}/g) || []) {
    if (!STOPWORDS.has(word)) counts.set(word, (counts.get(word) || 0) + 1)
  }
  return counts
}

function similarityIndex(docs) {
  const df = new Map()
  docs.forEach(d => d.counts.forEach((_, term) => df.set(term, (df.get(term) || 0) + 1)))
  docs.forEach(d => {
    d.vec = new Map()
    let sumSquares = 0
    d.counts.forEach((count, term) => {
      const weight = (1 + Math.log(count)) * Math.log(docs.length / df.get(term))
      d.vec.set(term, weight)
      sumSquares += weight * weight
    })
    d.norm = Math.sqrt(sumSquares) || 1
  })
  return docs.map(self => {
    const similar = docs
      .filter(d => d !== self)
      .map(d => {
        let dot = 0
        self.vec.forEach((weight, term) => { dot += weight * (d.vec.get(term) || 0) })
        return { slug: d.slug, match: Math.round((dot / (self.norm * d.norm)) * 100) }
      })
      .filter(x => x.match > 0)
      .sort((a, b) => b.match - a.match)
      .slice(0, TOP_SIMILAR)
    return { slug: self.slug, similar }
  })
}

function summaryFor(slug) {
  const path = join(SUMMARIES_SRC, `${slug}.md`)
  return existsSync(path) ? path : null
}

const files = readdirSync(ARTICLES_SRC).filter(f => f.endsWith('.md') && f.toLowerCase() !== 'index.md')
const docs = files.map(file => {
  const slug = basename(file, '.md')
  const { meta, body } = parse(readFileSync(join(ARTICLES_SRC, file), 'utf8'))
  return {
    slug,
    file,
    title: meta.title || slug,
    source: meta.source || '',
    sourceId: meta.source_id || '',
    category: meta.category || '',
    url: meta.url || '',
    author: meta.author || '',
    published: meta.published || '',
    fetchedAt: meta.fetched_at || '',
    excerpt: excerpt(cleanBody(body)),
    hasSummary: Boolean(summaryFor(slug)),
    counts: termCounts(meta.title || slug, cleanBody(body)),
  }
})

const similar = new Map(similarityIndex(docs).map(s => [s.slug, s.similar]))
const articles = docs
  .map(({ counts, file, vec, norm, ...a }) => ({ ...a, similar: similar.get(a.slug) || [] }))
  .sort((a, b) => (b.published || '').localeCompare(a.published || '') || a.title.localeCompare(b.title))

rmSync(OUT, { recursive: true, force: true })
mkdirSync(join(OUT, 'articles'), { recursive: true })
mkdirSync(join(OUT, 'summaries'), { recursive: true })
for (const { slug, file } of docs) copyFileSync(join(ARTICLES_SRC, file), join(OUT, 'articles', `${slug}.md`))
for (const a of articles) {
  const path = summaryFor(a.slug)
  if (path) copyFileSync(path, join(OUT, 'summaries', `${a.slug}.md`))
}
writeFileSync(join(OUT, 'index.json'), JSON.stringify({ generatedAt: new Date().toISOString(), count: articles.length, articles }))
console.log(`Wrote index for ${articles.length} articles to ${OUT}`)
