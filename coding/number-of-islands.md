---
title: "Number of Islands"
category: "Graphs & Grids"
difficulty: "Medium"
importance: "High"
companies: ["Anduril", "Hive", "Moloco", "OKX", "Rivian", "Snap"]
tags: ["grid", "dfs", "bfs"]
---

## Problem

Given an `m × n` grid of `'1'` (land) and `'0'` (water), count the number of islands. An island is a group of land cells connected horizontally or vertically.

**Example:**
```text
1 1 0
1 0 0
0 0 1
```
→ `2` islands.

## Brute force

### Explanation
Scan the grid. When you find a land cell, search its island by checking the cells in the grid that are connected to it. To avoid double counting, each search keeps a list of cells already visited, and checks membership by scanning that list.

### Pseudocode
```text
count = 0
visited = empty list
for each cell (r, c) in grid:
    if grid[r][c] == '1' and (r, c) not in visited:
        count += 1
        stack = [(r, c)]
        while stack is not empty:
            (x, y) = pop stack
            if (x, y) in visited: continue
            add (x, y) to visited
            for each neighbour (nx, ny) of (x, y):
                if grid[nx][ny] == '1' and (nx, ny) not in visited:
                    push (nx, ny)
return count
```

**Time:** O((m·n)²) because "in visited" is a linear scan · **Space:** O(m·n)

## Optimized (DFS with in-place marking)

### Explanation
Scan the grid. Each time you reach an unvisited land cell, you have found a new island, so add one to the count. Then flood-fill the whole island with a depth-first search, marking each cell as visited (here by overwriting it with `'0'`). The island is never counted again.

### Pseudocode
```text
count = 0
for r from 0 to m - 1:
    for c from 0 to n - 1:
        if grid[r][c] == '1':
            count += 1
            sink(r, c)
return count

sink(r, c):
    if r or c is out of bounds or grid[r][c] != '1': return
    grid[r][c] = '0'
    sink(r + 1, c); sink(r - 1, c)
    sink(r, c + 1); sink(r, c - 1)
```

**Time:** O(m·n) · **Space:** O(m·n) worst case for the recursion stack

## Code

### Brute force

**JavaScript**

```javascript
function numIslands(grid) {
  const m = grid.length
  const n = grid[0].length
  const visited = []
  const seen = (r, c) => visited.some(([x, y]) => x === r && y === c)
  let count = 0
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] !== '1' || seen(r, c)) continue
      count++
      const stack = [[r, c]]
      while (stack.length) {
        const [x, y] = stack.pop()
        if (seen(x, y)) continue
        visited.push([x, y])
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx
          const ny = y + dy
          if (nx >= 0 && nx < m && ny >= 0 && ny < n && grid[nx][ny] === '1' && !seen(nx, ny)) stack.push([nx, ny])
        }
      }
    }
  }
  return count
}
```

**Python**

```python
def numIslands(grid):
    m, n = len(grid), len(grid[0])
    visited = []
    count = 0
    for r in range(m):
        for c in range(n):
            if grid[r][c] != '1' or (r, c) in visited:
                continue
            count += 1
            stack = [(r, c)]
            while stack:
                x, y = stack.pop()
                if (x, y) in visited:
                    continue
                visited.append((x, y))
                for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < m and 0 <= ny < n and grid[nx][ny] == '1' and (nx, ny) not in visited:
                        stack.append((nx, ny))
    return count
```

### Optimized

**JavaScript**

```javascript
function numIslands(grid) {
  const m = grid.length
  const n = grid[0].length
  const sink = (r, c) => {
    if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] !== '1') return
    grid[r][c] = '0'
    sink(r + 1, c)
    sink(r - 1, c)
    sink(r, c + 1)
    sink(r, c - 1)
  }
  let count = 0
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === '1') {
        count++
        sink(r, c)
      }
    }
  }
  return count
}
```

**Python**

```python
def numIslands(grid):
    m, n = len(grid), len(grid[0])

    def sink(r, c):
        if r < 0 or c < 0 or r >= m or c >= n or grid[r][c] != '1':
            return
        grid[r][c] = '0'
        sink(r + 1, c)
        sink(r - 1, c)
        sink(r, c + 1)
        sink(r, c - 1)

    count = 0
    for r in range(m):
        for c in range(n):
            if grid[r][c] == '1':
                count += 1
                sink(r, c)
    return count
```
