---
title: "Word Ladder"
category: "Graphs & Grids"
difficulty: "Hard"
importance: "Medium"
companies: ["Navan", "Yelp", "Snap", "Reddit", "The Trade Desk", "LinkedIn"]
tags: ["graph", "bfs", "string"]
---

## Problem

Given `beginWord`, `endWord`, and a word list, return the length of the shortest transformation sequence from `beginWord` to `endWord`. Each step changes exactly one letter, and every intermediate word must be in the word list. Return `0` if no sequence exists.

**Example:** `beginWord = "hit"`, `endWord = "cog"`, `wordList = ["hot","dot","dog","lot","log","cog"]` → `5` (hit → hot → dot → dog → cog).

## Brute force

### Explanation
Build the graph by comparing every pair of words and connecting those that differ in exactly one letter. Then run a breadth-first search from `beginWord` to `endWord`.

### Pseudocode
```text
words = wordList plus beginWord
neighbours = empty map
for each pair (a, b) of words:
    if a and b differ in exactly one position: connect a and b
BFS from beginWord over neighbours; return the distance to endWord (+1 for the level count)
return 0 if endWord is unreachable
```

**Time:** O(N² · L) to build the graph, with N words of length L · **Space:** O(N²) worst case

## Optimized (wildcard buckets with BFS)

### Explanation
Two words are neighbours if they match on all but one position. Map each wildcard pattern (for example `h*t`) to the words that match it. During BFS, from each word generate its patterns, visit every unvisited word in those buckets, and then clear the bucket so it is not expanded again.

### Pseudocode
```text
buckets = map from pattern to list of words
for each word w in wordList + beginWord:
    for each position i in w:
        add w to buckets[w with position i replaced by "*"]
queue = [(beginWord, 1)]
visited = {beginWord}
while queue is not empty:
    (w, d) = pop front
    if w == endWord: return d
    for each position i in w:
        pattern = w with position i replaced by "*"
        for each neighbour in buckets[pattern]:
            if neighbour not in visited:
                visited.add(neighbour)
                push (neighbour, d + 1)
        clear buckets[pattern]
return 0
```

**Time:** O(N · L²) · **Space:** O(N · L²)
