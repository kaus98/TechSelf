---
title: "Koko Eating Bananas"
category: "Binary Search"
difficulty: "Medium"
importance: "Medium"
companies: ["Trexquant", "oyo", "Nokia", "Ripple", "Turing", "DoorDash"]
tags: ["array", "binary search"]
---

## Problem

Koko has piles of bananas, `piles[i]` in each pile, and `h` hours. Each hour she picks one pile and eats up to `k` bananas from it. If the pile has fewer than `k`, she eats them all and does not eat more that hour. Return the minimum integer speed `k` that lets her finish within `h` hours.

**Example:** `piles = [3, 6, 7, 11]`, `h = 8` → `4`.

## Brute force

### Explanation
Try every speed from 1 up to the largest pile. For each speed, compute the hours needed (each pile takes `ceil(pile / speed)` hours). Return the first speed that fits within `h`.

### Pseudocode
```text
for speed from 1 to max(piles):
    hours = sum of ceil(pile / speed) for each pile
    if hours <= h: return speed
```

**Time:** O(max(piles) · n) · **Space:** O(1)

## Optimized (binary search on the answer)

### Explanation
Feasibility only gets better as the speed grows, so the answers are monotonic: all speeds above some threshold work, and all below fail. Binary-search for the smallest speed that works, using the hours formula as the check.

### Pseudocode
```text
low = 1, high = max(piles)
while low < high:
    mid = (low + high) // 2
    hours = sum of ceil(pile / mid) for each pile
    if hours <= h: high = mid
    else: low = mid + 1
return low
```

**Time:** O(n · log(max(piles))) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function minEatingSpeed(piles, h) {
  for (let k = 1; ; k++) {
    const hours = piles.reduce((sum, p) => sum + Math.ceil(p / k), 0)
    if (hours <= h) return k
  }
}
```

**Python**

```python
def minEatingSpeed(piles, h):
    k = 1
    while sum(-(-p // k) for p in piles) > h:
        k += 1
    return k
```

### Optimized

**JavaScript**

```javascript
function minEatingSpeed(piles, h) {
  let low = 1
  let high = Math.max(...piles)
  while (low < high) {
    const mid = (low + high) >> 1
    const hours = piles.reduce((sum, p) => sum + Math.ceil(p / mid), 0)
    if (hours <= h) high = mid
    else low = mid + 1
  }
  return low
}
```

**Python**

```python
def minEatingSpeed(piles, h):
    low, high = 1, max(piles)
    while low < high:
        mid = (low + high) // 2
        if sum(-(-p // mid) for p in piles) <= h:
            high = mid
        else:
            low = mid + 1
    return low
```
