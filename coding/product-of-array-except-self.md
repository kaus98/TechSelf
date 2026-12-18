---
title: "Product of Array Except Self"
category: "Arrays & Hashing"
difficulty: "Medium"
importance: "Medium"
companies: ["ThousandEyes", "ZS Associates", "Asana", "FreshWorks", "PayPal", "Avito"]
tags: ["array", "prefix sum"]
---

## Problem

Given an integer array `nums`, return an array `answer` where `answer[i]` is the product of every element except `nums[i]`. You must not use division, and the solution should run in O(n) time.

**Example:** `nums = [1, 2, 3, 4]` → `[24, 12, 8, 6]`.

## Brute force

### Explanation
For each index, multiply together every other element.

### Pseudocode
```text
for i from 0 to n - 1:
    product = 1
    for j from 0 to n - 1:
        if j != i:
            product *= nums[j]
    answer[i] = product
return answer
```

**Time:** O(n²) · **Space:** O(1) extra (not counting the output)

## Optimized (prefix and suffix products)

### Explanation
`answer[i]` equals the product of everything to the left of `i` times the product of everything to the right of `i`. Fill `answer` with the left products in one pass. Then make a second pass from the right, multiplying each entry by a running suffix product.

### Pseudocode
```text
answer = array of n ones
prefix = 1
for i from 0 to n - 1:
    answer[i] = prefix
    prefix *= nums[i]
suffix = 1
for i from n - 1 down to 0:
    answer[i] *= suffix
    suffix *= nums[i]
return answer
```

**Time:** O(n) · **Space:** O(1) extra (not counting the output)

## Code

### Brute force

**JavaScript**

```javascript
function productExceptSelf(nums) {
  return nums.map((_, i) => nums.reduce((p, x, j) => (j === i ? p : p * x), 1))
}
```

**Python**

```python
def productExceptSelf(nums):
    result = []
    for i in range(len(nums)):
        product = 1
        for j in range(len(nums)):
            if j != i:
                product *= nums[j]
        result.append(product)
    return result
```

### Optimized

**JavaScript**

```javascript
function productExceptSelf(nums) {
  const answer = Array(nums.length).fill(1)
  let prefix = 1
  for (let i = 0; i < nums.length; i++) {
    answer[i] = prefix
    prefix *= nums[i]
  }
  let suffix = 1
  for (let i = nums.length - 1; i >= 0; i--) {
    answer[i] *= suffix
    suffix *= nums[i]
  }
  return answer
}
```

**Python**

```python
def productExceptSelf(nums):
    answer = [1] * len(nums)
    prefix = 1
    for i, x in enumerate(nums):
        answer[i] = prefix
        prefix *= x
    suffix = 1
    for i in range(len(nums) - 1, -1, -1):
        answer[i] *= suffix
        suffix *= nums[i]
    return answer
```
