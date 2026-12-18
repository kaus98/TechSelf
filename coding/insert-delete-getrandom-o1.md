---
title: "Insert Delete GetRandom O(1)"
category: "Design"
difficulty: "Medium"
importance: "Medium"
companies: ["Affirm", "Pocket Gems", "Axon", "Grammarly", "Yelp", "X"]
tags: ["design", "hash map", "array", "random"]
---

## Problem

Design a data structure that supports `insert(val)`, `remove(val)`, and `getRandom()`. Each call should run in average O(1) time. `insert` and `remove` return whether the value was added or removed. `getRandom` returns a random element, and each element should be equally likely.

## Brute force

### Explanation
Keep the values in a plain list. `insert` first scans the list for the value. `remove` scans for it and deletes it. `getRandom` picks a random index.

### Pseudocode
```text
insert(v):
    if v in list: return false
    append v
    return true
remove(v):
    if v not in list: return false
    delete v from list (shifting elements)
    return true
getRandom(): return list[random index]
```

**Time:** `insert` and `remove` O(n); `getRandom` O(1) · **Space:** O(n)

## Optimized (array + hash map)

### Explanation
Store the values in an array, and map each value to its index in a hash map. To remove a value, swap it with the last element in the array, update the moved element's index, and pop the end. This removes an element in O(1) without shifting. `getRandom` picks any array index.

### Pseudocode
```text
values = array, index = map from value to position
insert(v):
    if v in index: return false
    index[v] = length of values
    append v to values
    return true
remove(v):
    if v not in index: return false
    i = index[v]
    last = values[last position]
    values[i] = last
    index[last] = i
    pop from values
    delete index[v]
    return true
getRandom(): return values[random index]
```

**Time:** O(1) average for all operations · **Space:** O(n)
