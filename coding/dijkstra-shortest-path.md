---
title: "Dijkstra's Shortest Path"
category: "Graphs & Grids"
difficulty: "Medium"
importance: "Low"
companies: ["Akuna Capital", "Netflix", "Nvidia", "Salesforce", "Google", "Cisco"]
tags: ["graph", "shortest path", "heap", "weighted graph"]
---

## Problem

Given a weighted directed graph with non-negative edge weights, and a source node, return the shortest distance from the source to every node. Unreachable nodes have distance infinity.

**Example:** edges `A→B (4)`, `A→C (1)`, `C→B (2)` from source `A` → distances `A=0`, `C=1`, `B=3`.

## Brute force

### Explanation
Bellman-Ford. Start with distance 0 at the source and infinity elsewhere. Repeat `V - 1` times: for every edge `u → v` with weight `w`, if `dist[u] + w` improves `dist[v]`, update it. Each round can only shorten paths.

### Pseudocode
```text
dist = all nodes set to infinity
dist[source] = 0
repeat V - 1 times:
    for each edge (u, v, w):
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
return dist
```

**Time:** O(V · E) · **Space:** O(V)

## Optimized (priority queue)

### Explanation
Always settle the closest unsettled node next. Keep a min-heap of `(distance, node)`. Pop the smallest entry; if it is outdated, skip it. Otherwise relax each outgoing edge and push any improved distance. Non-negative weights guarantee that a popped node's distance is final.

### Pseudocode
```text
dist = all nodes set to infinity
dist[source] = 0
heap = [(0, source)]
while heap is not empty:
    (d, u) = pop smallest from heap
    if d > dist[u]: continue           # stale entry
    for each edge (u, v, w):
        if d + w < dist[v]:
            dist[v] = d + w
            push (dist[v], v) onto heap
return dist
```

**Time:** O((V + E) log V) · **Space:** O(V + E)

## Code

### Brute force

**JavaScript**

```javascript
function shortestPaths(n, edges, source) {
  const dist = Array(n).fill(Infinity)
  dist[source] = 0
  for (let i = 0; i < n - 1; i++) {
    for (const [u, v, w] of edges) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w
    }
  }
  return dist
}
```

**Python**

```python
def shortestPaths(n, edges, source):
    dist = [float('inf')] * n
    dist[source] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return dist
```

### Optimized

**JavaScript**

```javascript
class MinHeap {
  constructor(key = x => x) { this.a = []; this.key = key }
  get size() { return this.a.length }
  peek() { return this.a[0] }
  push(v) {
    const a = this.a
    const k = this.key
    a.push(v)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (k(a[p]) <= k(a[i])) break
      ;[a[p], a[i]] = [a[i], a[p]]
      i = p
    }
  }
  pop() {
    const a = this.a
    const k = this.key
    const top = a[0]
    const last = a.pop()
    if (a.length) {
      a[0] = last
      let i = 0
      for (;;) {
        const l = 2 * i + 1
        const r = l + 1
        let m = i
        if (l < a.length && k(a[l]) < k(a[m])) m = l
        if (r < a.length && k(a[r]) < k(a[m])) m = r
        if (m === i) break
        ;[a[m], a[i]] = [a[i], a[m]]
        i = m
      }
    }
    return top
  }
}

function shortestPaths(n, edges, source) {
  const adj = Array.from({ length: n }, () => [])
  for (const [u, v, w] of edges) adj[u].push([v, w])
  const dist = Array(n).fill(Infinity)
  dist[source] = 0
  const heap = new MinHeap(x => x[0])
  heap.push([0, source])
  while (heap.size) {
    const [d, u] = heap.pop()
    if (d > dist[u]) continue
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w
        heap.push([dist[v], v])
      }
    }
  }
  return dist
}
```

**Python**

```python
import heapq

def shortestPaths(n, edges, source):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
    dist = [float('inf')] * n
    dist[source] = 0
    heap = [(0, source)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    return dist
```
