import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft } from 'lucide-react'
import { useCodingIndex, loadProblem } from '../lib/coding'
import CodingPlayground from '../components/CodingPlayground'

const LANG_LABELS = { JavaScript: 'javascript', Python: 'python' }

function CodingPage() {
  const { slug } = useParams()
  const { problems, error } = useCodingIndex()
  const [body, setBody] = useState(null)
  const [bodyError, setBodyError] = useState('')
  const [hiddenLangs, setHiddenLangs] = useState({ javascript: true, python: true })
  const toggleLang = lang => setHiddenLangs(h => ({ ...h, [lang]: !h[lang] }))

  const markdownComponents = {
    pre: ({ node, children, ...props }) => {
      const child = Array.isArray(children) ? children[0] : children
      const match = /language-(\w+)/.exec([].concat(child?.props?.className || []).join(' '))
      if (match && hiddenLangs[match[1]]) return null
      return <pre {...props}>{children}</pre>
    },
    p: ({ node, children, ...props }) => {
      const strong = node?.children?.length === 1 && node.children[0].tagName === 'strong' ? node.children[0].children?.[0]?.value : null
      const lang = LANG_LABELS[strong]
      if (lang && hiddenLangs[lang]) return null
      return <p {...props}>{children}</p>
    },
  }

  const position = useMemo(() => (problems || []).findIndex(p => p.slug === slug), [problems, slug])
  const problem = position >= 0 ? problems[position] : null

  useEffect(() => {
    if (!problem) return
    let alive = true
    setBody(null)
    setBodyError('')
    loadProblem(slug)
      .then(text => alive && setBody(text))
      .catch(err => alive && setBodyError(err.message))
    return () => { alive = false }
  }, [slug, problem])

  if (error) return <p className="text-red-400">{error}</p>
  if (!problems) return <p className="text-secondary">Loading problem…</p>
  if (!problem) {
    return (
      <div className="space-y-4">
        <p className="text-secondary">Problem not found.</p>
        <Link to="/coding" className="inline-flex items-center gap-1 text-foreground underline"><ArrowLeft className="h-4 w-4" /> Back to coding problems</Link>
      </div>
    )
  }

  const prev = position > 0 ? problems[position - 1] : null
  const next = position < problems.length - 1 ? problems[position + 1] : null

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <Link to="/coding" className="inline-flex items-center gap-1 text-sm text-secondary no-underline hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All coding problems
      </Link>

      <header className="space-y-4 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-secondary">
          <span className="badge-accent">{problem.category}</span>
          <span>{problem.difficulty}</span>
          {problem.importance && <span className="rounded-md border border-border px-2 py-0.5 text-xs font-semibold text-foreground">{problem.importance} importance</span>}
          {problem.tags.map(t => <span key={t} className="text-xs text-muted">#{t}</span>)}
        </div>
        {problem.companies.length > 0 && (
          <p className="text-sm text-secondary">Often asked at: {problem.companies.join(', ')}</p>
        )}
        <h1 className="text-4xl font-bold leading-tight">{problem.title}</h1>
      </header>

      {bodyError && <p className="text-red-400">{bodyError}</p>}
      {!body && !bodyError && <p className="text-secondary">Loading solution…</p>}

      {body && body.includes('**JavaScript**') && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-secondary">Show code:</span>
          {Object.entries(LANG_LABELS).map(([label, lang]) => (
            <button
              key={lang}
              onClick={() => toggleLang(lang)}
              aria-pressed={!hiddenLangs[lang]}
              className={`rounded-md border px-3 py-1.5 transition-colors ${
                hiddenLangs[lang] ? 'border-border bg-background text-muted hover:bg-secondary' : 'border-foreground bg-foreground text-background'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {body && (
        <article className="article-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{body}</ReactMarkdown>
        </article>
      )}

      <CodingPlayground slug={slug} />

      <footer className="grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
        {prev ? (
          <Link to={`/coding/${prev.slug}`} className="card-dark p-4 no-underline hover:border-foreground/40">
            <span className="text-xs uppercase tracking-wide text-muted">Previous</span>
            <span className="mt-1 block font-medium text-foreground">{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link to={`/coding/${next.slug}`} className="card-dark p-4 text-right no-underline hover:border-foreground/40 sm:col-start-2">
            <span className="text-xs uppercase tracking-wide text-muted">Next</span>
            <span className="mt-1 block font-medium text-foreground">{next.title}</span>
          </Link>
        )}
      </footer>
    </div>
  )
}

export default CodingPage
