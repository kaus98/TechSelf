import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ExternalLink, ArrowRight, LayoutGrid, List, ChevronLeft, ChevronRight, CheckCircle2, Circle } from 'lucide-react'
import { useArticleIndex, formatDate } from '../lib/articles'
import { useUserData, toggleRead } from '../lib/userData'

const VIEWS = [
  { id: 'cards', label: 'Cards', Icon: LayoutGrid },
  { id: 'list', label: 'List', Icon: List },
]
const SORTS = [
  { id: 'newest', label: 'Newest' },
  { id: 'importance', label: 'Importance' },
]
const PAGE_SIZE = 20
const KINDS = [
  { id: 'all', label: 'All' },
  { id: 'blogs', label: 'Blogs' },
  { id: 'papers', label: 'Research papers' },
]

const byImportance = (a, b) => (b.importance ?? -1) - (a.importance ?? -1)

export function ImportanceBadge({ value, label = 'Importance' }) {
  const text = value == null ? '—' : value.toFixed(1)
  return (
    <span
      title={value == null ? 'Not rated yet' : `${label} ${text} / 10`}
      className="inline-flex shrink-0 items-center rounded-md border border-border px-2 py-0.5 text-xs font-semibold tabular-nums text-foreground"
    >
      {text}{value != null && <span className="ml-0.5 font-normal text-muted">/10</span>}
    </span>
  )
}

function ReadToggle({ isRead, onToggle }) {
  const Icon = isRead ? CheckCircle2 : Circle
  return (
    <button
      onClick={onToggle}
      aria-pressed={isRead}
      title={isRead ? 'Mark as unread' : 'Mark as read'}
      className={`shrink-0 ${isRead ? 'text-foreground' : 'text-muted hover:text-foreground'}`}
    >
      <Icon className="h-4 w-4" />
    </button>
  )
}

function ArticleRows({ items, scoreOf, label, userData }) {
  return (
    <div className="card-dark divide-y divide-border overflow-hidden">
      {items.map(a => {
        const isRead = Boolean(userData.read[a.slug])
        return (
          <div key={a.slug} className="flex items-center gap-4 px-4 py-3 text-sm">
            <ReadToggle isRead={isRead} onToggle={() => toggleRead(a.slug)} />
            <span className="hidden w-24 shrink-0 text-muted sm:block">{formatDate(a.published)}</span>
            <span className="badge-accent hidden shrink-0 md:inline-block">{a.source}</span>
            <Link
              to={`/article/${a.slug}`}
              className={`min-w-0 flex-1 truncate font-medium no-underline hover:underline ${isRead ? 'text-muted' : 'text-foreground'}`}
            >
              {a.title}
            </Link>
            {userData.notes[a.slug] && <span className="shrink-0 text-xs text-muted">Note</span>}
            <ImportanceBadge value={scoreOf(a)} label={label} />
            <a href={a.url} target="_blank" rel="noopener noreferrer" aria-label="Open original" className="shrink-0 text-secondary no-underline hover:text-foreground">
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )
      })}
    </div>
  )
}

function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null
  return (
    <nav className="flex items-center justify-center gap-3 pt-2 text-sm" aria-label="Pagination">
      <button onClick={() => onChange(page - 1)} disabled={page === 1} className="btn-secondary inline-flex items-center gap-1 px-3 py-1.5 disabled:opacity-40">
        <ChevronLeft className="h-4 w-4" /> Previous
      </button>
      <span className="text-secondary">Page {page} of {pageCount}</span>
      <button onClick={() => onChange(page + 1)} disabled={page === pageCount} className="btn-secondary inline-flex items-center gap-1 px-3 py-1.5 disabled:opacity-40">
        Next <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  )
}

function ArticleList() {
  const { articles, topics, error } = useArticleIndex()
  const userData = useUserData()
  const [query, setQuery] = useState('')
  const [source, setSource] = useState('all')
  const [topic, setTopic] = useState('all')
  const [sort, setSort] = useState('newest')
  const [hideRead, setHideRead] = useState(false)
  const [kind, setKind] = useState('all')
  const [page, setPage] = useState(1)
  const [view, setView] = useState(() => (typeof localStorage !== 'undefined' && localStorage.getItem('articleView')) || 'cards')

  function changeView(id) {
    setView(id)
    localStorage.setItem('articleView', id)
  }

  function changePage(next) {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetPage(setter) {
    return value => { setter(value); setPage(1) }
  }

  const kindArticles = useMemo(
    () => (articles || []).filter(a => kind === 'all' || (kind === 'papers') === (a.category === 'paper')),
    [articles, kind]
  )

  const sources = useMemo(() => {
    const counts = {}
    kindArticles.forEach(a => { counts[a.sourceId] = { id: a.sourceId, name: a.source, count: (counts[a.sourceId]?.count || 0) + 1 } })
    return Object.values(counts).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
  }, [kindArticles])

  const topicChips = useMemo(() => [
    { id: 'all', name: 'All topics', count: kindArticles.length },
    ...topics
      .map(t => ({ id: t.name, name: t.name, count: kindArticles.filter(a => (a.topicScores?.[t.name] ?? 0) > 0).length }))
      .filter(t => t.count > 0),
  ], [topics, kindArticles])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = (articles || []).filter(a =>
      (source === 'all' || a.sourceId === source) &&
      (topic === 'all' || (a.topicScores?.[topic] ?? 0) > 0) &&
      (kind === 'all' || (kind === 'papers') === (a.category === 'paper')) &&
      (!hideRead || !userData.read[a.slug]) &&
      (!q || a.title.toLowerCase().includes(q) || a.source.toLowerCase().includes(q) || a.author.toLowerCase().includes(q))
    )
    if (topic !== 'all') {
      return [...list].sort((a, b) => (b.topicScores?.[topic] ?? 0) - (a.topicScores?.[topic] ?? 0) || byImportance(a, b))
    }
    return sort === 'importance' ? [...list].sort(byImportance) : list
  }, [articles, query, source, topic, sort, hideRead, kind, userData])

  const topPicks = useMemo(
    () => (articles || []).filter(a => a.importance != null).sort(byImportance).slice(0, 5),
    [articles]
  )

  if (error) return <p className="text-red-400">{error}</p>
  if (!articles) return <p className="text-secondary">Loading articles…</p>

  const readCount = articles.filter(a => userData.read[a.slug]).length
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, pageCount)
  const first = filtered.length ? (current - 1) * PAGE_SIZE + 1 : 0
  const last = Math.min(current * PAGE_SIZE, filtered.length)
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const scoreOf = topic === 'all' ? a => a.importance : a => a.topicScores?.[topic] ?? null
  const scoreLabel = topic === 'all' ? 'Importance' : topic
  const showTopPicks = page === 1 && !query && source === 'all' && topic === 'all' && kind === 'all' && !hideRead
  const kindCount = {
    all: articles.length,
    blogs: articles.filter(a => a.category !== 'paper').length,
    papers: articles.filter(a => a.category === 'paper').length,
  }

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-4xl font-bold">All Articles</h1>
        <p className="text-secondary">
          {articles.length} articles collected from {sources.length} sources · {readCount} read
        </p>
      </section>

      {showTopPicks && (
        <section className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Most important</h2>
          <ArticleRows items={topPicks} scoreOf={a => a.importance} label="Importance" userData={userData} />
        </section>
      )}

      <section className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={e => resetPage(setQuery)(e.target.value)}
            placeholder="Search by title, source or author..."
            className="input-dark w-full !py-2.5 !pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {KINDS.map(k => (
            <button
              key={k.id}
              onClick={() => { setKind(k.id); setSource('all'); setTopic('all'); setPage(1) }}
              aria-pressed={kind === k.id}
              className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
                kind === k.id
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-background text-foreground hover:bg-secondary'
              }`}
            >
              {k.label} <span className="opacity-60">{kindCount[k.id]}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {[{ id: 'all', name: 'All sources', count: kindArticles.length }, ...sources].map(s => (
            <button
              key={s.id}
              onClick={() => resetPage(setSource)(s.id)}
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

        <div className="flex flex-wrap gap-2">
          {topicChips.map(t => {
            const id = t.id
            return (
              <button
                key={id}
                onClick={() => resetPage(setTopic)(id)}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                  topic === id
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-background text-foreground hover:bg-secondary'
                }`}
              >
                {t.name} <span className="opacity-60">{t.count}</span>
              </button>
            )
          })}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">Showing {first}–{last} of {filtered.length}</p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => resetPage(setHideRead)(!hideRead)}
            aria-pressed={hideRead}
            className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
              hideRead ? 'border-foreground bg-foreground text-background' : 'border-border bg-background text-foreground hover:bg-secondary'
            }`}
          >
            Hide read
          </button>
          {topic === 'all' && (
            <select
              value={sort}
              onChange={e => resetPage(setSort)(e.target.value)}
              aria-label="Sort articles"
              className="input-dark !py-1.5 text-sm"
            >
              {SORTS.map(s => <option key={s.id} value={s.id}>Sort: {s.label}</option>)}
            </select>
          )}
          <div className="inline-flex overflow-hidden rounded-md border border-border">
            {VIEWS.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => changeView(id)}
                aria-pressed={view === id}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm transition-colors ${
                  view === id ? 'bg-foreground text-background' : 'bg-background text-foreground hover:bg-secondary'
                }`}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card-dark p-10 text-center text-secondary">No articles match your filters.</div>
      ) : view === 'list' ? (
        <ArticleRows items={visible} scoreOf={scoreOf} label={scoreLabel} userData={userData} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visible.map(a => {
            const isRead = Boolean(userData.read[a.slug])
            return (
              <article key={a.slug} className="card-dark flex flex-col p-5 transition-colors hover:border-foreground/40">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-secondary">
                  <span className="badge-accent">{a.source}</span>
                  <ImportanceBadge value={scoreOf(a)} label={scoreLabel} />
                  {a.category && <span className="uppercase tracking-wide">{a.category}</span>}
                  <span className="ml-auto">{a.readMinutes} min read · {formatDate(a.published)}</span>
                </div>
                <h2 className="mb-2 text-xl font-semibold leading-snug">
                  <Link to={`/article/${a.slug}`} className={`no-underline hover:underline ${isRead ? 'text-muted' : 'text-foreground'}`}>{a.title}</Link>
                </h2>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-secondary">{a.excerpt}</p>
                <div className="flex items-center justify-between border-t border-border pt-3 text-sm">
                  <Link to={`/article/${a.slug}`} className="inline-flex items-center gap-1 font-medium text-foreground no-underline hover:underline">
                    Read article <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleRead(a.slug)}
                      aria-pressed={isRead}
                      className={`inline-flex items-center gap-1 text-sm ${isRead ? 'text-foreground' : 'text-secondary hover:text-foreground'}`}
                    >
                      {isRead ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                      {isRead ? 'Read' : 'Mark as read'}
                    </button>
                    <a href={a.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-secondary no-underline hover:text-foreground">
                      Original <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <Pagination page={current} pageCount={pageCount} onChange={changePage} />
    </div>
  )
}

export default ArticleList
