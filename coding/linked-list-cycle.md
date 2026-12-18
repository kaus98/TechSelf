---
title: "Linked List Cycle"
category: "Linked Lists"
difficulty: "Easy"
importance: "Low"
companies: ["Yahoo", "Qualcomm", "Nagarro", "Huawei", "Intel", "SAP"]
tags: ["linked list", "two pointers", "hash set"]
---

## Problem

Given the head of a linked list, return `true` if the list contains a cycle (some node's `next` points back to an earlier node).

**Example:** a list `3 → 2 → 0 → -4` where `-4` points back to `2` → `true`.

## Brute force

### Explanation
Walk the list and record every node you visit in a set. If you reach a node that is already in the set, there is a cycle. If you reach the end, there is none.

### Pseudocode
```text
visited = empty set
node = head
while node is not null:
    if node is in visited: return true
    add node to visited
    node = node.next
return false
```

**Time:** O(n) · **Space:** O(n)

## Optimized (Floyd's tortoise and hare)

### Explanation
Use two pointers: `slow` moves one step at a time and `fast` moves two. If there is no cycle, `fast` reaches the end. If there is a cycle, `fast` eventually laps `slow` and they meet.

### Pseudocode
```text
slow = head, fast = head
while fast is not null and fast.next is not null:
    slow = slow.next
    fast = fast.next.next
    if slow == fast: return true
return false
```

**Time:** O(n) · **Space:** O(1)

## Code

### Brute force

**JavaScript**

```javascript
function hasCycle(head) {
  const visited = new Set()
  for (let n = head; n; n = n.next) {
    if (visited.has(n)) return true
    visited.add(n)
  }
  return false
}
```

**Python**

```python
def hasCycle(head):
    visited = []
    n = head
    while n:
        if any(v is n for v in visited):
            return True
        visited.append(n)
        n = n.next
    return False
```

### Optimized

**JavaScript**

```javascript
function hasCycle(head) {
  let slow = head
  let fast = head
  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
    if (slow === fast) return true
  }
  return false
}
```

**Python**

```python
def hasCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
```
