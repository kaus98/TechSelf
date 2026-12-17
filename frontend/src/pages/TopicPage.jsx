import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useArticleIndex, formatDate } from '../lib/articles'
import { ImportanceBadge } from './ArticleList'

function TopicPage() {
  const { name } = useParams()
  const topicName = decodeURIComponent(name)
  const { articles, topics, error } = useArticleIndex()

  if (error) return <p className="text-red-400">{error}</p>
  if (!articles) return <p className="text-secondary">Loading topic…</p>

  const topic = topics.find(t => t.name === topicName)
  if (!topic) {
    return (
      <div className="space-y-4">
        <p className="text-secondary">Topic not found.</p>
        <Link to="/" className="inline-flex items-center gap-1 text-foreground underline"><ArrowLeft className="h-4 w-4" /> Back to all articles</Link>
      </div>
    )
  }

  const items = articles
    .filter(a => (a.topicScores?.[topicName] ?? 0) > 0)
    .sort((a, b) => (b.topicScores[topicName]) - (a.topicScores[topicName]))

  return (
    <div className="space-y-8">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-secondary no-underline hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All articles
      </Link>

      <header className="space-y-2 border-b border-border pb-6">
        <p className="text-xs uppercase tracking-wide text-muted">Topic</p>
        <h1 className="text-4xl font-bold">{topic.name}</h1>
        <p className="text-secondary">{topic.description}</p>
        <p className="text-sm text-muted">{items.length} articles, ranked by how central they are to this topic</p>
      </header>

      <div className="card-dark divide-y divide-border overflow-hidden">
        {items.map(a => (
          <div key={a.slug} className="flex items-center gap-4 px-4 py-3 text-sm">
            <span className="hidden w-24 shrink-0 text-muted sm:block">{formatDate(a.published)}</span>
            <span className="badge-accent hidden shrink-0 md:inline-block">{a.source}</span>
            <Link to={`/article/${a.slug}`} className="min-w-0 flex-1 truncate font-medium text-foreground no-underline hover:underline">
              {a.title}
            </Link>
            <ImportanceBadge value={a.topicScores[topicName]} label={topicName} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default TopicPage
