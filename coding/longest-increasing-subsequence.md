---
title: "Longest Increasing Subsequence"
category: "Dynamic Programming"
difficulty: "Medium"
importance: "Medium"
companies: ["Samsung", "PayPal", "TikTok", "Revolut", "Squarepoint Capital", "Huawei"]
tags: ["array", "dynamic programming", "binary search"]
---

## Problem

Given an integer array `nums`, return the length of the longest strictly increasing subsequence. A subsequence keeps the original order but does not need to be contiguous.

**Example:** `nums = [10, 9, 2, 5, 3, 7, 101, 18]` → `4` (for example 2, 5, 7, 101).

## Brute force

### Explanation
Enumerate every subsequence (every subset of indices, kept in order). Check whether each one is strictly increasing and keep the longest.

### Pseudocode
```text
best = 0
for each subset of indices (in increasing order):
    values = nums at those indices
    if values is strictly increasing:
        best = max(best, length of values)
return best
```

**Time:** O(2ⁿ · n) · **Space:** O(n)

## Optimized (patience sorting with binary search)

### Explanation
Keep `tails`, where `tails[k]` is the smallest possible last value of an increasing subsequence of length `k + 1`. For each number, binary-search the first tail that is at least the number. Replace it with the number, or append if none is found. The length of `tails` is the answer.

### Pseudocode
```text
tails = empty list
for x in nums:
    i = first index in tails where tails[i] >= x (binary search)
    if i == size of tails: append x to tails
    else: tails[i] = x
return size of tails
```

**Time:** O(n log n) · **Space:** O(n)
