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
