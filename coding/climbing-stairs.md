---
title: "Climbing Stairs"
category: "Dynamic Programming"
difficulty: "Easy"
importance: "Medium"
companies: ["HPE", "HSBC", "Adobe", "Rakuten", "Grammarly", "Zoho"]
tags: ["dynamic programming", "recursion"]
---

## Problem

You are climbing a staircase with `n` steps. Each time you can climb 1 or 2 steps. Return the number of distinct ways to reach the top.

**Example:** `n = 3` → `3` (1+1+1, 1+2, 2+1).

## Brute force

### Explanation
Use the recurrence `ways(n) = ways(n - 1) + ways(n - 2)`, with `ways(1) = 1` and `ways(2) = 2`. Compute it directly with recursion. Each call branches into two more calls, and the same subproblems are recomputed many times.

### Pseudocode
```text
ways(n):
    if n <= 2: return n
    return ways(n - 1) + ways(n - 2)
```

**Time:** O(2ⁿ) · **Space:** O(n) for the call stack

## Optimized (iterative DP)

### Explanation
The same recurrence only needs the last two values. Start from the bottom and keep just those two numbers, so each step is computed once.

### Pseudocode
```text
if n <= 2: return n
prev2 = 1        # ways(1)
prev1 = 2        # ways(2)
for i from 3 to n:
    current = prev1 + prev2
    prev2 = prev1
    prev1 = current
return prev1
```

**Time:** O(n) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function climbStairs(n) {
  const ways = k => (k <= 2 ? k : ways(k - 1) + ways(k - 2))
  return ways(n)
}
```

**Python**

```python
def climbStairs(n):
    def ways(k):
        return k if k <= 2 else ways(k - 1) + ways(k - 2)
    return ways(n)
```

### Optimized

**JavaScript**

```javascript
function climbStairs(n) {
  if (n <= 2) return n
  let prev2 = 1
  let prev1 = 2
  for (let i = 3; i <= n; i++) {
    const current = prev1 + prev2
    prev2 = prev1
    prev1 = current
  }
  return prev1
}
```

**Python**

```python
def climbStairs(n):
    if n <= 2:
        return n
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1
```
