---
title: "Merge k Sorted Lists"
category: "Linked Lists"
difficulty: "Hard"
importance: "Medium"
companies: ["Cohesity", "Deloitte", "Netskope", "X", "FreshWorks", "IXL"]
tags: ["linked list", "heap", "divide and conquer"]
---

## Problem

Given an array of `k` sorted linked lists, merge them into one sorted linked list and return its head.

**Example:** `[1→4→5, 1→3→4, 2→6]` → `1→1→2→3→4→4→5→6`.

## Brute force

### Explanation
Collect every value from every list into one array, sort it, and build a new list from the sorted values.

### Pseudocode
```text
values = all values from all lists
sort values
build a new list from values in order
return its head
```

**Time:** O(N log N), with N the total number of nodes · **Space:** O(N)

## Optimized (min-heap of list heads)

### Explanation
Put the head of each non-empty list into a min-heap. Repeatedly pop the smallest node, attach it to the result, and push that node's next node if there is one. The heap never holds more than `k` nodes.

### Pseudocode
```text
heap = min-heap of (value, list index, node) for each non-empty head
dummy = new node
tail = dummy
while heap is not empty:
    (v, i, node) = pop smallest
    tail.next = node
    tail = node
    if node.next is not null: push (node.next.value, i, node.next)
return dummy.next
```

**Time:** O(N log k) · **Space:** O(k) for the heap

## Code

### Brute force

**JavaScript**

```javascript
function mergeKLists(lists) {
  const vals = []
  for (const head of lists) {
    for (let n = head; n; n = n.next) vals.push(n.val)
  }
  vals.sort((a, b) => a - b)
  const dummy = new ListNode()
  let tail = dummy
  for (const v of vals) {
    tail.next = new ListNode(v)
    tail = tail.next
  }
  return dummy.next
}
```

**Python**

```python
def mergeKLists(lists):
    vals = []
    for head in lists:
        n = head
        while n:
            vals.append(n.val)
            n = n.next
    dummy = ListNode()
    tail = dummy
    for v in sorted(vals):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next
```

### Optimized

**JavaScript**

```javascript
class MinHeap {
  constructor(key = x => x) { this.a = []; this.key = key }
  get size() { return this.a.length }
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

function mergeKLists(lists) {
  const heap = new MinHeap(x => x.val)
  for (const node of lists) {
    if (node) heap.push({ val: node.val, node })
  }
  const dummy = new ListNode()
  let tail = dummy
  while (heap.size) {
    const { node } = heap.pop()
    tail.next = node
    tail = node
    if (node.next) heap.push({ val: node.next.val, node: node.next })
  }
  return dummy.next
}
```

**Python**

```python
import heapq

def mergeKLists(lists):
    heap = []
    for i, node in enumerate(lists):
        if node:
            heapq.heappush(heap, (node.val, i, node))
    dummy = ListNode()
    tail = dummy
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next
```
