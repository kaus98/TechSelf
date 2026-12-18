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

## Code

### Brute force

**JavaScript**

```javascript
function ladderLength(beginWord, endWord, wordList) {
  const words = [...new Set([beginWord, ...wordList])]
  const oneApart = (a, b) => {
    let diff = 0
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i] && ++diff > 1) return false
    }
    return diff === 1
  }
  const dist = new Map([[beginWord, 1]])
  const queue = [beginWord]
  for (let qi = 0; qi < queue.length; qi++) {
    const w = queue[qi]
    if (w === endWord) return dist.get(w)
    for (const o of words) {
      if (!dist.has(o) && oneApart(w, o)) {
        dist.set(o, dist.get(w) + 1)
        queue.push(o)
      }
    }
  }
  return 0
}
```

**Python**

```python
def ladderLength(beginWord, endWord, wordList):
    words = list(dict.fromkeys([beginWord] + wordList))

    def one_apart(a, b):
        return sum(x != y for x, y in zip(a, b)) == 1

    dist = {beginWord: 1}
    queue = [beginWord]
    for w in queue:
        if w == endWord:
            return dist[w]
        for o in words:
            if o not in dist and one_apart(w, o):
                dist[o] = dist[w] + 1
                queue.append(o)
    return 0
```

### Optimized

**JavaScript**

```javascript
function ladderLength(beginWord, endWord, wordList) {
  const buckets = new Map()
  for (const word of wordList) {
    for (let i = 0; i < word.length; i++) {
      const key = word.slice(0, i) + '*' + word.slice(i + 1)
      if (!buckets.has(key)) buckets.set(key, [])
      buckets.get(key).push(word)
    }
  }
  const visited = new Set([beginWord])
  let queue = [beginWord]
  let level = 1
  while (queue.length) {
    const next = []
    for (const w of queue) {
      if (w === endWord) return level
      for (let i = 0; i < w.length; i++) {
        const key = w.slice(0, i) + '*' + w.slice(i + 1)
        for (const o of buckets.get(key) || []) {
          if (!visited.has(o)) {
            visited.add(o)
            next.push(o)
          }
        }
        buckets.delete(key)
      }
    }
    queue = next
    level++
  }
  return 0
}
```

**Python**

```python
from collections import defaultdict, deque

def ladderLength(beginWord, endWord, wordList):
    buckets = defaultdict(list)
    for word in wordList:
        for i in range(len(word)):
            buckets[word[:i] + '*' + word[i + 1:]].append(word)
    visited = {beginWord}
    queue = deque([(beginWord, 1)])
    while queue:
        w, level = queue.popleft()
        if w == endWord:
            return level
        for i in range(len(w)):
            key = w[:i] + '*' + w[i + 1:]
            for o in buckets.pop(key, []):
                if o not in visited:
                    visited.add(o)
                    queue.append((o, level + 1))
    return 0
```
