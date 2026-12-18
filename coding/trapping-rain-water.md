---
title: "Trapping Rain Water"
category: "Two Pointers"
difficulty: "Hard"
importance: "High"
companies: ["Goldman Sachs", "Rakuten", "ThousandEyes", "Zenefits", "X", "Zoho"]
tags: ["array", "two pointers", "stack"]
---

## Problem

Given `height`, where each value is the height of a bar of width 1, compute how much rain water can be trapped between the bars after raining.

**Example:** `height = [0,1,0,2,1,0,1,3,2,1,2,1]` → `6`.

## Brute force

### Explanation
The water above a bar is the lower of the tallest bar to its left and the tallest bar to its right, minus the bar's own height (if positive). For each bar, find both maxima by scanning, then add its water.

### Pseudocode
```text
total = 0
for i from 0 to n - 1:
    left_max = max of height[0..i]
    right_max = max of height[i..n-1]
    total += min(left_max, right_max) - height[i]
return total
```

**Time:** O(n²) · **Space:** O(1)

## Optimized (two pointers)

### Explanation
Keep a pointer at each end and the highest bar seen from each side. Always process the side with the lower current bar: its water level is set by its own side's maximum, which is already known to be the limiting wall. Add the water there and move that pointer inward.

### Pseudocode
```text
left = 0, right = n - 1
left_max = 0, right_max = 0
total = 0
while left < right:
    if height[left] < height[right]:
        left_max = max(left_max, height[left])
        total += left_max - height[left]
        left += 1
    else:
        right_max = max(right_max, height[right])
        total += right_max - height[right]
        right -= 1
return total
```

**Time:** O(n) · **Space:** O(1)
