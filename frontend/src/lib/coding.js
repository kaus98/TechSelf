import { useEffect, useState } from 'react'

// Coding problems are generated into public/content/coding/ at build time.
const CONTENT = 'content'
let indexPromise
const problemCache = new Map()

export function loadCodingIndex() {
  indexPromise ??= fetch(`${CONTENT}/coding.json`)
    .then(res => {
      if (!res.ok) throw new Error(`Could not load the coding problems (HTTP ${res.status})`)
      return res.json()
    })
    .then(data => data.problems)
  return indexPromise
}

export function useCodingIndex() {
  const [state, setState] = useState({ problems: null, error: '' })
  useEffect(() => {
    let alive = true
    loadCodingIndex()
      .then(problems => alive && setState({ problems, error: '' }))
      .catch(err => alive && setState({ problems: null, error: err.message }))
    return () => { alive = false }
  }, [])
  return state
}

// Problem body without the front matter and the duplicated title heading.
export function loadProblem(slug) {
  if (!problemCache.has(slug)) {
    problemCache.set(slug, fetch(`${CONTENT}/coding/${slug}.md`)
      .then(res => {
        if (!res.ok) throw new Error(`Could not load this problem (HTTP ${res.status})`)
        return res.text()
      })
      .then(text => text
        .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
        .replace(/^\s*#\s+.*\r?\n/, '')
        .trim()))
  }
  return problemCache.get(slug)
}
