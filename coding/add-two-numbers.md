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

## Code

### Brute force

**JavaScript**

```javascript
function addTwoNumbers(l1, l2) {
  const toNumber = h => {
    let s = ''
    for (let n = h; n; n = n.next) s = n.val + s
    return BigInt(s)
  }
  const sum = (toNumber(l1) + toNumber(l2)).toString()
  let result = null
  for (const ch of sum) result = new ListNode(Number(ch), result)
  return result
}
```

**Python**

```python
def addTwoNumbers(l1, l2):
    def to_number(h):
        s = ''
        while h:
            s = str(h.val) + s
            h = h.next
        return int(s)
    result = None
    for ch in str(to_number(l1) + to_number(l2)):
        result = ListNode(int(ch), result)
    return result
```

### Optimized

**JavaScript**

```javascript
function addTwoNumbers(l1, l2) {
  const dummy = new ListNode()
  let tail = dummy
  let carry = 0
  let a = l1
  let b = l2
  while (a || b || carry) {
    const total = carry + (a ? a.val : 0) + (b ? b.val : 0)
    carry = Math.floor(total / 10)
    tail.next = new ListNode(total % 10)
    tail = tail.next
    if (a) a = a.next
    if (b) b = b.next
  }
  return dummy.next
}
```

**Python**

```python
def addTwoNumbers(l1, l2):
    dummy = ListNode()
    tail = dummy
    carry = 0
    a, b = l1, l2
    while a or b or carry:
        total = carry + (a.val if a else 0) + (b.val if b else 0)
        carry = total // 10
        tail.next = ListNode(total % 10)
        tail = tail.next
        a = a.next if a else None
        b = b.next if b else None
    return dummy.next
```
