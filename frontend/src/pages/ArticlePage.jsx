import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, ExternalLink, Calendar, User, Newspaper, CheckCircle2, Circle } from 'lucide-react'
import { useArticleIndex, loadArticle, loadSummary, formatDate } from '../lib/articles'
import { useUserData, toggleRead, saveNote } from '../lib/userData'

function ArticlePage() {
  const { slug } = useParams()
  const index = useArticleIndex()
  const userData = useUserData()
  const [doc, setDoc] = useState(null)
  const [draft, setDraft] = useState('')
  const [noteStatus, setNoteStatus] = useState('')

  useEffect(() => {
    setDraft(userData.notes[slug] || '')
    setNoteStatus('')
  }, [slug])

  const articles = index.articles
  const position = useMemo(() => (articles || []).findIndex(a => a.slug === slug), [articles, slug])
  const entry = position >= 0 ? articles[position] : null
  const bySlug = useMemo(() => new Map((articles || []).map(a => [a.slug, a])), [articles])

  useEffect(() => {
    if (!articles) return
    if (!entry) return setDoc({ notFound: true })
    let alive = true
    setDoc(null)
    Promise.all([loadArticle(slug), entry.hasSummary ? loadSummary(slug) : Promise.resolve('')])
      .then(([article, summary]) => alive && setDoc({ body: article.body, summary }))
      .catch(err => alive && setDoc({ error: err.message }))
    return () => { alive = false }
  }, [articles, slug, entry])

  if (index.error) return <p className="text-red-400">{index.error}</p>
  if (!articles) return <p className="text-secondary">Loading article…</p>
  if (!entry || doc?.notFound) {
    return (
      <div className="space-y-4">
        <p className="text-secondary">Article not found.</p>
        <Link to="/" className="inline-flex items-center gap-1 text-foreground underline"><ArrowLeft className="h-4 w-4" /> Back to all articles</Link>
      </div>
    )
  }

  const newer = position > 0 ? articles[position - 1] : null
  const older = position < articles.length - 1 ? articles[position + 1] : null
  const similar = entry.similar.map(s => ({ ...bySlug.get(s.slug), match: s.match })).filter(s => s.slug)
  const rankedTopics = index.topics
    .map(t => ({ name: t.name, score: entry.topicScores?.[t.name] ?? 0 }))
    .sort((a, b) => b.score - a.score)

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0 space-y-8">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-secondary no-underline hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>

        <header className="space-y-4 border-b border-border pb-6">
          <span className="badge-accent inline-block">{entry.source}</span>
          <h1 className="text-4xl font-bold leading-tight">{entry.title}</h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-secondary">
            {entry.author && <span className="inline-flex items-center gap-1"><User className="h-4 w-4" />{entry.author}</span>}
            {entry.published && <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" />{formatDate(entry.published)}</span>}
            <span className="inline-flex items-center gap-1">{entry.readMinutes} min read</span>
            {entry.category && <span className="inline-flex items-center gap-1 uppercase tracking-wide"><Newspaper className="h-4 w-4" />{entry.category}</span>}
          </div>
          <a href={entry.url} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center gap-2 px-3 py-2 text-sm font-medium no-underline">
            View original on {entry.source} <ExternalLink className="h-4 w-4" />
          </a>
          <button
            onClick={() => toggleRead(slug)}
            aria-pressed={Boolean(userData.read[slug])}
            className="btn-secondary inline-flex items-center gap-2 px-3 py-2 text-sm font-medium"
          >
            {userData.read[slug] ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
            {userData.read[slug] ? 'Read' : 'Mark as read'}
          </button>
        </header>

        {doc?.error && <p className="text-red-400">{doc.error}</p>}
        {!doc && !doc?.error && <p className="text-secondary">Loading article…</p>}

        {doc?.summary && (
          <section className="card-dark space-y-3 p-6">
            <h2 className="text-lg font-semibold">AI summary</h2>
            <div className="article-body summary-body text-sm">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{doc.summary}</ReactMarkdown>
            </div>
          </section>
        )}

        {doc?.body && (
          <article className="article-body">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                a: ({ node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />,
                img: ({ node, src = '', ...props }) => <img {...props} src={/^(https?:|\/|data:)/.test(src) ? src : `content/articles/${src}`} loading="lazy" alt={props.alt || ''} />,
              }}
            >
              {doc.body}
            </ReactMarkdown>
          </article>
        )}

        <section className="card-dark space-y-3 p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">My notes</h2>
            {noteStatus && <span className="text-xs text-muted">{noteStatus}</span>}
          </div>
          <textarea
            value={draft}
            onChange={e => setDraft(e.target.value)}
            rows={5}
            placeholder="Add a note about this article…"
            className="input-dark w-full resize-y text-sm"
          />
          <div className="flex gap-2">
            <button
              onClick={() => { saveNote(slug, draft); setNoteStatus('Saved') }}
              className="btn-secondary px-3 py-1.5 text-sm"
            >
              Save note
            </button>
            {userData.notes[slug] && (
              <button
                onClick={() => { saveNote(slug, ''); setDraft(''); setNoteStatus('Deleted') }}
                className="px-3 py-1.5 text-sm text-muted hover:text-foreground"
              >
                Delete note
              </button>
            )}
          </div>
          <p className="text-xs text-muted">Notes and read status are saved in this browser only.</p>
        </section>

        <footer className="grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
          {newer ? (
            <Link to={`/article/${newer.slug}`} className="card-dark p-4 no-underline hover:border-foreground/40">
              <span className="text-xs uppercase tracking-wide text-muted">Newer</span>
              <span className="mt-1 block font-medium text-foreground">{newer.title}</span>
            </Link>
          ) : <span />}
          {older && (
            <Link to={`/article/${older.slug}`} className="card-dark p-4 text-right no-underline hover:border-foreground/40 sm:col-start-2">
              <span className="text-xs uppercase tracking-wide text-muted">Older</span>
              <span className="mt-1 block font-medium text-foreground">{older.title}</span>
            </Link>
          )}
        </footer>
      </div>

      <aside className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:self-start">
        <section className="card-dark space-y-4 p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Importance</h2>
            <span className="text-2xl font-bold tabular-nums">
              {entry.importance != null ? entry.importance.toFixed(1) : '—'}
              {entry.importance != null && <span className="text-sm font-normal text-muted"> / 10</span>}
            </span>
          </div>
          {rankedTopics.length > 0 && (
            <ul className="space-y-3">
              {rankedTopics.map(t => (
                <li key={t.name}>
                  <div className="mb-1 flex justify-between gap-2 text-xs">
                    <Link to={`/topic/${encodeURIComponent(t.name)}`} className="text-foreground no-underline hover:underline">{t.name}</Link>
                    <span className="tabular-nums text-muted">{entry.importance != null ? t.score.toFixed(1) : '—'}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full bg-foreground" style={{ width: `${t.score * 10}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
          {entry.importance == null && <p className="text-xs text-muted">Not rated yet.</p>}
        </section>

        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Similar articles</h2>
        {similar.length === 0 && <p className="text-sm text-muted">No similar articles found.</p>}
        {similar.map(s => (
          <Link key={s.slug} to={`/article/${s.slug}`} className="card-dark block p-4 no-underline hover:border-foreground/40">
            <span className="flex items-center justify-between gap-2 text-xs uppercase tracking-wide text-muted">
              <span>{s.source}</span>
              <span className="shrink-0 font-semibold normal-case text-foreground">{s.match}% match</span>
            </span>
            <span className="mt-1 block font-medium leading-snug text-foreground">{s.title}</span>
            {s.published && <span className="mt-2 block text-xs text-muted">{formatDate(s.published)}</span>}
          </Link>
        ))}
      </aside>
    </div>
  )
}

export default ArticlePage
