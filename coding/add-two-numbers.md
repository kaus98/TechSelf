---
title: "Add Two Numbers"
category: "Linked Lists"
difficulty: "Medium"
importance: "Medium"
companies: ["EarnIn", "Adobe", "Wix", "Bloomberg", "Microsoft", "LTI"]
tags: ["linked list", "math", "carry"]
---

## Problem

Two non-empty linked lists represent two non-negative integers, with the digits stored in reverse order (least significant digit first) and one digit per node. Add the two numbers and return the sum as a linked list.

**Example:** `2 → 4 → 3` (342) and `5 → 6 → 4` (465) → `7 → 0 → 8` (807).

## Brute force

### Explanation
Convert each list into an integer by reading its digits, add the two integers, and convert the sum back into a list of digits. This is simple, but it breaks when the numbers are too large for the language's integer type.

### Pseudocode
```text
a = number formed by digits of list1 (least significant first)
b = number formed by digits of list2
total = a + b
build a list from the digits of total, least significant first
return that list
```

**Time:** O(n + m) · **Space:** O(n + m) · Fails for numbers larger than the integer limit

## Optimized (digit by digit with carry)

### Explanation
Add the lists digit by digit, the same way you add numbers on paper. Keep a `carry`. At each position, add the two digits and the carry, store the last digit of the sum, and carry the tens digit forward. Continue until both lists and the carry are exhausted.

### Pseudocode
```text
dummy = new node
tail = dummy
carry = 0
while list1 or list2 or carry > 0:
    total = carry
    if list1: total += list1.value; list1 = list1.next
    if list2: total += list2.value; list2 = list2.next
    tail.next = new node with value total % 10
    carry = total // 10
    tail = tail.next
return dummy.next
```

**Time:** O(max(n, m)) · **Space:** O(max(n, m)) for the result
