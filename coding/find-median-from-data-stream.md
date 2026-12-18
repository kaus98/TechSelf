---
title: "Find Median from Data Stream"
category: "Heaps"
difficulty: "Hard"
importance: "Medium"
companies: ["Cohesity", "Splunk", "Tinder", "IXL", "Citadel", "Okta"]
tags: ["design", "heap", "stream"]
---

## Problem

Design a data structure that accepts numbers one at a time (`addNum`) and returns the median of all numbers added so far (`findMedian`).

**Example:** add `1`, `2` → median `1.5`. Add `3` → median `2`.

## Brute force

### Explanation
Store all numbers in a list. For `findMedian`, sort the list and take the middle value (or the average of the two middle values).

### Pseudocode
```text
addNum(x): append x to list
findMedian():
    sort list
    n = length of list
    if n is odd: return list[n // 2]
    return (list[n // 2 - 1] + list[n // 2]) / 2
```

**Time:** `addNum` O(1), `findMedian` O(n log n) · **Space:** O(n)

## Optimized (two heaps)

### Explanation
Keep the smaller half of the numbers in a max-heap and the larger half in a min-heap. Keep the sizes equal, or let the max-heap hold one extra. The median is then the top of the max-heap, or the average of both tops.

### Pseudocode
```text
low = max-heap (smaller half)
high = min-heap (larger half)
addNum(x):
    push x onto low
    move the top of low to high
    if size of high > size of low: move the top of high to low
findMedian():
    if size of low > size of high: return top of low
    return (top of low + top of high) / 2
```

**Time:** `addNum` O(log n), `findMedian` O(1) · **Space:** O(n)

## Code

### Brute force

**JavaScript**

```javascript
class MedianFinder {
  constructor() { this.nums = [] }
  addNum(num) { this.nums.push(num) }
  findMedian() {
    const sorted = [...this.nums].sort((a, b) => a - b)
    const mid = Math.floor(sorted.length / 2)
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
  }
}
```

**Python**

```python
class MedianFinder:
    def __init__(self):
        self.nums = []
    def addNum(self, num):
        self.nums.append(num)
    def findMedian(self):
        s = sorted(self.nums)
        mid = len(s) // 2
        return s[mid] if len(s) % 2 else (s[mid - 1] + s[mid]) / 2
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

class MedianFinder {
  constructor() {
    this.lo = new MinHeap()
    this.hi = new MinHeap()
  }
  addNum(num) {
    this.lo.push(-num)
    this.hi.push(-this.lo.pop())
    if (this.hi.size > this.lo.size) this.lo.push(-this.hi.pop())
  }
  findMedian() {
    if (this.lo.size > this.hi.size) return -this.lo.peek()
    return (-this.lo.peek() + this.hi.peek()) / 2
  }
}
```

**Python**

```python
import heapq

class MedianFinder:
    def __init__(self):
        self.lo = []
        self.hi = []
    def addNum(self, num):
        heapq.heappush(self.lo, -num)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))
    def findMedian(self):
        if len(self.lo) > len(self.hi):
            return float(-self.lo[0])
        return (-self.lo[0] + self.hi[0]) / 2
```
