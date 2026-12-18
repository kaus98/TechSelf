import { useEffect, useState } from 'react'
import { Play, RotateCcw, Check, X } from 'lucide-react'
import { loadTests, starterCode } from '../lib/coding'
import { runCode } from '../lib/playground'

const LANGUAGES = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'python', label: 'Python' },
]

const fmt = v => (v === undefined ? 'undefined' : JSON.stringify(v))

function CodingPlayground({ slug }) {
  const [spec, setSpec] = useState(undefined)
  const [lang, setLang] = useState('javascript')
  const [codes, setCodes] = useState({})
  const [running, setRunning] = useState(false)
  const [status, setStatus] = useState('')
  const [result, setResult] = useState(null)

  useEffect(() => {
    let alive = true
    setSpec(undefined)
    setResult(null)
    loadTests().then(all => {
      if (!alive) return
      const s = all[slug] || null
      setSpec(s)
      setCodes(s ? { javascript: starterCode(s, 'javascript'), python: starterCode(s, 'python') } : {})
    })
    return () => { alive = false }
  }, [slug])

  if (spec === undefined) return null
  if (!spec) {
    return (
      <section className="card-dark space-y-2 p-6">
        <h2 className="text-lg font-semibold">Playground</h2>
        <p className="text-secondary">No test cases for this problem yet.</p>
      </section>
    )
  }

  const code = codes[lang] ?? ''
  const setCode = value => setCodes(c => ({ ...c, [lang]: value }))
  const passed = result?.results ? result.results.filter(r => r.pass).length : 0
  const total = result?.results?.length ?? 0
  const totalMs = result?.results ? result.results.reduce((sum, r) => sum + r.ms, 0) : 0

  async function run() {
    setRunning(true)
    setResult(null)
    setStatus('')
    const out = await runCode({
      lang,
      code,
      spec,
      onStatus: s => setStatus(s === 'loading' ? 'Loading the Python runtime (first run only)…' : ''),
    })
    setResult(out)
    setStatus('')
    setRunning(false)
  }

  function onKeyDown(e) {
    if (e.key !== 'Tab') return
    e.preventDefault()
    const t = e.target
    const start = t.selectionStart
    setCode(t.value.slice(0, start) + '  ' + t.value.slice(t.selectionEnd))
    requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = start + 2 })
  }

  return (
    <section className="card-dark space-y-4 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Playground</h2>
        <div className="flex gap-2">
          {LANGUAGES.map(l => (
            <button
              key={l.id}
              onClick={() => { setLang(l.id); setResult(null) }}
              aria-pressed={lang === l.id}
              className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
                lang === l.id ? 'border-foreground bg-foreground text-background' : 'border-border bg-background text-foreground hover:bg-secondary'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted">
        Write a top-level {spec.cls ? `class ${spec.cls}` : `function ${spec.fn}`}. The code runs in your browser; nothing is sent to a server.
      </p>

      <textarea
        value={code}
        onChange={e => setCode(e.target.value)}
        onKeyDown={onKeyDown}
        spellCheck={false}
        rows={16}
        aria-label="Code editor"
        className="input-dark w-full font-mono text-sm leading-relaxed"
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={run}
          disabled={running}
          className="inline-flex items-center gap-2 rounded-md border border-foreground bg-foreground px-4 py-2 text-sm font-medium text-background disabled:opacity-50"
        >
          <Play className="h-4 w-4" /> {running ? 'Running…' : 'Run tests'}
        </button>
        <button
          onClick={() => setCode(starterCode(spec, lang))}
          disabled={running}
          className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-foreground hover:bg-secondary disabled:opacity-50"
        >
          <RotateCcw className="h-4 w-4" /> Reset code
        </button>
        {status && <span className="text-sm text-muted">{status}</span>}
      </div>

      {result?.error && (
        <div className="rounded-md border border-red-400/40 p-4 text-sm text-red-400">
          <p className="font-semibold">Could not run this code</p>
          <p className="mt-1 font-mono">{result.error}</p>
          {result.logs && <pre className="mt-2 whitespace-pre-wrap text-muted">{result.logs}</pre>}
        </div>
      )}

      {result?.results && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <span className={passed === total ? 'font-semibold text-foreground' : 'font-semibold text-red-400'}>
              {passed} / {total} tests passed
            </span>
            <span className="text-secondary">Total time: {totalMs.toFixed(3)} ms</span>
          </div>
          <ul className="divide-y divide-border rounded-md border border-border">
            {result.results.map((r, i) => (
              <li key={i} className="space-y-2 px-4 py-3 text-sm">
                <div className="flex flex-wrap items-center gap-3">
                  {r.pass ? <Check className="h-4 w-4 text-foreground" /> : <X className="h-4 w-4 text-red-400" />}
                  <span className="font-medium">Test {i + 1}</span>
                  <span className="text-muted">{r.ms.toFixed(3)} ms</span>
                  <span className={r.pass ? 'text-foreground' : 'text-red-400'}>{r.pass ? 'Passed' : 'Failed'}</span>
                </div>
                <div className="grid gap-1 pl-7 font-mono text-xs text-secondary">
                  <span>input: {fmt(r.input)}</span>
                  <span>expected: {fmt(r.expected)}</span>
                  <span>got: {r.error ? r.error : fmt(r.got)}</span>
                </div>
              </li>
            ))}
          </ul>
          {result.logs && <pre className="whitespace-pre-wrap rounded-md border border-border p-3 font-mono text-xs text-muted">{result.logs}</pre>}
        </div>
      )}
    </section>
  )
}

export default CodingPlayground
