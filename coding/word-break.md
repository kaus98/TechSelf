---
title: "Word Break"
category: "Dynamic Programming"
difficulty: "Medium"
importance: "Medium"
companies: ["Pocket Gems", "Coupang", "Yahoo", "MongoDB", "Walmart Labs", "Millennium"]
tags: ["string", "dynamic programming", "hash set"]
---

## Problem

Given a string `s` and a dictionary `wordDict`, return `true` if `s` can be split into a sequence of one or more dictionary words.

**Example:** `s = "leetcode"`, `wordDict = ["leet", "code"]` → `true`.

## Brute force

### Explanation
Try every dictionary word that matches the start of the string. Remove it and check the rest of the string recursively. If any choice leads to a full split, return `true`. Without memory, the same suffixes are checked many times.

### Pseudocode
```text
can(start):
    if start == n: return true
    for each word w in wordDict:
        if s starts with w at position start:
            if can(start + length of w): return true
    return false
return can(0)
```

**Time:** exponential in the worst case · **Space:** O(n) for the call stack

## Optimized (dynamic programming)

### Explanation
Let `dp[i]` be `true` if the prefix `s[0..i)` can be split into dictionary words. `dp[0]` is `true`. `dp[i]` is `true` if some earlier position `j` has `dp[j] = true` and the substring `s[j..i)` is in the dictionary. Each substring is checked once.

### Pseudocode
```text
words = set(wordDict)
dp = array of n + 1 false values
dp[0] = true
for i from 1 to n:
    for j from 0 to i - 1:
        if dp[j] and s[j..i) is in words:
            dp[i] = true
            break
return dp[n]
```

**Time:** O(n²) substring checks (each costs up to the word length) · **Space:** O(n)
