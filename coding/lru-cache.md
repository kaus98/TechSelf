---
title: "LRU Cache"
category: "Design"
difficulty: "Medium"
importance: "High"
companies: ["Airwallex", "AppFolio", "Apple", "Aurora", "ByteDance", "Moloco"]
tags: ["design", "hash map", "linked list"]
---

## Problem

Design a Least Recently Used (LRU) cache with a fixed capacity. It supports `get(key)`, which returns the value or `-1` if missing, and `put(key, value)`. When the cache is full, `put` evicts the least recently used key. Both `get` and `put` should run in O(1) time.

**Example:** capacity 2. `put(1, 1)`, `put(2, 2)`, `get(1)` → `1`, `put(3, 3)` evicts key 2, `get(2)` → `-1`.

## Brute force

### Explanation
Store the entries in a list ordered from most to least recently used. For `get`, scan the list to find the key and move it to the front. For `put`, scan for the key, update or insert it at the front, and remove the last entry if the cache is over capacity.

### Pseudocode
```text
entries = list of (key, value), most recent first

get(key):
    for index, (k, v) in entries:
        if k == key:
            move (k, v) to the front
            return v
    return -1

put(key, value):
    remove any entry with this key
    insert (key, value) at the front
    if size > capacity: remove the last entry
```

**Time:** O(n) per operation · **Space:** O(n)

## Optimized (hash map + doubly linked list)

### Explanation
A hash map gives direct access to each key's node. A doubly linked list keeps the nodes in recency order, with the most recent at the front and the least recent at the back. Moving a node to the front or removing one from the back is a constant-time pointer update, because the map gives the node and the list links give its neighbours.

### Pseudocode
```text
map = empty map                    # key -> node
list = doubly linked list with sentinel head and tail

get(key):
    if key not in map: return -1
    move map[key] to the front of list
    return map[key].value

put(key, value):
    if key in map:
        map[key].value = value
        move map[key] to the front
    else:
        node = new node(key, value)
        map[key] = node
        insert node at the front
        if size > capacity:
            old = remove node at the back
            delete map[old.key]
```

**Time:** O(1) per operation · **Space:** O(capacity)

## Code

### Brute force

**JavaScript**

```javascript
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity
    this.entries = []
  }
  get(key) {
    const i = this.entries.findIndex(([k]) => k === key)
    if (i === -1) return -1
    const [entry] = this.entries.splice(i, 1)
    this.entries.unshift(entry)
    return entry[1]
  }
  put(key, value) {
    const i = this.entries.findIndex(([k]) => k === key)
    if (i !== -1) this.entries.splice(i, 1)
    this.entries.unshift([key, value])
    if (this.entries.length > this.capacity) this.entries.pop()
  }
}
```

**Python**

```python
class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.entries = []
    def get(self, key):
        for i, (k, v) in enumerate(self.entries):
            if k == key:
                self.entries.insert(0, self.entries.pop(i))
                return v
        return -1
    def put(self, key, value):
        self.entries = [(k, v) for k, v in self.entries if k != key]
        self.entries.insert(0, (key, value))
        if len(self.entries) > self.capacity:
            self.entries.pop()
```

### Optimized

**JavaScript**

```javascript
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity
    this.map = new Map()
  }
  get(key) {
    if (!this.map.has(key)) return -1
    const value = this.map.get(key)
    this.map.delete(key)
    this.map.set(key, value)
    return value
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key)
    this.map.set(key, value)
    if (this.map.size > this.capacity) this.map.delete(this.map.keys().next().value)
  }
}
```

**Python**

```python
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.map = OrderedDict()
    def get(self, key):
        if key not in self.map:
            return -1
        self.map.move_to_end(key)
        return self.map[key]
    def put(self, key, value):
        self.map[key] = value
        self.map.move_to_end(key)
        if len(self.map) > self.capacity:
            self.map.popitem(last=False)
```
