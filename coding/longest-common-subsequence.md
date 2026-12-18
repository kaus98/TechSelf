---
title: "Longest Common Subsequence"
category: "Dynamic Programming"
difficulty: "Medium"
importance: "Low"
companies: ["Optum", "Arista Networks", "ByteDance", "ServiceNow", "Salesforce", "Morgan Stanley"]
tags: ["string", "dynamic programming"]
---

## Problem

Given two strings `text1` and `text2`, return the length of their longest common subsequence. A subsequence keeps the original order but does not need to be contiguous.

**Example:** `text1 = "abcde"`, `text2 = "ace"` → `3` (`"ace"`).

## Brute force

### Explanation
Enumerate every subsequence of `text1` and check whether each is also a subsequence of `text2`. Keep the longest one that is.

### Pseudocode
```text
best = 0
for each subsequence S of text1:
    if S is a subsequence of text2:
        best = max(best, length of S)
return best
```

**Time:** O(2ⁿ · m) · **Space:** O(n)

## Optimized (2D dynamic programming)

### Explanation
Let `dp[i][j]` be the answer for the first `i` characters of `text1` and the first `j` characters of `text2`. If the characters at `i` and `j` match, `dp[i][j] = dp[i-1][j-1] + 1`. Otherwise take the larger of skipping one character from either string.

### Pseudocode
```text
dp = (n + 1) × (m + 1) table of zeros
for i from 1 to n:
    for j from 1 to m:
        if text1[i-1] == text2[j-1]:
            dp[i][j] = dp[i-1][j-1] + 1
        else:
            dp[i][j] = max(dp[i-1][j], dp[i][j-1])
return dp[n][m]
```

**Time:** O(n · m) · **Space:** O(n · m) (can be reduced to O(min(n, m)) by keeping two rows)
