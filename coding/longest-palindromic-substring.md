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

## Code

### Brute force

**JavaScript**

```javascript
function longestPalindrome(s) {
  let best = ''
  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j <= s.length; j++) {
      const sub = s.slice(i, j)
      if (sub === [...sub].reverse().join('') && sub.length > best.length) best = sub
    }
  }
  return best
}
```

**Python**

```python
def longestPalindrome(s):
    best = ''
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            sub = s[i:j]
            if sub == sub[::-1] and len(sub) > len(best):
                best = sub
    return best
```

### Optimized

**JavaScript**

```javascript
function longestPalindrome(s) {
  let start = 0
  let end = 0
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      l--
      r++
    }
    return [l + 1, r - 1]
  }
  for (let i = 0; i < s.length; i++) {
    for (const [l, r] of [expand(i, i), expand(i, i + 1)]) {
      if (r - l > end - start) {
        start = l
        end = r
      }
    }
  }
  return s.slice(start, end + 1)
}
```

**Python**

```python
def longestPalindrome(s):
    start, end = 0, 0

    def expand(l, r):
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1
            r += 1
        return l + 1, r - 1

    for i in range(len(s)):
        for l, r in (expand(i, i), expand(i, i + 1)):
            if r - l > end - start:
                start, end = l, r
    return s[start:end + 1]
```
