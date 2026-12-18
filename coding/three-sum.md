---
title: "3Sum"
category: "Two Pointers"
difficulty: "Medium"
importance: "Medium"
companies: ["Wissen Technology", "Works Applications", "Visa", "Wix", "Roku", "Adobe"]
tags: ["array", "two pointers", "sorting"]
---

## Problem

Given an integer array `nums`, return all unique triplets `[a, b, c]` such that `a + b + c = 0`. The triplets must not repeat, and their order does not matter.

**Example:** `nums = [-1, 0, 1, 2, -1, -4]` → `[[-1, -1, 2], [-1, 0, 1]]`.

## Brute force

### Explanation
Try every combination of three distinct indices. Sort each triplet and store it in a set so duplicates disappear.

### Pseudocode
```text
result = empty set
for i < j < k:
    if nums[i] + nums[j] + nums[k] == 0:
        add sorted([nums[i], nums[j], nums[k]]) to result
return result as a list
```

**Time:** O(n³) · **Space:** O(n) for the set of triplets

## Optimized (sort and two pointers)

### Explanation
Sort the array. Fix the first number `nums[i]`, then search the rest of the array for a pair that sums to `-nums[i]` using two pointers, one at each end. Move the pointers inward depending on whether the sum is too small or too large. Skip repeated values so each triplet is produced once.

### Pseudocode
```text
sort nums
result = empty list
for i from 0 to n - 1:
    if i > 0 and nums[i] == nums[i - 1]: continue       # skip duplicate first value
    left = i + 1, right = n - 1
    while left < right:
        total = nums[i] + nums[left] + nums[right]
        if total < 0: left += 1
        else if total > 0: right -= 1
        else:
            add [nums[i], nums[left], nums[right]] to result
            left += 1, right -= 1
            while left < right and nums[left] == nums[left - 1]: left += 1
return result
```

**Time:** O(n²) (the sort adds O(n log n)) · **Space:** O(1) extra (not counting the output)
