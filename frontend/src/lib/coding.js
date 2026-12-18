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

// Test cases and function or class signatures for the playground, from coding/tests.json.
let testsPromise
export function loadTests() {
  testsPromise ??= fetch(`${CONTENT}/coding-tests.json`)
    .then(res => (res.ok ? res.json() : {}))
    .catch(() => ({}))
  return testsPromise
}

// Starter code the playground shows for a problem, in the chosen language.
export function starterCode(spec, lang) {
  if (lang === 'python') {
    if (spec.cls) {
      const methods = Object.entries(spec.methods).map(([m, p]) => `    def ${m}(self${p.map(x => `, ${x}`).join('')}):\n        pass\n`).join('\n')
      return `class ${spec.cls}:\n    def __init__(self${spec.ctorParams.map(x => `, ${x}`).join('')}):\n        pass\n\n${methods}`
    }
    return `def ${spec.fn}(${spec.args.join(', ')}):\n    # Write your solution here\n    pass\n`
  }
  if (spec.cls) {
    const methods = Object.entries(spec.methods).map(([m, p]) => `  ${m}(${p.join(', ')}) {\n  }`).join('\n\n')
    return `class ${spec.cls} {\n  constructor(${spec.ctorParams.join(', ')}) {\n  }\n\n${methods}\n}\n`
  }
  return `function ${spec.fn}(${spec.args.join(', ')}) {\n  // Write your solution here\n}\n`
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
