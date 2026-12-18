---
title: "Minimum Window Substring"
category: "Sliding Window"
difficulty: "Hard"
importance: "Medium"
companies: ["Wissen Technology", "Lyft", "Snowflake", "Snap", "Harness", "DP world"]
tags: ["string", "hash map", "sliding window"]
---

## Problem

Given strings `s` and `t`, return the smallest substring of `s` that contains every character of `t` (including duplicates). If no such substring exists, return an empty string.

**Example:** `s = "ADOBECODEBANC"`, `t = "ABC"` → `"BANC"`.

## Brute force

### Explanation
For each start position, extend the end one character at a time. After each extension, check whether the window contains every needed character. The first valid window for that start is the shortest one starting there. Keep the shortest across all starts.

### Pseudocode
```text
best = none
for start from 0 to n - 1:
    for end from start to n - 1:
        if s[start..end] contains all characters of t (with counts):
            if best is none or length is shorter: best = s[start..end]
            break
return best or ""
```

**Time:** O(n³) with a naive containment check (each check rescans the window) · **Space:** O(m) for the counts of `t`

## Optimized (sliding window with counts)

### Explanation
Keep a window `[left, right]` and two counts: what `t` needs, and what the window currently has. Expand `right` until the window covers `t`. Then shrink from `left` while it still covers `t`, recording each valid window. Track how many distinct required characters are fully covered so each check is constant time.

### Pseudocode
```text
need = character counts of t
have = empty counts
required = number of distinct characters in t
formed = 0                     # distinct characters whose count meets need
left = 0
best = none
for right from 0 to n - 1:
    add s[right] to have
    if have[s[right]] == need[s[right]]: formed += 1
    while formed == required:
        if best is none or window is shorter: best = s[left..right]
        remove s[left] from have
        if have[s[left]] < need[s[left]]: formed -= 1
        left += 1
return best or ""
```

**Time:** O(n + m) · **Space:** O(m) for the counts (the alphabet is bounded)

## Code

### Brute force

**JavaScript**

```javascript
function minWindow(s, t) {
  const need = {}
  for (const c of t) need[c] = (need[c] || 0) + 1
  const covers = w => {
    const have = {}
    for (const c of w) have[c] = (have[c] || 0) + 1
    return Object.keys(need).every(c => (have[c] || 0) >= need[c])
  }
  let best = ''
  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j <= s.length; j++) {
      const w = s.slice(i, j)
      if (covers(w) && (best === '' || w.length < best.length)) best = w
    }
  }
  return best
}
```

**Python**

```python
def minWindow(s, t):
    need = {}
    for c in t:
        need[c] = need.get(c, 0) + 1

    def covers(w):
        have = {}
        for c in w:
            have[c] = have.get(c, 0) + 1
        return all(have.get(c, 0) >= n for c, n in need.items())

    best = ''
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            w = s[i:j]
            if covers(w) and (best == '' or len(w) < len(best)):
                best = w
    return best
```

### Optimized

**JavaScript**

```javascript
function minWindow(s, t) {
  const need = {}
  for (const c of t) need[c] = (need[c] || 0) + 1
  let missing = t.length
  let start = 0
  let bestStart = 0
  let bestLen = Infinity
  for (let end = 0; end < s.length; end++) {
    if (need[s[end]] > 0) missing--
    need[s[end]] = (need[s[end]] || 0) - 1
    while (missing === 0) {
      if (end - start + 1 < bestLen) {
        bestLen = end - start + 1
        bestStart = start
      }
      need[s[start]]++
      if (need[s[start]] > 0) missing++
      start++
    }
  }
  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen)
}
```

**Python**

```python
def minWindow(s, t):
    need = {}
    for c in t:
        need[c] = need.get(c, 0) + 1
    missing = len(t)
    start = 0
    best_start, best_len = 0, float('inf')
    for end, c in enumerate(s):
        if need.get(c, 0) > 0:
            missing -= 1
        need[c] = need.get(c, 0) - 1
        while missing == 0:
            if end - start + 1 < best_len:
                best_len = end - start + 1
                best_start = start
            need[s[start]] += 1
            if need[s[start]] > 0:
                missing += 1
            start += 1
    return '' if best_len == float('inf') else s[best_start:best_start + best_len]
```
