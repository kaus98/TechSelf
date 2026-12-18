---
title: "Longest Substring Without Repeating Characters"
category: "Sliding Window"
difficulty: "Medium"
importance: "High"
companies: ["DP world", "Freecharge", "FreshWorks", "Netskope", "Splunk", "Turing"]
tags: ["string", "hash map", "sliding window"]
---

## Problem

Given a string `s`, return the length of the longest substring that contains no repeated characters.

**Example:** `s = "abcabcbb"` → `3` (the substring `"abc"`).

## Brute force

### Explanation
Check every substring. For each one, use a set to see whether any character repeats. Keep the longest substring that passes.

### Pseudocode
```text
best = 0
for start from 0 to n - 1:
    for end from start to n - 1:
        if s[start..end] has no repeated characters:
            best = max(best, end - start + 1)
return best
```

**Time:** O(n³) with a naive check (O(n²) if the check is done incrementally) · **Space:** O(n)

## Optimized (sliding window)

### Explanation
Keep a window `[left, right]` that has no repeats. Move `right` forward one character at a time. Keep a map of each character's last position. If the new character was already seen inside the window, jump `left` just past its previous position. Track the largest window size.

### Pseudocode
```text
last = empty map            # character -> last index seen
left = 0
best = 0
for right from 0 to n - 1:
    c = s[right]
    if c is in last and last[c] >= left:
        left = last[c] + 1
    last[c] = right
    best = max(best, right - left + 1)
return best
```

**Time:** O(n) · **Space:** O(min(n, alphabet size))

## Code

### Brute force

**JavaScript**

```javascript
function lengthOfLongestSubstring(s) {
  let best = 0
  for (let i = 0; i < s.length; i++) {
    for (let j = i; j < s.length; j++) {
      const part = s.slice(i, j + 1)
      if (new Set(part).size === part.length) best = Math.max(best, part.length)
    }
  }
  return best
}
```

**Python**

```python
def lengthOfLongestSubstring(s):
    best = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            part = s[i:j + 1]
            if len(set(part)) == len(part):
                best = max(best, len(part))
    return best
```

### Optimized

**JavaScript**

```javascript
function lengthOfLongestSubstring(s) {
  const last = new Map()
  let left = 0
  let best = 0
  for (let right = 0; right < s.length; right++) {
    const c = s[right]
    if (last.has(c) && last.get(c) >= left) left = last.get(c) + 1
    last.set(c, right)
    best = Math.max(best, right - left + 1)
  }
  return best
}
```

**Python**

```python
def lengthOfLongestSubstring(s):
    last = {}
    left = 0
    best = 0
    for right, c in enumerate(s):
        if c in last and last[c] >= left:
            left = last[c] + 1
        last[c] = right
        best = max(best, right - left + 1)
    return best
```
