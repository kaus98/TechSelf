---
title: "Min Stack"
category: "Stacks"
difficulty: "Medium"
importance: "Medium"
companies: ["Paytm", "Zenefits", "Odoo", "Sigmoid", "Snap", "Tinkoff"]
tags: ["stack", "design"]
---

## Problem

Design a stack that supports `push`, `pop`, `top`, and `getMin`, where `getMin` returns the smallest value in the stack. All operations should run in constant time.

## Brute force

### Explanation
Store the values in a plain stack. For `getMin`, scan every value in the stack and return the smallest. The other operations are simple.

### Pseudocode
```text
push(x): values.append(x)
pop(): values.removeLast()
top(): return values.last
getMin():
    smallest = values[0]
    for v in values: smallest = min(smallest, v)
    return smallest
```

**Time:** `getMin` is O(n); other operations O(1) · **Space:** O(n)

## Optimized (auxiliary minimum stack)

### Explanation
Keep a second stack of minimums. When pushing `x`, also push `min(x, current minimum)`. The top of the second stack is always the minimum of everything currently in the main stack. Pop from both stacks together.

### Pseudocode
```text
values = empty stack
mins = empty stack
push(x):
    values.push(x)
    mins.push(min(x, mins.top or x))
pop():
    values.pop(); mins.pop()
top(): return values.top
getMin(): return mins.top
```

**Time:** O(1) for every operation · **Space:** O(n)

## Code

### Brute force

**JavaScript**

```javascript
class MinStack {
  constructor() { this.values = [] }
  push(val) { this.values.push(val) }
  pop() { this.values.pop() }
  top() { return this.values[this.values.length - 1] }
  getMin() { return Math.min(...this.values) }
}
```

**Python**

```python
class MinStack:
    def __init__(self):
        self.values = []
    def push(self, val):
        self.values.append(val)
    def pop(self):
        self.values.pop()
    def top(self):
        return self.values[-1]
    def getMin(self):
        return min(self.values)
```

### Optimized

**JavaScript**

```javascript
class MinStack {
  constructor() {
    this.values = []
    this.mins = []
  }
  push(val) {
    this.values.push(val)
    const current = this.mins.length ? this.mins[this.mins.length - 1] : val
    this.mins.push(Math.min(val, current))
  }
  pop() {
    this.values.pop()
    this.mins.pop()
  }
  top() { return this.values[this.values.length - 1] }
  getMin() { return this.mins[this.mins.length - 1] }
}
```

**Python**

```python
class MinStack:
    def __init__(self):
        self.values = []
        self.mins = []
    def push(self, val):
        self.values.append(val)
        current = self.mins[-1] if self.mins else val
        self.mins.append(min(val, current))
    def pop(self):
        self.values.pop()
        self.mins.pop()
    def top(self):
        return self.values[-1]
    def getMin(self):
        return self.mins[-1]
```
