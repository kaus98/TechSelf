---
title: "Longest Consecutive Sequence"
category: "Arrays & Hashing"
difficulty: "Medium"
importance: "Medium"
companies: ["Wissen Technology", "Paytm", "Okta", "Walmart Labs", "Amazon", "Google"]
tags: ["array", "hash set"]
---

## Problem

Given an unsorted integer array `nums`, return the length of the longest sequence of consecutive integers. The algorithm should run in O(n) time.

**Example:** `nums = [100, 4, 200, 1, 3, 2]` → `4` (the sequence 1, 2, 3, 4).

## Brute force

### Explanation
For each number, count how far the consecutive run goes upward by searching the array for `x + 1`, `x + 2`, and so on. Keep the longest run.

### Pseudocode
```text
best = 0
for x in nums:
    length = 1
    while (x + length) is in nums:       # linear search
        length += 1
    best = max(best, length)
return best
```

**Time:** O(n²) with linear searches · **Space:** O(1)

## Optimized (hash set, start only at run beginnings)

### Explanation
Put all numbers in a set. A number can only start a run if `x - 1` is not in the set. For each such start, count upward using set lookups. Every number is visited at most twice overall, so the total work is linear.

### Pseudocode
```text
values = set(nums)
best = 0
for x in values:
    if (x - 1) is not in values:        # x is the start of a run
        length = 1
        while (x + length) is in values:
            length += 1
        best = max(best, length)
return best
```

**Time:** O(n) · **Space:** O(n)

## Code

### Brute force

**JavaScript**

```javascript
function longestConsecutive(nums) {
  let best = 0
  for (const x of nums) {
    let length = 1
    while (nums.includes(x + length)) length++
    best = Math.max(best, length)
  }
  return nums.length ? best : 0
}
```

**Python**

```python
def longestConsecutive(nums):
    best = 0
    for x in nums:
        length = 1
        while x + length in nums:
            length += 1
        best = max(best, length)
    return best if nums else 0
```

### Optimized

**JavaScript**

```javascript
function longestConsecutive(nums) {
  const values = new Set(nums)
  let best = 0
  for (const x of values) {
    if (values.has(x - 1)) continue
    let length = 1
    while (values.has(x + length)) length++
    best = Math.max(best, length)
  }
  return best
}
```

**Python**

```python
def longestConsecutive(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 in values:
            continue
        length = 1
        while x + length in values:
            length += 1
        best = max(best, length)
    return best
```
