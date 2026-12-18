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
