---
title: "Kth Largest Element in an Array"
category: "Heaps"
difficulty: "Medium"
importance: "Medium"
companies: ["Pocket Gems", "Avito", "Meta", "Texas Instruments", "Spotify", "Apple"]
tags: ["array", "heap", "sorting"]
---

## Problem

Given an integer array `nums` and an integer `k`, return the `k`th largest element in the array. Count duplicates separately.

**Example:** `nums = [3, 2, 1, 5, 6, 4]`, `k = 2` → `5`.

## Brute force

### Explanation
Sort the array in descending order and return the element at position `k - 1`.

### Pseudocode
```text
sort nums in descending order
return nums[k - 1]
```

**Time:** O(n log n) · **Space:** O(1) to O(n), depending on the sort

## Optimized (min-heap of size k)

### Explanation
Keep a min-heap that holds the `k` largest values seen so far. Push each element. When the heap grows beyond `k`, remove its smallest element, which is never one of the top `k`. At the end, the heap's top is the `k`th largest value.

### Pseudocode
```text
heap = empty min-heap
for x in nums:
    push x onto heap
    if size of heap > k:
        pop from heap
return top of heap
```

**Time:** O(n log k) · **Space:** O(k)

## Code

### Brute force

**JavaScript**

```javascript
function findKthLargest(nums, k) {
  const sorted = [...nums].sort((a, b) => b - a)
  return sorted[k - 1]
}
```

**Python**

```python
def findKthLargest(nums, k):
    return sorted(nums, reverse=True)[k - 1]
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

function findKthLargest(nums, k) {
  const heap = new MinHeap()
  for (const x of nums) {
    heap.push(x)
    if (heap.size > k) heap.pop()
  }
  return heap.peek()
}
```

**Python**

```python
import heapq

def findKthLargest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]
```
