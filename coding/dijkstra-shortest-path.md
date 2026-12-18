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
