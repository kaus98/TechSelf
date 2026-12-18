---
title: "Median of Two Sorted Arrays"
category: "Binary Search"
difficulty: "Hard"
importance: "Medium"
companies: ["Rippling", "Zenefits", "Yahoo", "Dropbox", "Adobe", "Goldman Sachs"]
tags: ["array", "binary search", "divide and conquer"]
---

## Problem

Given two sorted arrays `nums1` and `nums2`, return the median of the combined sorted sequence. The algorithm should run in O(log(m + n)) time.

**Example:** `nums1 = [1, 3]`, `nums2 = [2]` → `2.0`. `nums1 = [1, 2]`, `nums2 = [3, 4]` → `2.5`.

## Brute force

### Explanation
Merge the two sorted arrays into one sorted array, then read the middle element (or the average of the two middle elements).

### Pseudocode
```text
merged = merge nums1 and nums2 in sorted order
total = length of merged
if total is odd: return merged[total // 2]
return (merged[total // 2 - 1] + merged[total // 2]) / 2
```

**Time:** O(m + n) · **Space:** O(m + n)

## Optimized (binary search on a partition)

### Explanation
Binary-search on the smaller array. Choose a split point in it, and the matching split point in the other array is determined by the total length. The split is correct when every element on the left side is at most every element on the right side. Adjust the split until it is correct, then the median is computed from the elements at the boundary.

### Pseudocode
```text
make A the smaller array, B the other
low = 0, high = length of A
half = (length of A + length of B + 1) // 2
while low <= high:
    i = (low + high) // 2                 # elements taken from A
    j = half - i                          # elements taken from B
    A_left = A[i-1] or -infinity, A_right = A[i] or +infinity
    B_left = B[j-1] or -infinity, B_right = B[j] or +infinity
    if A_left <= B_right and B_left <= A_right:
        if total length is odd: return max(A_left, B_left)
        return (max(A_left, B_left) + min(A_right, B_right)) / 2
    if A_left > B_right: high = i - 1
    else: low = i + 1
```

**Time:** O(log min(m, n)) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function findMedianSortedArrays(nums1, nums2) {
  const all = [...nums1, ...nums2].sort((a, b) => a - b)
  const mid = Math.floor(all.length / 2)
  return all.length % 2 ? all[mid] : (all[mid - 1] + all[mid]) / 2
}
```

**Python**

```python
def findMedianSortedArrays(nums1, nums2):
    all_nums = sorted(nums1 + nums2)
    mid = len(all_nums) // 2
    return all_nums[mid] if len(all_nums) % 2 else (all_nums[mid - 1] + all_nums[mid]) / 2
```

### Optimized

**JavaScript**

```javascript
function findMedianSortedArrays(nums1, nums2) {
  let A = nums1
  let B = nums2
  if (A.length > B.length) [A, B] = [B, A]
  const m = A.length
  const n = B.length
  const half = Math.floor((m + n + 1) / 2)
  let lo = 0
  let hi = m
  while (lo <= hi) {
    const i = Math.floor((lo + hi) / 2)
    const j = half - i
    const aLeft = i > 0 ? A[i - 1] : -Infinity
    const aRight = i < m ? A[i] : Infinity
    const bLeft = j > 0 ? B[j - 1] : -Infinity
    const bRight = j < n ? B[j] : Infinity
    if (aLeft <= bRight && bLeft <= aRight) {
      if ((m + n) % 2 === 1) return Math.max(aLeft, bLeft)
      return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2
    }
    if (aLeft > bRight) hi = i - 1
    else lo = i + 1
  }
  return 0
}
```

**Python**

```python
def findMedianSortedArrays(nums1, nums2):
    A, B = nums1, nums2
    if len(A) > len(B):
        A, B = B, A
    m, n = len(A), len(B)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        a_left = A[i - 1] if i > 0 else float('-inf')
        a_right = A[i] if i < m else float('inf')
        b_left = B[j - 1] if j > 0 else float('-inf')
        b_right = B[j] if j < n else float('inf')
        if a_left <= b_right and b_left <= a_right:
            if (m + n) % 2 == 1:
                return max(a_left, b_left)
            return (max(a_left, b_left) + min(a_right, b_right)) / 2
        if a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1
    return 0
```
