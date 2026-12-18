import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { BookOpen, Network, Code2 } from 'lucide-react'
import ArticleList from './pages/ArticleList'
import ArticlePage from './pages/ArticlePage'
import TopicPage from './pages/TopicPage'
import GraphPage from './pages/GraphPage'
import CodingList from './pages/CodingList'
import CodingPage from './pages/CodingPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <header className="sticky top-0 z-50 border-b border-border bg-background">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link to="/" className="flex items-center gap-2 text-foreground no-underline">
              <BookOpen className="h-5 w-5" />
              <span className="font-semibold tracking-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Articles Collector
              </span>
            </Link>
            <nav className="flex items-center gap-5">
              <Link to="/coding" className="flex items-center gap-2 text-sm text-secondary no-underline hover:text-foreground">
                <Code2 className="h-4 w-4" /> Coding
              </Link>
              <Link to="/graph" className="flex items-center gap-2 text-sm text-secondary no-underline hover:text-foreground">
                <Network className="h-4 w-4" /> Graph
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">
          <Routes>
            <Route path="/" element={<ArticleList />} />
            <Route path="/article/:slug" element={<ArticlePage />} />
            <Route path="/topic/:name" element={<TopicPage />} />
            <Route path="/graph" element={<GraphPage />} />
            <Route path="/coding" element={<CodingList />} />
            <Route path="/coding/:slug" element={<CodingPage />} />
            <Route path="*" element={<p className="text-muted">Page not found. <Link to="/" className="text-foreground underline">Back to all articles</Link></p>} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
