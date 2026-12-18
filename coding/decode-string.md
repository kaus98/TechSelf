---
title: "Decode String"
category: "Stacks"
difficulty: "Medium"
importance: "Medium"
companies: ["Coupang", "Flexport", "Roku", "Tencent", "Compass", "Zoho"]
tags: ["stack", "string", "recursion"]
---

## Problem

Given an encoded string, return its decoded form. The encoding rule is `k[encoded]`, which means the content inside the brackets is repeated `k` times. Brackets can be nested.

**Example:** `"3[a2[c]]"` → `"accaccacc"`.

## Brute force

### Explanation
Repeatedly find the innermost `k[...]` (a bracket pair with no brackets inside it), replace it with its content repeated `k` times, and start again until no brackets remain.

### Pseudocode
```text
while s contains "[":
    find the first "]" and its matching "[" just before it
    read the number k directly before that "["
    replace "k[content]" with content repeated k times
return s
```

**Time:** O(n²) in the worst case (each replacement rebuilds the string) · **Space:** O(n)

## Optimized (stack)

### Explanation
Scan left to right. Push the current string and the number onto a stack when you see `[`. When you see `]`, pop the previous string and the number, and build the new current string as `previous + current × number`. Digits build up the repeat count, and letters build up the current string.

### Pseudocode
```text
stack = empty stack
current = ""
count = 0
for c in s:
    if c is a digit: count = count * 10 + digit(c)
    else if c == "[":
        push (current, count) onto stack
        current = ""
        count = 0
    else if c == "]":
        (prev, k) = pop from stack
        current = prev + current * k
    else:
        current += c
return current
```

**Time:** O(n · output length) in the worst case · **Space:** O(n)

## Code

### Brute force

**JavaScript**

```javascript
function decodeString(s) {
  const pattern = /(\d+)\[([a-z]*)\]/
  while (pattern.test(s)) {
    s = s.replace(pattern, (_, k, body) => body.repeat(Number(k)))
  }
  return s
}
```

**Python**

```python
import re

def decodeString(s):
    pattern = re.compile(r'(\d+)\[([a-z]*)\]')
    while pattern.search(s):
        s = pattern.sub(lambda m: m.group(2) * int(m.group(1)), s, count=1)
    return s
```

### Optimized

**JavaScript**

```javascript
function decodeString(s) {
  const stack = []
  let current = ''
  let count = 0
  for (const c of s) {
    if (c >= '0' && c <= '9') {
      count = count * 10 + Number(c)
    } else if (c === '[') {
      stack.push([current, count])
      current = ''
      count = 0
    } else if (c === ']') {
      const [prev, k] = stack.pop()
      current = prev + current.repeat(k)
    } else {
      current += c
    }
  }
  return current
}
```

**Python**

```python
def decodeString(s):
    stack = []
    current = ''
    count = 0
    for c in s:
        if c.isdigit():
            count = count * 10 + int(c)
        elif c == '[':
            stack.append((current, count))
            current, count = '', 0
        elif c == ']':
            prev, k = stack.pop()
            current = prev + current * k
        else:
            current += c
    return current
```
