---
title: "Palindrome Number"
category: "Math"
difficulty: "Easy"
importance: "Medium"
companies: ["Bosch", "Cognizant", "tcs", "PornHub", "Accenture", "SAP"]
tags: ["math", "integer"]
---

## Problem

Given an integer `x`, return `true` if it reads the same forwards and backwards. Negative numbers are not palindromes.

**Example:** `121` → `true`. `-121` → `false`. `10` → `false`.

## Brute force

### Explanation
Convert the number to a string, reverse the string, and compare the two.

### Pseudocode
```text
if x < 0: return false
s = string of x
return s == reverse(s)
```

**Time:** O(d), with d the number of digits · **Space:** O(d) for the string

## Optimized (reverse half the number)

### Explanation
Build the reversed value of the last half of the digits, without converting to a string. Stop when the reversed half is at least as large as the remaining first half. The number is a palindrome if the two halves match, or match after removing the middle digit (for odd lengths). Numbers ending in `0` (other than `0`) cannot be palindromes, since their reversed form would start with `0`.

### Pseudocode
```text
if x < 0 or (x % 10 == 0 and x != 0): return false
reversed = 0
while x > reversed:
    reversed = reversed * 10 + x % 10
    x = x // 10
return x == reversed or x == reversed // 10
```

**Time:** O(d) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function isPalindromeNumber(x) {
  const s = String(x)
  return x >= 0 && s === [...s].reverse().join('')
}
```

**Python**

```python
def isPalindromeNumber(x):
    s = str(x)
    return x >= 0 and s == s[::-1]
```

### Optimized

**JavaScript**

```javascript
function isPalindromeNumber(x) {
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false
  let reversed = 0
  while (x > reversed) {
    reversed = reversed * 10 + (x % 10)
    x = Math.floor(x / 10)
  }
  return x === reversed || x === Math.floor(reversed / 10)
}
```

**Python**

```python
def isPalindromeNumber(x):
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    reversed_half = 0
    while x > reversed_half:
        reversed_half = reversed_half * 10 + x % 10
        x //= 10
    return x == reversed_half or x == reversed_half // 10
```
