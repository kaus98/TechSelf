import { useEffect, useState } from 'react'

// Content is generated at build time into public/content/ and served with the site.
// Only the index loads up front; each article and summary is fetched when it is opened.
const CONTENT = 'content'
let indexPromise
const docCache = new Map()

export function loadIndex() {
  indexPromise ??= fetch(`${CONTENT}/index.json`)
    .then(res => {
      if (!res.ok) throw new Error(`Could not load the article index (HTTP ${res.status})`)
      return res.json()
    })
  return indexPromise
}

let graphPromise

// Link graph built by scripts/build-content.mjs: { nodes: [{ id, title, ... }], edges: [{ source, target, weight }] }
export function loadGraph() {
  graphPromise ??= fetch(`${CONTENT}/graph.json`)
    .then(res => {
      if (!res.ok) throw new Error(`Could not load the link graph (HTTP ${res.status})`)
      return res.json()
    })
  return graphPromise
}

export function useArticleIndex() {
  const [state, setState] = useState({ articles: null, topics: [], error: '' })
  useEffect(() => {
    let alive = true
    loadIndex()
      .then(data => alive && setState({ articles: data.articles, topics: data.topics || [], error: '' }))
      .catch(err => alive && setState({ articles: null, topics: [], error: err.message }))
    return () => { alive = false }
  }, [])
  return state
}

function parseFrontMatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  return match ? { meta: match[1], body: match[2] } : { meta: '', body: text }
}

// Full article: { body } without the duplicated heading and original-link lines.
export function loadArticle(slug) {
  const key = `article:${slug}`
  if (!docCache.has(key)) {
    docCache.set(key, fetch(`${CONTENT}/articles/${slug}.md`)
      .then(res => {
        if (!res.ok) throw new Error(`Could not load this article (HTTP ${res.status})`)
        return res.text()
      })
      .then(text => ({
        body: parseFrontMatter(text).body
          .replace(/^\s*#\s+.*\r?\n/, '')
          .replace(/^\s*_Original:[^\n]*_\s*\r?\n/, '')
          .trim(),
      })))
  }
  return docCache.get(key)
}

// AI summary body without its heading, or '' when the article has none.
export function loadSummary(slug) {
  const key = `summary:${slug}`
  if (!docCache.has(key)) {
    docCache.set(key, fetch(`${CONTENT}/summaries/${slug}.md`)
      .then(res => (res.ok ? res.text() : ''))
      .then(text => parseFrontMatter(text).body.replace(/^\s*#\s+Summary:.*\r?\n/, '').trim()))
  }
  return docCache.get(key)
}

export function formatDate(value) {
  if (!value) return ''
  if (/^\d{4}$/.test(value)) return value
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
}
