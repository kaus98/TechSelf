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
