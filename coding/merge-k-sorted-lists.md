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
