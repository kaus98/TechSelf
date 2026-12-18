---
title: "Largest Rectangle in Histogram"
category: "Stacks"
difficulty: "Hard"
importance: "Medium"
companies: ["thoughtspot", "Coupang", "Myntra", "Visa", "Flipkart", "BitGo"]
tags: ["stack", "monotonic stack", "array"]
---

## Problem

Given an array `heights` where each value is the height of a bar of width 1 in a histogram, return the area of the largest rectangle that fits entirely inside the histogram.

**Example:** `heights = [2, 1, 5, 6, 2, 3]` → `10` (the bars of height 5 and 6 form a rectangle 2 wide and 5 tall).

## Brute force

### Explanation
For each bar, treat its height as the rectangle height. Expand left and right while the neighbouring bars are at least that tall. The width is the number of bars covered. Keep the largest area.

### Pseudocode
```text
best = 0
for i from 0 to n - 1:
    left = i
    while left > 0 and heights[left - 1] >= heights[i]: left -= 1
    right = i
    while right < n - 1 and heights[right + 1] >= heights[i]: right += 1
    best = max(best, heights[i] * (right - left + 1))
return best
```

**Time:** O(n²) · **Space:** O(1)

## Optimized (monotonic stack)

### Explanation
Keep a stack of bar indices with increasing heights. When a bar is shorter than the bar on top of the stack, the top bar cannot extend any further right, so its rectangle is finished. Pop it and compute its area, using the current index as the right boundary and the new top of the stack as the left boundary. A sentinel bar of height 0 at the end flushes the stack.

### Pseudocode
```text
stack = empty list               # indices with increasing heights
best = 0
for i from 0 to n (inclusive, with heights[n] = 0):
    h = heights[i] (0 for the sentinel)
    while stack is not empty and heights[top of stack] >= h:
        top = pop from stack
        height = heights[top]
        left = (new top of stack) + 1 if stack is not empty else 0
        width = i - left
        best = max(best, height * width)
    push i onto stack
return best
```

**Time:** O(n) · **Space:** O(n)

## Code

### Brute force

**JavaScript**

```javascript
function largestRectangleArea(heights) {
  let best = 0
  for (let i = 0; i < heights.length; i++) {
    let left = i
    while (left > 0 && heights[left - 1] >= heights[i]) left--
    let right = i
    while (right < heights.length - 1 && heights[right + 1] >= heights[i]) right++
    best = Math.max(best, heights[i] * (right - left + 1))
  }
  return best
}
```

**Python**

```python
def largestRectangleArea(heights):
    best = 0
    for i in range(len(heights)):
        left = i
        while left > 0 and heights[left - 1] >= heights[i]:
            left -= 1
        right = i
        while right < len(heights) - 1 and heights[right + 1] >= heights[i]:
            right += 1
        best = max(best, heights[i] * (right - left + 1))
    return best
```

### Optimized

**JavaScript**

```javascript
function largestRectangleArea(heights) {
  const stack = []
  let best = 0
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i]
    while (stack.length && heights[stack[stack.length - 1]] >= h) {
      const top = stack.pop()
      const left = stack.length ? stack[stack.length - 1] + 1 : 0
      best = Math.max(best, heights[top] * (i - left))
    }
    stack.push(i)
  }
  return best
}
```

**Python**

```python
def largestRectangleArea(heights):
    stack = []
    best = 0
    for i in range(len(heights) + 1):
        h = 0 if i == len(heights) else heights[i]
        while stack and heights[stack[-1]] >= h:
            top = stack.pop()
            left = stack[-1] + 1 if stack else 0
            best = max(best, heights[top] * (i - left))
        stack.append(i)
    return best
```
