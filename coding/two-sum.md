---
title: "Two Sum"
category: "Arrays & Hashing"
difficulty: "Easy"
importance: "High"
companies: ["Accenture", "Adobe", "Amazon", "Bloomberg", "Capgemini", "Citigroup"]
tags: ["array", "hash map"]
---

## Problem

Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`. Each input has exactly one solution, and you may not use the same element twice.

**Example:** `nums = [2, 7, 11, 15]`, `target = 9` → `[0, 1]` (because 2 + 7 = 9).

## Brute force

### Explanation
Try every pair of positions `(i, j)` with `i < j` and check whether the two values add up to the target. Stop when you find a match.

### Pseudocode
```text
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        if nums[i] + nums[j] == target:
            return [i, j]
```

**Time:** O(n²) · **Space:** O(1)

## Optimized (hash map)

### Explanation
For each value `x`, the partner we need is `target - x`. Store each value's index in a hash map as you go. When the partner is already in the map, you have found the pair. Each lookup takes constant time on average, so one pass is enough.

### Pseudocode
```text
seen = empty map            # value -> index
for i from 0 to n - 1:
    need = target - nums[i]
    if need is in seen:
        return [seen[need], i]
    seen[nums[i]] = i
```

**Time:** O(n) · **Space:** O(n)
