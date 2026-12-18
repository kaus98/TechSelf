---
title: "Subarray Sum Equals K"
category: "Arrays & Hashing"
difficulty: "Medium"
importance: "Medium"
companies: ["Meta", "Accenture", "Yandex", "AMD", "Infosys", "IBM"]
tags: ["array", "prefix sum", "hash map"]
---

## Problem

Given an integer array `nums` and an integer `k`, return the number of contiguous subarrays whose sum equals `k`. The numbers can be negative.

**Example:** `nums = [1, 1, 1]`, `k = 2` → `2`.

## Brute force

### Explanation
Try every subarray. For each start index, extend the end one element at a time, keeping a running sum, and count the sums equal to `k`.

### Pseudocode
```text
count = 0
for start from 0 to n - 1:
    total = 0
    for end from start to n - 1:
        total += nums[end]
        if total == k: count += 1
return count
```

**Time:** O(n²) · **Space:** O(1)

## Optimized (prefix sums with a hash map)

### Explanation
Let `prefix` be the running sum up to the current index. A subarray ending here sums to `k` exactly when some earlier prefix equals `prefix - k`. Store how many times each prefix sum has appeared, starting with `0` once.

### Pseudocode
```text
seen = map with {0: 1}
prefix = 0
count = 0
for x in nums:
    prefix += x
    count += seen[prefix - k] (or 0)
    seen[prefix] += 1
return count
```

**Time:** O(n) · **Space:** O(n)

## Code

### Brute force

**JavaScript**

```javascript
function subarraySum(nums, k) {
  let count = 0
  for (let start = 0; start < nums.length; start++) {
    let total = 0
    for (let end = start; end < nums.length; end++) {
      total += nums[end]
      if (total === k) count++
    }
  }
  return count
}
```

**Python**

```python
def subarraySum(nums, k):
    count = 0
    for start in range(len(nums)):
        total = 0
        for end in range(start, len(nums)):
            total += nums[end]
            if total == k:
                count += 1
    return count
```

### Optimized

**JavaScript**

```javascript
function subarraySum(nums, k) {
  const seen = new Map([[0, 1]])
  let prefix = 0
  let count = 0
  for (const x of nums) {
    prefix += x
    count += seen.get(prefix - k) || 0
    seen.set(prefix, (seen.get(prefix) || 0) + 1)
  }
  return count
}
```

**Python**

```python
def subarraySum(nums, k):
    seen = {0: 1}
    prefix = count = 0
    for x in nums:
        prefix += x
        count += seen.get(prefix - k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return count
```
