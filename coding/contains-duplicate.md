---
title: "Contains Duplicate"
category: "Arrays & Hashing"
difficulty: "Easy"
importance: "Low"
companies: ["Yahoo", "Netflix", "Capgemini", "Airbnb", "tcs", "ZScaler"]
tags: ["array", "hash set"]
---

## Problem

Given an integer array `nums`, return `true` if any value appears at least twice, and `false` if every value is distinct.

**Example:** `nums = [1, 2, 3, 1]` → `true`.

## Brute force

### Explanation
Compare every pair of elements. If any two are equal, return `true`.

### Pseudocode
```text
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        if nums[i] == nums[j]: return true
return false
```

**Time:** O(n²) · **Space:** O(1)

## Optimized (hash set)

### Explanation
Keep a set of values seen so far. Before adding each value, check whether it is already in the set.

### Pseudocode
```text
seen = empty set
for x in nums:
    if x is in seen: return true
    add x to seen
return false
```

**Time:** O(n) · **Space:** O(n)

## Code

### Brute force

**JavaScript**

```javascript
function containsDuplicate(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) return true
    }
  }
  return false
}
```

**Python**

```python
def containsDuplicate(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False
```

### Optimized

**JavaScript**

```javascript
function containsDuplicate(nums) {
  const seen = new Set()
  for (const x of nums) {
    if (seen.has(x)) return true
    seen.add(x)
  }
  return false
}
```

**Python**

```python
def containsDuplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False
```
