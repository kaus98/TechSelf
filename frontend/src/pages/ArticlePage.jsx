import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, ExternalLink, Calendar, User, Newspaper } from 'lucide-react'
import { ARTICLES, findArticle, formatDate, similarArticles } from '../lib/articles'

function ArticlePage() {
  const { slug } = useParams()
  const article = findArticle(slug)

  if (!article) {
    return (
      <div className="space-y-4">
        <p className="text-secondary">Article not found.</p>
        <Link to="/" className="inline-flex items-center gap-1 text-foreground underline"><ArrowLeft className="h-4 w-4" /> Back to all articles</Link>
      </div>
    )
  }

  const index = ARTICLES.indexOf(article)
  const newer = index > 0 ? ARTICLES[index - 1] : null
  const older = index < ARTICLES.length - 1 ? ARTICLES[index + 1] : null
  const similar = similarArticles(article.slug)

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0 space-y-8">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-secondary no-underline hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>

        <header className="space-y-4 border-b border-border pb-6">
          <span className="badge-accent inline-block">{article.source}</span>
          <h1 className="text-4xl font-bold leading-tight">{article.title}</h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-secondary">
            {article.author && <span className="inline-flex items-center gap-1"><User className="h-4 w-4" />{article.author}</span>}
            {article.published && <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" />{formatDate(article.published)}</span>}
            {article.category && <span className="inline-flex items-center gap-1 uppercase tracking-wide"><Newspaper className="h-4 w-4" />{article.category}</span>}
          </div>
          <a href={article.url} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center gap-2 px-3 py-2 text-sm font-medium no-underline">
            View original on {article.source} <ExternalLink className="h-4 w-4" />
          </a>
        </header>

        {article.summary && (
          <section className="card-dark space-y-3 p-6">
            <h2 className="text-lg font-semibold">AI summary</h2>
            <div className="article-body text-sm">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.summary}</ReactMarkdown>
            </div>
          </section>
        )}

        <article className="article-body">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />,
              img: ({ node, ...props }) => <img {...props} loading="lazy" alt={props.alt || ''} />,
            }}
          >
            {article.body}
          </ReactMarkdown>
        </article>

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
