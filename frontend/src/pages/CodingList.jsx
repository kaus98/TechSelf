import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ArrowRight } from 'lucide-react'
import { useCodingIndex } from '../lib/coding'

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']
const IMPORTANCE = ['High', 'Medium', 'Low']

function Chips({ options, value, onChange, rounded = 'rounded-md', labelFor = o => o }) {
  return options.map(o => (
    <button
      key={o}
      onClick={() => onChange(o)}
      className={`${rounded} border px-3 py-1.5 text-sm transition-colors ${
        value === o ? 'border-foreground bg-foreground text-background' : 'border-border bg-background text-foreground hover:bg-secondary'
      }`}
    >
      {labelFor(o)}
    </button>
  ))
}

function CodingList() {
  const { problems, error } = useCodingIndex()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const [importance, setImportance] = useState('all')
  const [company, setCompany] = useState('all')

  const categories = useMemo(() => [...new Set((problems || []).map(p => p.category))].sort(), [problems])
  const companies = useMemo(
    () => [...new Set((problems || []).flatMap(p => p.companies))].sort(),
    [problems]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (problems || []).filter(p =>
      (category === 'all' || p.category === category) &&
      (difficulty === 'all' || p.difficulty === difficulty) &&
      (importance === 'all' || p.importance === importance) &&
      (company === 'all' || p.companies.includes(company)) &&
      (!q || p.title.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q)))
    )
  }, [problems, query, category, difficulty, importance, company])

  if (error) return <p className="text-red-400">{error}</p>
  if (!problems) return <p className="text-secondary">Loading problems…</p>

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-4xl font-bold">Coding</h1>
        <p className="text-secondary">
          {problems.length} common interview problems. Each one shows a brute-force solution, an optimized solution, the explanation,
          pseudocode and complexity, with the companies it is often asked by and how important it is.
        </p>
      </section>

      <section className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by problem or topic..."
            className="input-dark w-full !py-2.5 !pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Chips options={['all', ...categories]} value={category} onChange={setCategory}
            labelFor={c => (c === 'all' ? 'All categories' : c)} />
        </div>

        <div className="flex flex-wrap gap-2">
          <Chips options={['all', ...IMPORTANCE]} value={importance} onChange={setImportance} rounded="rounded-full"
            labelFor={i => (i === 'all' ? 'Any importance' : `${i} importance`)} />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Chips options={['all', ...DIFFICULTIES]} value={difficulty} onChange={setDifficulty} rounded="rounded-full"
            labelFor={d => (d === 'all' ? 'Any difficulty' : d)} />
          <select
            value={company}
            onChange={e => setCompany(e.target.value)}
            aria-label="Filter by company"
            className="input-dark !py-1.5 text-sm"
          >
            <option value="all">All companies</option>
            {companies.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </section>

      <p className="text-sm text-muted">Showing {filtered.length} of {problems.length}</p>

      {filtered.length === 0 ? (
        <div className="card-dark p-10 text-center text-secondary">No problems match your filters.</div>
      ) : (
        <div className="card-dark divide-y divide-border overflow-hidden">
          {filtered.map(p => (
            <div key={p.slug} className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
              <span className="w-16 shrink-0 text-muted">{p.difficulty}</span>
              <span className="shrink-0 rounded-md border border-border px-2 py-0.5 text-xs font-semibold text-foreground">{p.importance || '—'}</span>
              <span className="badge-accent shrink-0">{p.category}</span>
              <Link to={`/coding/${p.slug}`} className="min-w-0 flex-1 font-medium text-foreground no-underline hover:underline">
                {p.title}
              </Link>
              <span className="hidden max-w-xs truncate text-xs text-muted lg:block">{p.companies.join(' · ')}</span>
              <Link to={`/coding/${p.slug}`} className="inline-flex shrink-0 items-center gap-1 text-foreground no-underline hover:underline">
                Open <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CodingList
