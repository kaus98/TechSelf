---
title: "Search in Rotated Sorted Array"
category: "Binary Search"
difficulty: "Medium"
importance: "Medium"
companies: ["Cohesity", "Delhivery", "Tinkoff", "Grammarly", "Autodesk", "Walmart Labs"]
tags: ["array", "binary search"]
---

## Problem

An ascending sorted array of distinct integers has been rotated at some unknown pivot (for example `[0,1,2,4,5,6,7]` becomes `[4,5,6,7,0,1,2]`). Given `nums` and a `target`, return the index of `target`, or `-1`. The algorithm must run in O(log n) time.

**Example:** `nums = [4,5,6,7,0,1,2]`, `target = 0` → `4`.

## Brute force

### Explanation
Scan the array from left to right and return the index of the first match.

### Pseudocode
```text
for i from 0 to n - 1:
    if nums[i] == target: return i
return -1
```

**Time:** O(n) · **Space:** O(1)

## Optimized (modified binary search)

### Explanation
At any middle index, at least one half (left or right of `mid`) is sorted. Check which half is sorted. If `target` lies within the sorted half's range, search that half. Otherwise search the other half. Each step still halves the range.

### Pseudocode
```text
low = 0, high = n - 1
while low <= high:
    mid = (low + high) // 2
    if nums[mid] == target: return mid
    if nums[low] <= nums[mid]:                       # left half is sorted
        if nums[low] <= target < nums[mid]: high = mid - 1
        else: low = mid + 1
    else:                                            # right half is sorted
        if nums[mid] < target <= nums[high]: low = mid + 1
        else: high = mid - 1
return -1
```

**Time:** O(log n) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function searchRotated(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) return i
  }
  return -1
}
```

**Python**

```python
def searchRotated(nums, target):
    for i, x in enumerate(nums):
        if x == target:
            return i
    return -1
```

### Optimized

**JavaScript**

```javascript
function searchRotated(nums, target) {
  let low = 0
  let high = nums.length - 1
  while (low <= high) {
    const mid = (low + high) >> 1
    if (nums[mid] === target) return mid
    if (nums[low] <= nums[mid]) {
      if (nums[low] <= target && target < nums[mid]) high = mid - 1
      else low = mid + 1
    } else {
      if (nums[mid] < target && target <= nums[high]) low = mid + 1
      else high = mid - 1
    }
  }
  return -1
}
```

**Python**

```python
def searchRotated(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[low] <= nums[mid]:
            if nums[low] <= target < nums[mid]:
                high = mid - 1
            else:
                low = mid + 1
        else:
            if nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1
    return -1
```
