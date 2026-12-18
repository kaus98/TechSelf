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
