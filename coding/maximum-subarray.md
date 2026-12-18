---
title: "Maximum Subarray"
category: "Arrays & Dynamic Programming"
difficulty: "Medium"
importance: "High"
companies: ["Upstart", "Squarepoint Capital", "Target", "Wix", "tcs", "Tekion"]
tags: ["array", "dynamic programming", "kadane"]
---

## Problem

Given an integer array `nums`, find the contiguous subarray with the largest sum and return that sum.

**Example:** `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]` → `6` (the subarray `[4, -1, 2, 1]`).

## Brute force

### Explanation
Fix a start index, then extend the subarray one element at a time, keeping a running sum. Record the best sum seen for every start.

### Pseudocode
```text
best = nums[0]
for start from 0 to n - 1:
    total = 0
    for end from start to n - 1:
        total += nums[end]
        best = max(best, total)
return best
```

**Time:** O(n²) · **Space:** O(1)

## Optimized (Kadane's algorithm)

### Explanation
Let `current` be the best sum of a subarray that ends at the current element. Either start fresh at this element, or extend the previous subarray. Pick whichever is larger. The answer is the largest `current` seen.

### Pseudocode
```text
current = nums[0]
best = nums[0]
for x in nums[1..]:
    current = max(x, current + x)
    best = max(best, current)
return best
```

**Time:** O(n) · **Space:** O(1)
