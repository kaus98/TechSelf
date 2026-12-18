---
title: "Move Zeroes"
category: "Two Pointers"
difficulty: "Easy"
importance: "Medium"
companies: ["LTI", "Sigmoid", "EPAM Systems", "Chewy", "oyo", "Wix"]
tags: ["array", "two pointers"]
---

## Problem

Given an integer array `nums`, move all `0`s to the end while keeping the relative order of the non-zero elements. Do this in place.

**Example:** `[0, 1, 0, 3, 12]` → `[1, 3, 12, 0, 0]`.

## Brute force

### Explanation
Copy the non-zero elements into a new array in order, then fill the rest with zeros and copy everything back.

### Pseudocode
```text
result = empty list
for x in nums:
    if x != 0: append x to result
while length of result < n: append 0 to result
copy result back into nums
```

**Time:** O(n) · **Space:** O(n) for the extra array

## Optimized (two pointers, in place)

### Explanation
Keep a `write` index for where the next non-zero value should go. Scan the array; each non-zero value is copied to `write` and `write` advances. At the end, fill everything from `write` onward with zeros.

### Pseudocode
```text
write = 0
for read from 0 to n - 1:
    if nums[read] != 0:
        nums[write] = nums[read]
        write += 1
for i from write to n - 1:
    nums[i] = 0
```

**Time:** O(n) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function moveZeroes(nums) {
  const nonZero = nums.filter(x => x !== 0)
  for (let i = 0; i < nums.length; i++) {
    nums[i] = i < nonZero.length ? nonZero[i] : 0
  }
}
```

**Python**

```python
def moveZeroes(nums):
    non_zero = [x for x in nums if x != 0]
    for i in range(len(nums)):
        nums[i] = non_zero[i] if i < len(non_zero) else 0
```

### Optimized

**JavaScript**

```javascript
function moveZeroes(nums) {
  let write = 0
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) nums[write++] = nums[read]
  }
  for (let i = write; i < nums.length; i++) nums[i] = 0
}
```

**Python**

```python
def moveZeroes(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write] = nums[read]
            write += 1
    for i in range(write, len(nums)):
        nums[i] = 0
```
