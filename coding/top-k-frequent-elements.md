---
title: "Top K Frequent Elements"
category: "Arrays & Hashing"
difficulty: "Medium"
importance: "Medium"
companies: ["Disney", "Pocket Gems", "Roku", "Yelp", "SoFi", "Chewy"]
tags: ["array", "hash map", "bucket sort", "heap"]
---

## Problem

Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return them in any order.

**Example:** `nums = [1, 1, 1, 2, 2, 3]`, `k = 2` → `[1, 2]`.

## Brute force

### Explanation
Count how often each value appears. Sort the distinct values by count, highest first, and take the first `k`.

### Pseudocode
```text
counts = frequency map of nums
values = keys of counts sorted by counts[value], descending
return first k values of values
```

**Time:** O(n log n) · **Space:** O(n)

## Optimized (bucket sort)

### Explanation
A value can appear at most `n` times, so create `n + 1` buckets indexed by frequency. Put each value into the bucket for its count. Walk the buckets from the highest frequency down and collect values until you have `k`.

### Pseudocode
```text
counts = frequency map of nums
buckets = array of n + 1 empty lists
for value, count in counts:
    append value to buckets[count]
result = empty list
for f from n down to 0:
    for value in buckets[f]:
        append value to result
        if size of result == k: return result
```

**Time:** O(n) · **Space:** O(n)

## Code

### Brute force

**JavaScript**

```javascript
function topKFrequent(nums, k) {
  const counts = new Map()
  for (const x of nums) counts.set(x, (counts.get(x) || 0) + 1)
  return [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a)).slice(0, k)
}
```

**Python**

```python
def topKFrequent(nums, k):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    return sorted(counts, key=lambda x: -counts[x])[:k]
```

### Optimized

**JavaScript**

```javascript
function topKFrequent(nums, k) {
  const counts = new Map()
  for (const x of nums) counts.set(x, (counts.get(x) || 0) + 1)
  const buckets = Array.from({ length: nums.length + 1 }, () => [])
  for (const [value, count] of counts) buckets[count].push(value)
  const result = []
  for (let f = nums.length; f >= 0 && result.length < k; f--) {
    for (const value of buckets[f]) {
      if (result.length < k) result.push(value)
    }
  }
  return result
}
```

**Python**

```python
def topKFrequent(nums, k):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    buckets = [[] for _ in range(len(nums) + 1)]
    for value, count in counts.items():
        buckets[count].append(value)
    result = []
    for f in range(len(nums), -1, -1):
        for value in buckets[f]:
            if len(result) < k:
                result.append(value)
    return result
```
