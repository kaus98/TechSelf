---
title: "Sliding Window Maximum"
category: "Sliding Window"
difficulty: "Hard"
importance: "Medium"
companies: ["Citadel", "Cohesity", "LINE", "Zenefits", "blinkit", "Nutanix"]
tags: ["array", "deque", "sliding window"]
---

## Problem

Given an array `nums` and a window size `k`, return the maximum value in each window as the window slides from left to right.

**Example:** `nums = [1, 3, -1, -3, 5, 3, 6, 7]`, `k = 3` → `[3, 3, 5, 5, 6, 7]`.

## Brute force

### Explanation
For each window of size `k`, scan all its elements to find the maximum.

### Pseudocode
```text
result = empty list
for start from 0 to n - k:
    best = nums[start]
    for i from start to start + k - 1:
        best = max(best, nums[i])
    append best to result
return result
```

**Time:** O(n · k) · **Space:** O(1) extra

## Optimized (monotonic deque)

### Explanation
Keep a deque of indices whose values are in decreasing order. The front is always the index of the current window's maximum. When a new value arrives, remove smaller values from the back, since they can never be a maximum while the new value is in the window. Remove the front when it slides out of the window.

### Pseudocode
```text
dq = empty deque                    # indices, values decreasing
result = empty list
for i from 0 to n - 1:
    while dq is not empty and nums[dq.back] <= nums[i]: pop back
    push i onto back
    if dq.front <= i - k: pop front  # left the window
    if i >= k - 1: append nums[dq.front] to result
return result
```

**Time:** O(n) · **Space:** O(k)

## Code

### Brute force

**JavaScript**

```javascript
function maxSlidingWindow(nums, k) {
  const result = []
  for (let start = 0; start + k <= nums.length; start++) {
    let best = -Infinity
    for (let i = start; i < start + k; i++) best = Math.max(best, nums[i])
    result.push(best)
  }
  return result
}
```

**Python**

```python
def maxSlidingWindow(nums, k):
    return [max(nums[start:start + k]) for start in range(len(nums) - k + 1)]
```

### Optimized

**JavaScript**

```javascript
function maxSlidingWindow(nums, k) {
  const dq = []
  const result = []
  for (let i = 0; i < nums.length; i++) {
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop()
    dq.push(i)
    if (dq[0] <= i - k) dq.shift()
    if (i >= k - 1) result.push(nums[dq[0]])
  }
  return result
}
```

**Python**

```python
from collections import deque

def maxSlidingWindow(nums, k):
    dq = deque()
    result = []
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result
```
