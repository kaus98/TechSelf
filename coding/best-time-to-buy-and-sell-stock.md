---
title: "Best Time to Buy and Sell Stock"
category: "Sliding Window"
difficulty: "Easy"
importance: "High"
companies: ["Millennium", "Morgan Stanley", "RBC", "Sigmoid", "Tech Mahindra", "Trexquant"]
tags: ["array", "greedy"]
---

## Problem

You are given `prices`, where `prices[i]` is the price of a stock on day `i`. Choose one day to buy and a later day to sell. Return the maximum profit, or `0` if no profit is possible.

**Example:** `prices = [7, 1, 5, 3, 6, 4]` → `5` (buy at 1, sell at 6).

## Brute force

### Explanation
Try every pair of days `(buy, sell)` with `buy < sell` and keep the largest difference.

### Pseudocode
```text
best = 0
for buy from 0 to n - 1:
    for sell from buy + 1 to n - 1:
        best = max(best, prices[sell] - prices[buy])
return best
```

**Time:** O(n²) · **Space:** O(1)

## Optimized (track the minimum so far)

### Explanation
Scan the prices once. Keep the lowest price seen so far. At each day, the best possible sale is today's price minus that lowest price. The lowest price always comes before today, so the buy day is valid.

### Pseudocode
```text
min_price = infinity
best = 0
for price in prices:
    min_price = min(min_price, price)
    best = max(best, price - min_price)
return best
```

**Time:** O(n) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function maxProfit(prices) {
  let best = 0
  for (let buy = 0; buy < prices.length; buy++) {
    for (let sell = buy + 1; sell < prices.length; sell++) {
      best = Math.max(best, prices[sell] - prices[buy])
    }
  }
  return best
}
```

**Python**

```python
def maxProfit(prices):
    best = 0
    for buy in range(len(prices)):
        for sell in range(buy + 1, len(prices)):
            best = max(best, prices[sell] - prices[buy])
    return best
```

### Optimized

**JavaScript**

```javascript
function maxProfit(prices) {
  let minPrice = Infinity
  let best = 0
  for (const price of prices) {
    minPrice = Math.min(minPrice, price)
    best = Math.max(best, price - minPrice)
  }
  return best
}
```

**Python**

```python
def maxProfit(prices):
    min_price = float('inf')
    best = 0
    for price in prices:
        min_price = min(min_price, price)
        best = max(best, price - min_price)
    return best
```
