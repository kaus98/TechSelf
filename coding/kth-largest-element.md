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
