---
title: "Rotting Oranges"
category: "Graphs & Grids"
difficulty: "Medium"
importance: "Medium"
companies: ["Lyft", "Rakuten", "Wix", "Sigmoid", "OpenAI", "Moloco"]
tags: ["grid", "bfs", "simulation"]
---

## Problem

You are given an `m × n` grid where `0` is an empty cell, `1` is a fresh orange, and `2` is a rotten orange. Each minute, every fresh orange adjacent (up, down, left, right) to a rotten one becomes rotten. Return the minimum number of minutes until no fresh orange remains, or `-1` if some can never rot.

**Example:** `[[2,1,1],[1,1,0],[0,1,1]]` → `4`.

## Brute force

### Explanation
Simulate minute by minute. Each minute, scan the whole grid and mark every fresh orange next to a rotten one. Stop when nothing changes. Then check for any fresh orange left.

### Pseudocode
```text
minutes = 0
loop:
    to_rot = empty list
    for each cell (r, c) in grid:
        if grid[r][c] == 1 and a neighbour of (r, c) is rotten:
            add (r, c) to to_rot
    if to_rot is empty: break
    rot every cell in to_rot
    minutes += 1
return -1 if any fresh orange remains else minutes
```

**Time:** O(T · m · n), where T is the number of minutes · **Space:** O(m · n)

## Optimized (multi-source BFS)

### Explanation
Put every rotten orange into a queue at the start, all at once. Process the queue level by level: each level is one minute. When a fresh orange is rotted from the queue, add it to the next level. Each cell enters the queue at most once.

### Pseudocode
```text
queue = all cells with value 2
fresh = number of cells with value 1
minutes = 0
while queue is not empty and fresh > 0:
    for each cell in the current level (process the queue's current size):
        for each neighbour (r, c) of the cell:
            if grid[r][c] == 1:
                grid[r][c] = 2
                fresh -= 1
                push (r, c) onto the queue
    minutes += 1
return -1 if fresh > 0 else minutes
```

**Time:** O(m · n) · **Space:** O(m · n)

## Code

### Brute force

**JavaScript**

```javascript
function orangesRotting(grid) {
  const g = grid.map(row => [...row])
  const rows = g.length
  const cols = g[0].length
  let minutes = 0
  for (;;) {
    const toRot = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (g[r][c] !== 1) continue
        const adjacent = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dr, dc]) => g[r + dr] && g[r + dr][c + dc] === 2)
        if (adjacent) toRot.push([r, c])
      }
    }
    if (!toRot.length) break
    for (const [r, c] of toRot) g[r][c] = 2
    minutes++
  }
  return g.some(row => row.includes(1)) ? -1 : minutes
}
```

**Python**

```python
def orangesRotting(grid):
    g = [list(row) for row in grid]
    rows, cols = len(g), len(g[0])
    minutes = 0
    while True:
        to_rot = []
        for r in range(rows):
            for c in range(cols):
                if g[r][c] != 1:
                    continue
                for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < rows and 0 <= nc < cols and g[nr][nc] == 2:
                        to_rot.append((r, c))
                        break
        if not to_rot:
            break
        for r, c in to_rot:
            g[r][c] = 2
        minutes += 1
    return -1 if any(1 in row for row in g) else minutes
```

### Optimized

**JavaScript**

```javascript
function orangesRotting(grid) {
  const g = grid.map(row => [...row])
  const rows = g.length
  const cols = g[0].length
  let queue = []
  let fresh = 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (g[r][c] === 2) queue.push([r, c])
      if (g[r][c] === 1) fresh++
    }
  }
  let minutes = 0
  while (queue.length && fresh > 0) {
    const next = []
    for (const [r, c] of queue) {
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr
        const nc = c + dc
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] === 1) {
          g[nr][nc] = 2
          fresh--
          next.push([nr, nc])
        }
      }
    }
    queue = next
    minutes++
  }
  return fresh === 0 ? minutes : -1
}
```

**Python**

```python
from collections import deque

def orangesRotting(grid):
    g = [list(row) for row in grid]
    rows, cols = len(g), len(g[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if g[r][c] == 2:
                queue.append((r, c))
            if g[r][c] == 1:
                fresh += 1
    minutes = 0
    while queue and fresh > 0:
        for _ in range(len(queue)):
            r, c = queue.popleft()
            for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and g[nr][nc] == 1:
                    g[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1
    return minutes if fresh == 0 else -1
```
