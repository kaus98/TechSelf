---
title: "Longest Common Prefix"
category: "Strings"
difficulty: "Easy"
importance: "High"
companies: ["CME Group", "Revolut", "USAA", "Yelp", "Target", "Disney"]
tags: ["string", "prefix"]
---

## Problem

Given an array of strings, return the longest common prefix shared by all of them, or an empty string if there is none.

**Example:** `["flower", "flow", "flight"]` → `"fl"`.

## Brute force

### Explanation
Try each possible prefix length, from longest to shortest, taking the prefix of the first string. Check whether every other string starts with it. Return the first prefix that works.

### Pseudocode
```text
first = strs[0]
for length from len(first) down to 0:
    prefix = first[0..length)
    if every string in strs starts with prefix:
        return prefix
return ""
```

**Time:** O(m² · n), with m the prefix length and n the number of strings · **Space:** O(m)

## Optimized (vertical scan)

### Explanation
Compare the strings one character position at a time. Stop at the first position where some string is too short or has a different character. Everything before that position is the answer.

### Pseudocode
```text
for i from 0 to len(strs[0]) - 1:
    c = strs[0][i]
    for each s in strs[1..]:
        if i == len(s) or s[i] != c:
            return strs[0][0..i)
return strs[0]
```

**Time:** O(S), where S is the total number of characters compared · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function longestCommonPrefix(strs) {
  const first = strs[0]
  for (let length = first.length; length >= 0; length--) {
    const prefix = first.slice(0, length)
    if (strs.every(s => s.startsWith(prefix))) return prefix
  }
  return ''
}
```

**Python**

```python
def longestCommonPrefix(strs):
    first = strs[0]
    for length in range(len(first), -1, -1):
        prefix = first[:length]
        if all(s.startswith(prefix) for s in strs):
            return prefix
    return ''
```

### Optimized

**JavaScript**

```javascript
function longestCommonPrefix(strs) {
  const first = strs[0]
  for (let i = 0; i < first.length; i++) {
    for (const s of strs.slice(1)) {
      if (i === s.length || s[i] !== first[i]) return first.slice(0, i)
    }
  }
  return first
}
```

**Python**

```python
def longestCommonPrefix(strs):
    first = strs[0]
    for i in range(len(first)):
        for s in strs[1:]:
            if i == len(s) or s[i] != first[i]:
                return first[:i]
    return first
```
