---
title: "Coin Change"
category: "Dynamic Programming"
difficulty: "Medium"
importance: "Medium"
companies: ["Datadog", "Geico", "Mastercard", "Pinterest", "PayPal", "Walmart Labs"]
tags: ["dynamic programming", "recursion"]
---

## Problem

You are given coin denominations `coins` and an `amount`. Return the fewest coins needed to make up `amount`, or `-1` if it cannot be made. You have an unlimited supply of each coin.

**Example:** `coins = [1, 2, 5]`, `amount = 11` → `3` (5 + 5 + 1).

## Brute force

### Explanation
For the amount, try every coin. Subtract it and solve the smaller amount recursively. Take the minimum of all these choices, plus one for the coin just used. Without remembering results, the same smaller amounts are solved over and over.

### Pseudocode
```text
fewest(a):
    if a == 0: return 0
    if a < 0: return infinity
    best = infinity
    for each coin c in coins:
        best = min(best, 1 + fewest(a - c))
    return best

answer = fewest(amount)
return -1 if answer is infinity else answer
```

**Time:** exponential in `amount` · **Space:** O(amount) for the call stack

## Optimized (bottom-up dynamic programming)

### Explanation
Let `dp[a]` be the fewest coins that make amount `a`. `dp[0] = 0`. For each amount, try every coin: `dp[a] = min(dp[a - c] + 1)` for each coin `c ≤ a`. Each smaller amount is computed once and reused.

### Pseudocode
```text
dp = array of size amount + 1, filled with infinity
dp[0] = 0
for a from 1 to amount:
    for each coin c in coins:
        if c <= a:
            dp[a] = min(dp[a], dp[a - c] + 1)
return -1 if dp[amount] is infinity else dp[amount]
```

**Time:** O(amount × number of coins) · **Space:** O(amount)
