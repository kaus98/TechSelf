---
title: "Container With Most Water"
category: "Two Pointers"
difficulty: "Medium"
importance: "Medium"
companies: ["PubMatic", "Workday", "Wix", "SAP", "PornHub", "Flipkart"]
tags: ["array", "two pointers", "greedy"]
---

## Problem

You are given `height`, where `height[i]` is the height of a vertical line at position `i`. Choose two lines that, together with the x-axis, form a container holding the most water. Return the maximum area.

**Example:** `height = [1, 8, 6, 2, 5, 4, 8, 3, 7]` → `49`.

## Brute force

### Explanation
Try every pair of lines. The area of a pair is the shorter line's height times the distance between them.

### Pseudocode
```text
best = 0
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        area = min(height[i], height[j]) * (j - i)
        best = max(best, area)
return best
```

**Time:** O(n²) · **Space:** O(1)

## Optimized (two pointers)

### Explanation
Start with the widest container: one pointer at each end. The area is limited by the shorter line, so moving the taller line inward can never help. Always move the pointer on the shorter line inward, and record the area at each step.

### Pseudocode
```text
left = 0, right = n - 1
best = 0
while left < right:
    area = min(height[left], height[right]) * (right - left)
    best = max(best, area)
    if height[left] < height[right]: left += 1
    else: right -= 1
return best
```

**Time:** O(n) · **Space:** O(1)
