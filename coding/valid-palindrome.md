---
title: "Valid Palindrome"
category: "Two Pointers"
difficulty: "Easy"
importance: "Medium"
companies: ["Cadence", "Zenefits", "Meta", "Comcast", "LTI", "HCL"]
tags: ["string", "two pointers"]
---

## Problem

Given a string `s`, return `true` if it is a palindrome after converting all uppercase letters to lowercase and removing every character that is not a letter or a digit.

**Example:** `s = "A man, a plan, a canal: Panama"` → `true`.

## Brute force

### Explanation
Build a new string that keeps only the letters and digits, in lowercase. Compare it with its reverse.

### Pseudocode
```text
cleaned = ""
for c in s:
    if c is a letter or digit:
        append lowercase(c) to cleaned
return cleaned == reverse(cleaned)
```

**Time:** O(n) · **Space:** O(n) for the cleaned copy

## Optimized (two pointers)

### Explanation
Compare characters from both ends and move inward. Skip characters that are not letters or digits. Stop at the first mismatch.

### Pseudocode
```text
left = 0, right = n - 1
while left < right:
    if s[left] is not alphanumeric: left += 1; continue
    if s[right] is not alphanumeric: right -= 1; continue
    if lowercase(s[left]) != lowercase(s[right]): return false
    left += 1, right -= 1
return true
```

**Time:** O(n) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function isPalindrome(s) {
  const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '')
  return cleaned === [...cleaned].reverse().join('')
}
```

**Python**

```python
def isPalindrome(s):
    cleaned = ''.join(ch.lower() for ch in s if ch.isalnum())
    return cleaned == cleaned[::-1]
```

### Optimized

**JavaScript**

```javascript
function isPalindrome(s) {
  const isAlnum = ch => /[a-z0-9]/i.test(ch)
  let l = 0
  let r = s.length - 1
  while (l < r) {
    if (!isAlnum(s[l])) {
      l++
      continue
    }
    if (!isAlnum(s[r])) {
      r--
      continue
    }
    if (s[l].toLowerCase() !== s[r].toLowerCase()) return false
    l++
    r--
  }
  return true
}
```

**Python**

```python
def isPalindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        if not s[l].isalnum():
            l += 1
        elif not s[r].isalnum():
            r -= 1
        elif s[l].lower() != s[r].lower():
            return False
        else:
            l += 1
            r -= 1
    return True
```
