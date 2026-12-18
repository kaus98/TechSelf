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
