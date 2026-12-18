---
title: "Reverse Linked List"
category: "Linked Lists"
difficulty: "Easy"
importance: "Medium"
companies: ["Luxoft", "Yahoo", "Zenefits", "Zynga", "Yelp", "X"]
tags: ["linked list", "pointers"]
---

## Problem

Given the `head` of a singly linked list, reverse the list and return the new head.

**Example:** `1 → 2 → 3 → 4 → 5` becomes `5 → 4 → 3 → 2 → 1`.

## Brute force

### Explanation
Walk the list and copy each value into an array. Then walk the list again and write the values back in reverse order.

### Pseudocode
```text
values = empty list
node = head
while node is not null:
    append node.value to values
    node = node.next
node = head
for v in reversed(values):
    node.value = v
    node = node.next
return head
```

**Time:** O(n) · **Space:** O(n) for the extra array

## Optimized (reverse the pointers)

### Explanation
Change each node's `next` pointer to point at the previous node. Keep track of the previous node and the current node. Save the next node before you overwrite the pointer, so the rest of the list is not lost.

### Pseudocode
```text
prev = null
cur = head
while cur is not null:
    nxt = cur.next
    cur.next = prev
    prev = cur
    cur = nxt
return prev
```

**Time:** O(n) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function reverseList(head) {
  const vals = []
  for (let n = head; n; n = n.next) vals.push(n.val)
  let result = null
  for (const v of vals) result = new ListNode(v, result)
  return result
}
```

**Python**

```python
def reverseList(head):
    vals = []
    n = head
    while n:
        vals.append(n.val)
        n = n.next
    result = None
    for v in vals:
        result = ListNode(v, result)
    return result
```

### Optimized

**JavaScript**

```javascript
function reverseList(head) {
  let prev = null
  let cur = head
  while (cur) {
    const next = cur.next
    cur.next = prev
    prev = cur
    cur = next
  }
  return prev
}
```

**Python**

```python
def reverseList(head):
    prev = None
    cur = head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev = cur
        cur = nxt
    return prev
```
