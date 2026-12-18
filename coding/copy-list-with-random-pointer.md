---
title: "Copy List with Random Pointer"
category: "Linked Lists"
difficulty: "Medium"
importance: "Low"
companies: ["CVENT", "oyo", "Wix", "Arista Networks", "Meta", "Morgan Stanley"]
tags: ["linked list", "hash map", "deep copy"]
---

## Problem

A linked list has a `next` pointer and a `random` pointer, which may point to any node or to `null`. Create a deep copy of the list: new nodes with the same values, where `next` and `random` point to the corresponding new nodes.

## Brute force

### Explanation
Create the copied nodes in order and link their `next` pointers. For each node's `random` pointer, walk the original list to find how many steps away the target is, then walk the copied list the same number of steps to find the matching copy.

### Pseudocode
```text
copy nodes in order and link next pointers
for each original node o:
    if o.random is null: copy.random = null
    else:
        steps = number of steps from head to o.random in the original list
        copy.random = the node reached after the same number of steps in the copied list
return copied head
```

**Time:** O(n²) · **Space:** O(1) extra (not counting the copy)

## Optimized (hash map of originals to copies)

### Explanation
First, create a copy of every node and store a map from each original node to its copy. Then make a second pass that sets `next` and `random` on each copy by looking up the mapped nodes. Each lookup is constant time.

### Pseudocode
```text
map = empty map                 # original node -> copy
for node in list:
    map[node] = new node with node.value
for node in list:
    map[node].next = map[node.next] (or null)
    map[node].random = map[node.random] (or null)
return map[head]
```

**Time:** O(n) · **Space:** O(n) for the map (an O(1)-space variant interleaves copies with originals)
