---
title: "Course Schedule"
category: "Graphs & Grids"
difficulty: "Medium"
importance: "Medium"
companies: ["Nordstrom", "Zenefits", "Yelp", "Coupang", "TikTok", "Swiggy"]
tags: ["graph", "topological sort", "bfs", "dfs"]
---

## Problem

There are `numCourses` courses labelled `0` to `numCourses - 1`. Each prerequisite `[a, b]` means you must take course `b` before course `a`. Return `true` if you can finish all courses, meaning the prerequisites contain no cycle.

**Example:** `numCourses = 2`, `prerequisites = [[1, 0]]` → `true`. With `[[0, 1], [1, 0]]` → `false`.

## Brute force

### Explanation
Repeatedly find a course whose prerequisites are all done, mark it done, and remove it. If at some point no course can be taken but some remain, there is a cycle.

### Pseudocode
```text
done = empty set
while size of done < numCourses:
    found = false
    for each course c not in done:
        if every prerequisite of c is in done:
            add c to done
            found = true
            break
    if not found: return false
return true
```

**Time:** O(V · (V + E)) · **Space:** O(V)

## Optimized (Kahn's topological sort)

### Explanation
Count each course's unmet prerequisites (its in-degree). Start a queue with all courses that have none. Taking a course lowers the count of every course that depends on it. When a count reaches zero, queue that course. If every course gets queued, there is no cycle.

### Pseudocode
```text
indegree = array of numCourses zeros
next = adjacency list: prerequisite -> dependent courses
for [a, b] in prerequisites:
    indegree[a] += 1
    next[b].append(a)
queue = all courses with indegree 0
taken = 0
while queue is not empty:
    c = pop from queue
    taken += 1
    for d in next[c]:
        indegree[d] -= 1
        if indegree[d] == 0: push d onto queue
return taken == numCourses
```

**Time:** O(V + E) · **Space:** O(V + E)

## Code

### Brute force

**JavaScript**

```javascript
function canFinish(numCourses, prerequisites) {
  const done = new Set()
  let progress = true
  while (done.size < numCourses && progress) {
    progress = false
    for (let c = 0; c < numCourses; c++) {
      if (done.has(c)) continue
      if (prerequisites.every(([course, prereq]) => course !== c || done.has(prereq))) {
        done.add(c)
        progress = true
      }
    }
  }
  return done.size === numCourses
}
```

**Python**

```python
def canFinish(numCourses, prerequisites):
    done = set()
    progress = True
    while len(done) < numCourses and progress:
        progress = False
        for c in range(numCourses):
            if c in done:
                continue
            if all(course != c or prereq in done for course, prereq in prerequisites):
                done.add(c)
                progress = True
    return len(done) == numCourses
```

### Optimized

**JavaScript**

```javascript
function canFinish(numCourses, prerequisites) {
  const indegree = Array(numCourses).fill(0)
  const next = Array.from({ length: numCourses }, () => [])
  for (const [course, prereq] of prerequisites) {
    indegree[course]++
    next[prereq].push(course)
  }
  const queue = []
  for (let c = 0; c < numCourses; c++) if (indegree[c] === 0) queue.push(c)
  let taken = 0
  for (let qi = 0; qi < queue.length; qi++) {
    const c = queue[qi]
    taken++
    for (const d of next[c]) {
      indegree[d]--
      if (indegree[d] === 0) queue.push(d)
    }
  }
  return taken === numCourses
}
```

**Python**

```python
from collections import deque

def canFinish(numCourses, prerequisites):
    indegree = [0] * numCourses
    nxt = [[] for _ in range(numCourses)]
    for course, prereq in prerequisites:
        indegree[course] += 1
        nxt[prereq].append(course)
    queue = deque(c for c in range(numCourses) if indegree[c] == 0)
    taken = 0
    while queue:
        c = queue.popleft()
        taken += 1
        for d in nxt[c]:
            indegree[d] -= 1
            if indegree[d] == 0:
                queue.append(d)
    return taken == numCourses
```
