---
title: "House Robber"
category: "Dynamic Programming"
difficulty: "Medium"
importance: "Medium"
companies: ["CARS24", "Freecharge", "Cisco", "Databricks", "Grab", "Datadog"]
tags: ["array", "dynamic programming"]
---

## Problem

You are robbing houses along a street. Each house has an amount of money. You cannot rob two adjacent houses (they would trigger the alarm). Return the maximum amount you can rob.

**Example:** `nums = [2, 7, 9, 3, 1]` → `12` (rob 2, 9 and 1).

## Brute force

### Explanation
At each house, decide to rob it or skip it. If you rob it, the next house you can consider is two positions away. If you skip it, the next is one position away. Try both choices recursively and keep the better total. The same subproblems are solved many times.

### Pseudocode
```text
best(i):
    if i >= n: return 0
    return max(nums[i] + best(i + 2), best(i + 1))
return best(0)
```

**Time:** O(2ⁿ) · **Space:** O(n) for the call stack

## Optimized (dynamic programming)

### Explanation
Let `best(i)` be the best total using houses up to `i`. Either house `i` is skipped (`best(i - 1)`), or it is robbed together with the best from two houses earlier (`nums[i] + best(i - 2)`). Only the last two results are needed, so two variables are enough.

### Pseudocode
```text
prev2 = 0                  # best using nothing before the current house
prev1 = 0                  # best using houses so far
for x in nums:
    current = max(prev1, prev2 + x)
    prev2 = prev1
    prev1 = current
return prev1
```

**Time:** O(n) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function rob(nums) {
  const best = i => (i >= nums.length ? 0 : Math.max(nums[i] + best(i + 2), best(i + 1)))
  return best(0)
}
```

**Python**

```python
def rob(nums):
    def best(i):
        if i >= len(nums):
            return 0
        return max(nums[i] + best(i + 2), best(i + 1))
    return best(0)
```

### Optimized

**JavaScript**

```javascript
function rob(nums) {
  let prev2 = 0
  let prev1 = 0
  for (const x of nums) {
    const current = Math.max(prev1, prev2 + x)
    prev2 = prev1
    prev1 = current
  }
  return prev1
}
```

**Python**

```python
def rob(nums):
    prev2 = prev1 = 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1
```
