---
title: "Valid Parentheses"
category: "Stacks"
difficulty: "Easy"
importance: "High"
companies: ["Chewy", "FreshWorks", "Intuit", "Odoo", "Tripadvisor", "Zenefits"]
tags: ["stack", "string"]
---

## Problem

Given a string `s` containing only the characters `()[]{}`, decide whether it is valid. A string is valid if every opening bracket is closed by the same type of bracket, in the correct order.

**Example:** `s = "([]{})"` → `true`. `s = "(]"` → `false`.

## Brute force

### Explanation
Repeatedly remove a matching pair (`()`, `[]`, or `{}`) from the string until nothing can be removed. The string is valid if it ends up empty.

### Pseudocode
```text
while s contains "()" or "[]" or "{}":
    remove the first such pair from s
return s is empty
```

**Time:** O(n²) in the worst case (each removal rebuilds the string) · **Space:** O(n)

## Optimized (stack)

### Explanation
Push each opening bracket onto a stack. When you see a closing bracket, the most recent unmatched opening bracket must be on top of the stack, and it must be the matching type. If the stack is empty at the end, every bracket was matched.

### Pseudocode
```text
match = {')': '(', ']': '[', '}': '{'}
stack = empty list
for each character c in s:
    if c is an opening bracket:
        push c onto stack
    else:
        if stack is empty or top of stack != match[c]:
            return false
        pop from stack
return stack is empty
```

**Time:** O(n) · **Space:** O(n)

## Code

### Brute force

**JavaScript**

```javascript
function isValid(s) {
  let prev
  do {
    prev = s
    s = s.replace('()', '').replace('[]', '').replace('{}', '')
  } while (s !== prev)
  return s === ''
}
```

**Python**

```python
def isValid(s):
    while True:
        prev = s
        s = s.replace('()', '').replace('[]', '').replace('{}', '')
        if s == prev:
            break
    return s == ''
```

### Optimized

**JavaScript**

```javascript
function isValid(s) {
  const match = { ')': '(', ']': '[', '}': '{' }
  const stack = []
  for (const c of s) {
    if (c in match) {
      if (stack.pop() !== match[c]) return false
    } else {
      stack.push(c)
    }
  }
  return stack.length === 0
}
```

**Python**

```python
def isValid(s):
    match = {')': '(', ']': '[', '}': '{'}
    stack = []
    for c in s:
        if c in match:
            if not stack or stack.pop() != match[c]:
                return False
        else:
            stack.append(c)
    return not stack
```
