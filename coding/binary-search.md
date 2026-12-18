---
title: "Binary Search"
category: "Binary Search"
difficulty: "Easy"
importance: "Low"
companies: ["SAP", "Pure Storage", "Bloomberg", "Google", "Microsoft", "Amazon"]
tags: ["array", "binary search"]
---

## Problem

Given a sorted array `nums` (ascending) and a `target`, return the index of `target`, or `-1` if it is not present. The algorithm must run in O(log n) time.

**Example:** `nums = [-1, 0, 3, 5, 9, 12]`, `target = 9` → `4`.

## Brute force

### Explanation
Check each element from the start until you find the target.

### Pseudocode
```text
for i from 0 to n - 1:
    if nums[i] == target: return i
return -1
```

**Time:** O(n) · **Space:** O(1)

## Optimized (binary search)

### Explanation
Because the array is sorted, the middle element tells you which half can contain the target. Keep a search range `[low, high]`, check the middle, and discard the half that cannot contain the target. The range halves every step.

### Pseudocode
```text
low = 0, high = n - 1
while low <= high:
    mid = low + (high - low) // 2
    if nums[mid] == target: return mid
    if nums[mid] < target: low = mid + 1
    else: high = mid - 1
return -1
```

**Time:** O(log n) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function binarySearch(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) return i
  }
  return -1
}
```

**Python**

```python
def binarySearch(nums, target):
    for i in range(len(nums)):
        if nums[i] == target:
            return i
    return -1
```

### Optimized

**JavaScript**

```javascript
function binarySearch(nums, target) {
  let low = 0
  let high = nums.length - 1
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2)
    if (nums[mid] === target) return mid
    if (nums[mid] < target) low = mid + 1
    else high = mid - 1
  }
  return -1
}
```

**Python**

```python
def binarySearch(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
```
