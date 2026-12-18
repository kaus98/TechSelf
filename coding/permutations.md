---
title: "Permutations"
category: "Backtracking"
difficulty: "Medium"
importance: "Low"
companies: ["Workday", "Arista Networks", "Booking.com", "Microstrategy", "Zomato", "Qualcomm"]
tags: ["array", "backtracking", "recursion"]
---

## Problem

Given an array `nums` of distinct integers, return all possible permutations (every ordering of all the numbers).

**Example:** `[1, 2, 3]` → `[[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]`.

## Brute force

### Explanation
Build permutations level by level. Start with the empty ordering. For each new number, insert it into every possible position of every permutation built so far. After all numbers are inserted, you have every permutation. This creates many intermediate lists.

### Pseudocode
```text
perms = [[]]
for x in nums:
    new_perms = empty list
    for p in perms:
        for position from 0 to length of p:
            add a copy of p with x inserted at position to new_perms
    perms = new_perms
return perms
```

**Time:** O(n · n!) · **Space:** O(n · n!) for the intermediate lists

## Optimized (backtracking with swaps)

### Explanation
Fix one position at a time. For position `i`, try each remaining number by swapping it into place, recurse on `i + 1`, then swap back. Only the current arrangement is kept in memory.

### Pseudocode
```text
function build(i):
    if i == n:
        record a copy of nums
        return
    for j from i to n - 1:
        swap nums[i] and nums[j]
        build(i + 1)
        swap nums[i] and nums[j]          # undo
build(0)
```

**Time:** O(n · n!) · **Space:** O(n) for the recursion (plus the output)

## Code

### Brute force

**JavaScript**

```javascript
function permute(nums) {
  let perms = [[]]
  for (const x of nums) {
    const next = []
    for (const p of perms) {
      for (let pos = 0; pos <= p.length; pos++) {
        next.push([...p.slice(0, pos), x, ...p.slice(pos)])
      }
    }
    perms = next
  }
  return perms
}
```

**Python**

```python
def permute(nums):
    perms = [[]]
    for x in nums:
        perms = [p[:pos] + [x] + p[pos:] for p in perms for pos in range(len(p) + 1)]
    return perms
```

### Optimized

**JavaScript**

```javascript
function permute(nums) {
  const out = []
  const build = i => {
    if (i === nums.length) {
      out.push([...nums])
      return
    }
    for (let j = i; j < nums.length; j++) {
      ;[nums[i], nums[j]] = [nums[j], nums[i]]
      build(i + 1)
      ;[nums[i], nums[j]] = [nums[j], nums[i]]
    }
  }
  build(0)
  return out
}
```

**Python**

```python
def permute(nums):
    out = []

    def build(i):
        if i == len(nums):
            out.append(nums[:])
            return
        for j in range(i, len(nums)):
            nums[i], nums[j] = nums[j], nums[i]
            build(i + 1)
            nums[i], nums[j] = nums[j], nums[i]

    build(0)
    return out
```
