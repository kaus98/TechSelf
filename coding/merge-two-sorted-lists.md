---
title: "Merge Two Sorted Lists"
category: "Linked Lists"
difficulty: "Easy"
importance: "Medium"
companies: ["Wix", "Bloomberg", "Qualcomm", "Hubspot", "Amazon", "ServiceNow"]
tags: ["linked list", "two pointers", "recursion"]
---

## Problem

Given the heads of two sorted linked lists, merge them into one sorted list and return its head.

**Example:** `1 → 2 → 4` and `1 → 3 → 4` → `1 → 1 → 2 → 3 → 4 → 4`.

## Brute force

### Explanation
Copy all values from both lists into an array, sort the array, and build a new list from it.

### Pseudocode
```text
values = all values from list1 and list2
sort values
build a new list from values in order
return its head
```

**Time:** O((n + m) log(n + m)) · **Space:** O(n + m)

## Optimized (merge in one pass)

### Explanation
Both lists are already sorted. Use a dummy head and two pointers. Repeatedly attach the smaller of the two current nodes to the result, then advance that list. Attach whatever remains at the end.

### Pseudocode
```text
dummy = new node
tail = dummy
while a is not null and b is not null:
    if a.value <= b.value:
        tail.next = a; a = a.next
    else:
        tail.next = b; b = b.next
    tail = tail.next
tail.next = a if a is not null else b
return dummy.next
```

**Time:** O(n + m) · **Space:** O(1) (reuses the existing nodes)
