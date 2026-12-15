import articles from '../data/articles.json'

export const ARTICLES = articles

export function findArticle(slug) {
  return ARTICLES.find(a => a.slug === slug)
}

const BY_SLUG = new Map(ARTICLES.map(a => [a.slug, a]))
const STOPWORDS = new Set(('a about after all also and any are as at be been being but by can could did do does each for from ' +
  'had has have how if in into is it its just like more most not now of on only or other our out over so some such than that ' +
  'the their them then there these they this those through to too under up very was we were what when where which while who why ' +
  'will with would you your').split(' '))
let similarIndex

function termCounts(article) {
  const text = `${article.title} ${article.title} ${article.body}`.replace(/https?:\/\/\S+/g, ' ').toLowerCase()
  const counts = new Map()
  for (const word of text.match(/[a-z][a-z0-9]{2,}/g) || []) {
    if (!STOPWORDS.has(word)) counts.set(word, (counts.get(word) || 0) + 1)
  }
  return counts
}

// TF-IDF vectors per article, built once on first use. Rare shared words weigh more than common ones.
function buildSimilarIndex() {
  const docs = ARTICLES.map(a => ({ slug: a.slug, counts: termCounts(a) }))
  const df = new Map()
  docs.forEach(d => d.counts.forEach((_, term) => df.set(term, (df.get(term) || 0) + 1)))
  docs.forEach(d => {
    d.vec = new Map()
    let sumSquares = 0
    d.counts.forEach((count, term) => {
      const weight = (1 + Math.log(count)) * Math.log(ARTICLES.length / df.get(term))
      d.vec.set(term, weight)
      sumSquares += weight * weight
    })
    d.norm = Math.sqrt(sumSquares) || 1
  })
  return docs
}

export function similarArticles(slug, limit = 5) {
  similarIndex ??= buildSimilarIndex()
  const self = similarIndex.find(d => d.slug === slug)
  if (!self) return []
  return similarIndex
    .filter(d => d !== self)
    .map(d => {
      let dot = 0
      self.vec.forEach((weight, term) => { dot += weight * (d.vec.get(term) || 0) })
      return { slug: d.slug, score: dot / (self.norm * d.norm) }
    })
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(x => ({ ...BY_SLUG.get(x.slug), match: Math.round(x.score * 100) }))
}

export function formatDate(value) {
  if (!value) return ''
  if (/^\d{4}$/.test(value)) return value
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
}

export function excerpt(markdown, length = 220) {
  const text = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > length ? text.slice(0, length).replace(/\s+\S*$/, '') + '…' : text
}
