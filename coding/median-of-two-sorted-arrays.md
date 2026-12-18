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
