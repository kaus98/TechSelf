import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadGraph } from '../lib/articles'

const REPEL = 21
const LINK_LEN = 50
const LINK_K = 0.05
const GRAVITY = 0.05
const DAMP = 0.6
const MIN_ALPHA = 0.005
const MIN_LINK = 10
const MAX_LINK = 60

function buildSim({ nodes, edges }) {
  const n = nodes.length
  const index = new Map(nodes.map((node, i) => [node.id, i]))
  const x = new Float64Array(n), y = new Float64Array(n), vx = new Float64Array(n), vy = new Float64Array(n)
  nodes.forEach((_, i) => {
    const r = 12 * Math.sqrt(i), a = i * 2.39996
    x[i] = r * Math.cos(a)
    y[i] = r * Math.sin(a)
  })
  const links = [], adj = Array.from({ length: n }, () => [])
  for (const e of edges) {
    const a = index.get(e.source), b = index.get(e.target)
    if (a === undefined || b === undefined) continue
    adj[a].push(links.length)
    adj[b].push(links.length)
    links.push({ a, b, w: e.weight })
  }
  return { nodes, x, y, vx, vy, links, adj, alpha: 1 }
}

// One force-directed step: all nodes repel, linked nodes attract, a weak pull keeps the cloud centred.
function tick(s) {
  const { x, y, vx, vy, links } = s, n = x.length, a = s.alpha
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const dx = x[i] - x[j], dy = y[i] - y[j]
      const f = REPEL * a / (dx * dx + dy * dy + 0.01)
      vx[i] += dx * f; vy[i] += dy * f
      vx[j] -= dx * f; vy[j] -= dy * f
    }
  }
  for (const { a: i, b: j } of links) {
    const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.sqrt(dx * dx + dy * dy) || 0.01
    const f = (d - LINK_LEN) * LINK_K * a / d
    vx[i] += dx * f; vy[i] += dy * f
    vx[j] -= dx * f; vy[j] -= dy * f
  }
  for (let i = 0; i < n; i++) {
    vx[i] = (vx[i] - x[i] * GRAVITY * a) * DAMP
    vy[i] = (vy[i] - y[i] * GRAVITY * a) * DAMP
    x[i] += vx[i]; y[i] += vy[i]
  }
  s.alpha *= 0.985
}

const radius = (s, i) => 2.5 + Math.sqrt(s.adj[i].length) * 1.3
const label = title => (title.length > 70 ? title.slice(0, 68) + '…' : title)

function GraphPage() {
  const navigate = useNavigate()
  const canvasRef = useRef(null)
  const sim = useRef(null)
  const view = useRef({ k: 1, tx: 0, ty: 0 })
  const hover = useRef({ i: -1, nbrs: new Set() })
  const drag = useRef(null)
  const minRef = useRef(MIN_LINK)
  const [graph, setGraph] = useState(null)
  const [error, setError] = useState('')
  const [minWeight, setMinWeight] = useState(MIN_LINK)
  const linkCount = useMemo(() => (graph ? graph.edges.filter(e => e.weight >= minWeight).length : 0), [graph, minWeight])

  const fit = () => {
    const c = canvasRef.current, s = sim.current
    if (!c || !s || !s.nodes.length) return
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity
    for (let i = 0; i < s.nodes.length; i++) {
      x0 = Math.min(x0, s.x[i]); x1 = Math.max(x1, s.x[i])
      y0 = Math.min(y0, s.y[i]); y1 = Math.max(y1, s.y[i])
    }
    const W = c.clientWidth, H = c.clientHeight
    const k = Math.min(W / (x1 - x0 + 40), H / (y1 - y0 + 40))
    view.current = { k, tx: W / 2 - (x0 + x1) / 2 * k, ty: H / 2 - (y0 + y1) / 2 * k }
  }

  const draw = () => {
    const c = canvasRef.current, s = sim.current
    if (!c || !s) return
    const ctx = c.getContext('2d'), dpr = window.devicePixelRatio || 1
    const { k, tx, ty } = view.current, min = minRef.current
    const { i: h, nbrs } = hover.current
    const X = i => s.x[i] * k + tx, Y = i => s.y[i] * k + ty
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, c.clientWidth, c.clientHeight)

    for (const l of s.links) {
      if (l.w < min) continue
      const touching = l.a === h || l.b === h
      ctx.strokeStyle = h < 0 ? 'rgba(0,0,0,0.12)' : touching ? 'rgba(0,0,0,0.55)' : 'rgba(0,0,0,0.03)'
      ctx.beginPath()
      ctx.moveTo(X(l.a), Y(l.a))
      ctx.lineTo(X(l.b), Y(l.b))
      ctx.stroke()
    }

    const n = s.nodes.length
    for (let i = 0; i < n; i++) {
      const lit = i === h || nbrs.has(i)
      ctx.beginPath()
      ctx.arc(X(i), Y(i), radius(s, i), 0, Math.PI * 2)
      ctx.fillStyle = lit ? 'hsl(0 0% 4%)' : h >= 0 ? 'rgba(0,0,0,0.15)' : 'hsl(0 0% 40%)'
      ctx.fill()
    }

    ctx.font = '12px Inter, ui-sans-serif, system-ui, sans-serif'
    ctx.textBaseline = 'middle'
    ctx.lineWidth = 3
    ctx.strokeStyle = 'hsl(0 0% 100%)'
    ctx.fillStyle = 'hsl(0 0% 4%)'
    for (let i = 0; i < n; i++) {
      const show = i === h || nbrs.has(i) || (k > 1.4 && s.adj[i].length >= 8)
      if (!show) continue
      const text = label(s.nodes[i].title), px = X(i) + radius(s, i) + 4, py = Y(i)
      ctx.strokeText(text, px, py)
      ctx.fillText(text, px, py)
    }
  }

  const resize = () => {
    const c = canvasRef.current
    const dpr = window.devicePixelRatio || 1
    c.width = c.clientWidth * dpr
    c.height = c.clientHeight * dpr
    draw()
  }

  const hitTest = e => {
    const c = canvasRef.current, s = sim.current
    if (!c || !s) return -1
    const rect = c.getBoundingClientRect()
    const mx = e.clientX - rect.left, my = e.clientY - rect.top
    const { k, tx, ty } = view.current
    let best = -1, bestD = Infinity
    for (let i = 0; i < s.nodes.length; i++) {
      const dx = s.x[i] * k + tx - mx, dy = s.y[i] * k + ty - my
      const r = radius(s, i) + 4, d = dx * dx + dy * dy
      if (d < r * r && d < bestD) { best = i; bestD = d }
    }
    return best
  }

  const neighbors = (i, min) => {
    const s = sim.current, set = new Set()
    if (i >= 0) for (const l of s.adj[i]) {
      const link = s.links[l]
      if (link.w >= min) set.add(link.a === i ? link.b : link.a)
    }
    return set
  }

  const setHover = i => {
    if (hover.current.i === i) return
    hover.current = { i, nbrs: neighbors(i, minRef.current) }
    canvasRef.current.style.cursor = i >= 0 ? 'pointer' : 'grab'
    draw()
  }

  const changeMin = v => {
    minRef.current = v
    setMinWeight(v)
    hover.current = { ...hover.current, nbrs: neighbors(hover.current.i, v) }
    draw()
  }

  const onPointerDown = e => {
    drag.current = { x: e.clientX, y: e.clientY, moved: 0 }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = e => {
    const d = drag.current
    if (!d) return setHover(hitTest(e))
    const dx = e.clientX - d.x, dy = e.clientY - d.y
    view.current.tx += dx
    view.current.ty += dy
    d.x = e.clientX; d.y = e.clientY; d.moved += Math.abs(dx) + Math.abs(dy)
    draw()
  }

  const onPointerUp = e => {
    const d = drag.current
    drag.current = null
    if (!d || d.moved >= 5) return
    const i = hitTest(e)
    if (i >= 0) navigate(`/article/${sim.current.nodes[i].id}`)
  }

  useEffect(() => {
    loadGraph().then(setGraph).catch(err => setError(err.message))
  }, [])

  useEffect(() => {
    const c = canvasRef.current
    const onWheel = e => {
      e.preventDefault()
      const v = view.current, rect = c.getBoundingClientRect()
      const mx = e.clientX - rect.left, my = e.clientY - rect.top
      const k = Math.min(6, Math.max(0.2, v.k * Math.exp(-e.deltaY * 0.0015)))
      const ratio = k / v.k
      v.tx = mx - (mx - v.tx) * ratio
      v.ty = my - (my - v.ty) * ratio
      v.k = k
      draw()
    }
    c.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('resize', resize)
    return () => {
      c.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', resize)
    }
  }, [])

  useEffect(() => {
    if (!graph) return
    sim.current = buildSim(graph)
    resize()
    let raf
    const loop = () => {
      const s = sim.current
      for (let i = 0; i < 6 && s.alpha > MIN_ALPHA; i++) tick(s)
      fit()
      draw()
      if (s.alpha > MIN_ALPHA) raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [graph])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Article graph</h1>
          <p className="text-sm text-secondary">
            {graph ? `${graph.nodes.length} articles · ${linkCount} links` : 'Loading…'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <label className="flex items-center gap-2 text-secondary">
            Min. match {minWeight}%
            <input type="range" min={MIN_LINK} max={MAX_LINK} value={minWeight} onChange={e => changeMin(Number(e.target.value))} />
          </label>
          <button onClick={() => { fit(); draw() }} className="btn-secondary px-3 py-1.5">Reset view</button>
        </div>
      </div>

      <div className="relative h-[70vh] overflow-hidden rounded-lg border border-border">
        <canvas
          ref={canvasRef}
          className="block h-full w-full cursor-grab"
          style={{ touchAction: 'none' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={() => !drag.current && setHover(-1)}
        />
        {error && <p className="absolute inset-0 flex items-center justify-center text-red-400">{error}</p>}
        {!graph && !error && <p className="absolute inset-0 flex items-center justify-center text-secondary">Building graph…</p>}
      </div>

      <p className="text-xs text-muted">
        Drag to pan, scroll to zoom, hover a node to see its links, click it to open the article. Links are based on text similarity between articles.
      </p>
    </div>
  )
}

export default GraphPage
