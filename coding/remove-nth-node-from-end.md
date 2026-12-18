---
title: "Remove Nth Node From End of List"
category: "Linked Lists"
difficulty: "Medium"
importance: "Low"
companies: ["Tinkoff", "Qualcomm", "Meta", "Morgan Stanley", "Accenture", "Amazon"]
tags: ["linked list", "two pointers"]
---

## Problem

Given the head of a linked list and an integer `n`, remove the `n`th node from the end of the list and return the head.

**Example:** `1 → 2 → 3 → 4 → 5`, `n = 2` → `1 → 2 → 3 → 5`.

## Brute force

### Explanation
First walk the whole list to count its length `L`. Then walk to the node just before position `L - n + 1` (counting from the start) and unlink the node after it. A dummy head handles removing the first node.

### Pseudocode
```text
dummy = new node with next = head
L = number of nodes in head
prev = dummy
for i from 0 to L - n - 1:
    prev = prev.next
prev.next = prev.next.next
return dummy.next
```

**Time:** O(L), two passes over the list · **Space:** O(1)

## Optimized (two pointers, one pass)

### Explanation
Move a `fast` pointer `n` steps ahead first. Then move `fast` and `slow` together until `fast` reaches the last node. At that point `slow` is just before the node to remove.

### Pseudocode
```text
dummy = new node with next = head
slow = dummy, fast = dummy
for i from 1 to n:
    fast = fast.next
while fast.next is not null:
    slow = slow.next
    fast = fast.next
slow.next = slow.next.next
return dummy.next
```

**Time:** O(L), a single pass · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function removeNthFromEnd(head, n) {
  let length = 0
  for (let c = head; c; c = c.next) length++
  const dummy = new ListNode(0, head)
  let prev = dummy
  for (let i = 0; i < length - n; i++) prev = prev.next
  prev.next = prev.next.next
  return dummy.next
}
```

**Python**

```python
def removeNthFromEnd(head, n):
    length = 0
    c = head
    while c:
        length += 1
        c = c.next
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(length - n):
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next
```

### Optimized

**JavaScript**

```javascript
function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head)
  let slow = dummy
  let fast = dummy
  for (let i = 0; i < n; i++) fast = fast.next
  while (fast.next) {
    slow = slow.next
    fast = fast.next
  }
  slow.next = slow.next.next
  return dummy.next
}
```

**Python**

```python
def removeNthFromEnd(head, n):
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next
```
