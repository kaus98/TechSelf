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
