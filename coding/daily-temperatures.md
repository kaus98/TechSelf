---
title: "Daily Temperatures"
category: "Stacks"
difficulty: "Medium"
importance: "Medium"
companies: ["Disney", "Agoda", "Zoho", "Grab", "Anduril", "Chime"]
tags: ["stack", "monotonic stack", "array"]
---

## Problem

Given an array `temperatures`, return an array `answer` where `answer[i]` is the number of days you must wait after day `i` for a warmer temperature. If there is none, use `0`.

**Example:** `[73, 74, 75, 71, 69, 72, 76, 73]` → `[1, 1, 4, 2, 1, 1, 0, 0]`.

## Brute force

### Explanation
For each day, scan forward until you find a warmer day. The distance to that day is the answer.

### Pseudocode
```text
for i from 0 to n - 1:
    answer[i] = 0
    for j from i + 1 to n - 1:
        if temperatures[j] > temperatures[i]:
            answer[i] = j - i
            break
return answer
```

**Time:** O(n²) · **Space:** O(1) extra (not counting the output)

## Optimized (monotonic stack)

### Explanation
Keep a stack of day indices whose temperatures are still waiting for a warmer day, with temperatures decreasing from bottom to top. When a warmer day arrives, it resolves every waiting day that is colder than it. Each day is pushed and popped once.

### Pseudocode
```text
answer = array of n zeros
stack = empty list               # indices of days waiting for a warmer day
for i from 0 to n - 1:
    while stack is not empty and temperatures[i] > temperatures[top of stack]:
        j = pop from stack
        answer[j] = i - j
    push i onto stack
return answer
```

**Time:** O(n) · **Space:** O(n)

## Code

### Brute force

**JavaScript**

```javascript
function dailyTemperatures(temperatures) {
  return temperatures.map((t, i) => {
    for (let j = i + 1; j < temperatures.length; j++) {
      if (temperatures[j] > t) return j - i
    }
    return 0
  })
}
```

**Python**

```python
def dailyTemperatures(temperatures):
    result = []
    for i, t in enumerate(temperatures):
        days = 0
        for j in range(i + 1, len(temperatures)):
            if temperatures[j] > t:
                days = j - i
                break
        result.append(days)
    return result
```

### Optimized

**JavaScript**

```javascript
function dailyTemperatures(temperatures) {
  const answer = Array(temperatures.length).fill(0)
  const stack = []
  for (let i = 0; i < temperatures.length; i++) {
    while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const j = stack.pop()
      answer[j] = i - j
    }
    stack.push(i)
  }
  return answer
}
```

**Python**

```python
def dailyTemperatures(temperatures):
    answer = [0] * len(temperatures)
    stack = []
    for i, t in enumerate(temperatures):
        while stack and t > temperatures[stack[-1]]:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
    return answer
```
