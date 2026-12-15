import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ExternalLink, ArrowRight } from 'lucide-react'
import { useArticleIndex, formatDate } from '../lib/articles'

function ArticleList() {
  const { articles, error } = useArticleIndex()
  const [query, setQuery] = useState('')
  const [source, setSource] = useState('all')

  const sources = useMemo(() => {
    const counts = {}
    ;(articles || []).forEach(a => { counts[a.sourceId] = { id: a.sourceId, name: a.source, count: (counts[a.sourceId]?.count || 0) + 1 } })
    return Object.values(counts).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
  }, [articles])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (articles || []).filter(a =>
      (source === 'all' || a.sourceId === source) &&
      (!q || a.title.toLowerCase().includes(q) || a.source.toLowerCase().includes(q) || a.author.toLowerCase().includes(q))
    )
  }, [articles, query, source])

  if (error) return <p className="text-red-400">{error}</p>
  if (!articles) return <p className="text-secondary">Loading articles…</p>

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-4xl font-bold">All Articles</h1>
        <p className="text-secondary">
          {articles.length} articles collected from {sources.length} sources.
        </p>
      </section>

      <section className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by title, source or author..."
            className="input-dark w-full py-2.5 pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[{ id: 'all', name: 'All sources', count: articles.length }, ...sources].map(s => (
            <button
              key={s.id}
              onClick={() => setSource(s.id)}
              className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
                source === s.id
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-background text-foreground hover:bg-secondary'
              }`}
            >
              {s.name} <span className="opacity-60">{s.count}</span>
            </button>
          ))}
        </div>
      </section>

      <p className="text-sm text-muted">Showing {filtered.length} of {articles.length}</p>

      {filtered.length === 0 ? (
        <div className="card-dark p-10 text-center text-secondary">No articles match your search.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map(a => (
            <article key={a.slug} className="card-dark flex flex-col p-5 transition-colors hover:border-foreground/40">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-secondary">
                <span className="badge-accent">{a.source}</span>
                {a.category && <span className="uppercase tracking-wide">{a.category}</span>}
                <span className="ml-auto">{formatDate(a.published)}</span>
              </div>
              <h2 className="mb-2 text-xl font-semibold leading-snug">
                <Link to={`/article/${a.slug}`} className="text-foreground no-underline hover:underline">{a.title}</Link>
              </h2>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-secondary">{a.excerpt}</p>
              <div className="flex items-center justify-between border-t border-border pt-3 text-sm">
                <Link to={`/article/${a.slug}`} className="inline-flex items-center gap-1 font-medium text-foreground no-underline hover:underline">
                  Read article <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={a.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-secondary no-underline hover:text-foreground">
                  Original <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default ArticleList
