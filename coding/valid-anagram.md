---
title: "Valid Anagram"
category: "Arrays & Hashing"
difficulty: "Easy"
importance: "Medium"
companies: ["Amadeus", "Nokia", "Yelp", "American Express", "tcs", "Bloomberg"]
tags: ["string", "hash map", "sorting"]
---

## Problem

Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, meaning both contain the same letters with the same counts.

**Example:** `s = "anagram"`, `t = "nagaram"` → `true`. `s = "rat"`, `t = "car"` → `false`.

## Brute force

### Explanation
If the strings are anagrams, they become identical once sorted. Sort both and compare.

### Pseudocode
```text
if length of s != length of t: return false
return sorted(s) == sorted(t)
```

**Time:** O(n log n) · **Space:** O(n) for the sorted copies

## Optimized (letter counts)

### Explanation
Count how often each letter appears in `s`, then subtract the counts for `t`. The strings are anagrams exactly when every count ends at zero. Since there are only 26 lowercase letters, the count table has a fixed size.

### Pseudocode
```text
if length of s != length of t: return false
count = array of 26 zeros
for each character c in s:
    count[c] += 1
for each character c in t:
    count[c] -= 1
    if count[c] < 0: return false
return true
```

**Time:** O(n) · **Space:** O(1) (fixed 26 counters)

## Code

### Brute force

**JavaScript**

```javascript
function isAnagram(s, t) {
  return [...s].sort().join('') === [...t].sort().join('')
}
```

**Python**

```python
def isAnagram(s, t):
    return sorted(s) == sorted(t)
```

### Optimized

**JavaScript**

```javascript
function isAnagram(s, t) {
  if (s.length !== t.length) return false
  const count = {}
  for (const c of s) count[c] = (count[c] || 0) + 1
  for (const c of t) {
    if (!count[c]) return false
    count[c]--
  }
  return true
}
```

**Python**

```python
def isAnagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for c in s:
        count[c] = count.get(c, 0) + 1
    for c in t:
        if not count.get(c):
            return False
        count[c] -= 1
    return True
```
