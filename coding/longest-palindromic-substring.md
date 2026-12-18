---
title: "Longest Palindromic Substring"
category: "Strings"
difficulty: "Medium"
importance: "High"
companies: ["Nielsen", "Tinkoff", "HSBC", "tcs", "Cisco", "ZS Associates"]
tags: ["string", "dynamic programming", "two pointers"]
---

## Problem

Given a string `s`, return the longest substring that reads the same forwards and backwards.

**Example:** `s = "babad"` → `"bab"` (or `"aba"`).

## Brute force

### Explanation
Check every substring. For each one, test whether it is a palindrome by comparing characters from both ends. Keep the longest palindrome found.

### Pseudocode
```text
best = ""
for start from 0 to n - 1:
    for end from start to n - 1:
        if s[start..end] is a palindrome and length > length of best:
            best = s[start..end]
return best
```

**Time:** O(n³) · **Space:** O(1) beyond the output

## Optimized (expand around centers)

### Explanation
Every palindrome is symmetric around a center: a single character (odd length) or the gap between two characters (even length). For each of the `2n - 1` centers, expand outward while the characters on both sides match. Keep the longest result.

### Pseudocode
```text
best = (0, 0)                       # start and end of the best palindrome
for center from 0 to 2n - 2:
    left = center // 2
    right = left + center % 2       # odd center: same index; even center: gap
    while left >= 0 and right < n and s[left] == s[right]:
        left -= 1
        right += 1
    # the palindrome is s[left+1 .. right-1]
    if right - 1 - (left + 1) > best.end - best.start:
        best = (left + 1, right - 1)
return s[best.start .. best.end]
```

**Time:** O(n²) · **Space:** O(1)
