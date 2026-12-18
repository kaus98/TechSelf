// Runs the user's code for the coding playground. It runs in a Web Worker so the page
// stays responsive, and the page can stop an infinite loop by terminating the worker.
// JavaScript runs directly in the worker. Python runs in Pyodide, loaded from a CDN on first use.

const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
let pyodide = null

class ListNode {
  constructor(val = 0, next = null) { this.val = val; this.next = next; this.random = null }
}

class TreeNode {
  constructor(val = 0, left = null, right = null) { this.val = val; this.left = left; this.right = right }
}

const clone = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)))
const key = v => JSON.stringify(v)
const sortByKey = a => [...a].sort((x, y) => (key(x) < key(y) ? -1 : key(x) > key(y) ? 1 : 0))

function canon(v, mode) {
  if (mode === 'sortflat' || mode === 'outer') return sortByKey(v)
  if (mode === 'both') return sortByKey(v.map(r => (Array.isArray(r) ? sortByKey(r) : r)))
  return v
}

function buildList(a) {
  const dummy = new ListNode()
  let t = dummy
  for (const v of a) { t.next = new ListNode(v); t = t.next }
  return dummy.next
}

function listToArr(h) {
  const r = []
  for (let n = h; n; n = n.next) r.push(n.val)
  return r
}

function buildTree(a) {
  if (!a.length || a[0] == null) return null
  const root = new TreeNode(a[0])
  const q = [root]
  let i = 1
  while (q.length && i < a.length) {
    const n = q.shift()
    if (a[i] != null) { n.left = new TreeNode(a[i]); q.push(n.left) }
    i++
    if (i < a.length && a[i] != null) { n.right = new TreeNode(a[i]); q.push(n.right) }
    i++
  }
  return root
}

function findNode(root, v) {
  const st = [root]
  while (st.length) {
    const n = st.pop()
    if (!n) continue
    if (n.val === v) return n
    st.push(n.left, n.right)
  }
  return null
}

function buildRList(a) {
  const nodes = a.map(([v]) => new ListNode(v))
  a.forEach(([, r], i) => {
    nodes[i].next = nodes[i + 1] || null
    nodes[i].random = r == null ? null : nodes[r]
  })
  return nodes[0] || null
}

function rlistToArr(h) {
  const nodes = []
  for (let n = h; n; n = n.next) nodes.push(n)
  const idx = new Map(nodes.map((n, i) => [n, i]))
  return nodes.map(n => [n.val, n.random ? idx.get(n.random) : null])
}

function buildCycle({ vals, pos }) {
  const nodes = vals.map(v => new ListNode(v))
  nodes.forEach((n, i) => { if (i + 1 < nodes.length) n.next = nodes[i + 1] })
  if (nodes.length && pos >= 0) nodes[nodes.length - 1].next = nodes[pos]
  return nodes[0] || null
}

function convArgs(args, types) {
  let tree = null
  return args.map((a, i) => {
    switch (types[i]) {
      case 'list': return buildList(a)
      case 'listarr': return a.map(x => buildList(x))
      case 'tree': tree = buildTree(a); return tree
      case 'node': return findNode(tree, a)
      case 'rlist': return buildRList(a)
      case 'cycle': return buildCycle(a)
      default: return a
    }
  })
}

function convRet(r, ret, args) {
  switch (ret) {
    case 'list': return listToArr(r)
    case 'rlist': return rlistToArr(r)
    case 'val': return r ? r.val : null
    case 'arg0': return args[0]
    default: return r
  }
}

function runJs(code, spec) {
  const name = spec.fn || spec.cls
  const logs = []
  const log = (...a) => logs.push(a.map(String).join(' '))
  let target
  try {
    target = new Function('ListNode', 'TreeNode', 'console', `${code}\nreturn ${name}`)(
      ListNode, TreeNode, { log, info: log, warn: log, error: log }
    )
  } catch (e) {
    return { error: `${e.name}: ${e.message}`, logs }
  }
  const results = []
  for (const c of spec.cases) {
    const input = c.ops || c.in
    try {
      let got, ms
      if (c.ops) {
        const obj = new target(...clone(spec.ctor || []))
        const s = performance.now()
        got = c.ops.map(([m, ...a]) => {
          const r = obj[m](...clone(a))
          return r === undefined ? null : r
        })
        ms = performance.now() - s
      } else {
        const args = convArgs(clone(c.in), spec.types || [])
        const s = performance.now()
        const r = target(...args)
        ms = performance.now() - s
        got = convRet(r, spec.returns, args)
      }
      got = clone(got === undefined ? null : got)
      const mode = spec.compare || 'exact'
      const pass = key(canon(got, mode)) === key(canon(c.out, mode))
      results.push({ pass, ms, input: clone(input), got, expected: c.out, error: null })
    } catch (e) {
      results.push({ pass: false, ms: 0, input: clone(input), got: null, expected: c.out, error: `${e.name}: ${e.message}` })
    }
  }
  return { results, logs }
}

async function runPython(code, spec) {
  if (!pyodide) {
    self.postMessage({ status: 'loading' })
    importScripts(PYODIDE_URL + 'pyodide.js')
    pyodide = await loadPyodide({ indexURL: PYODIDE_URL })
    pyodide.runPython(await (await fetch('playground-harness.py')).text())
    self.postMessage({ status: 'ready' })
  }
  pyodide.globals.set('__code', code)
  pyodide.globals.set('__spec', JSON.stringify(spec))
  return JSON.parse(pyodide.runPython('run_tests(__code, __spec)'))
}

self.onmessage = async ({ data }) => {
  const { lang, code, spec } = data
  try {
    const out = lang === 'python' ? await runPython(code, spec) : runJs(code, spec)
    self.postMessage({ done: true, ...out })
  } catch (e) {
    self.postMessage({ done: true, error: `${e.name || 'Error'}: ${e.message}` })
  }
}
