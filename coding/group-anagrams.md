---
title: "Group Anagrams"
category: "Arrays & Hashing"
difficulty: "Medium"
importance: "High"
companies: ["Avito", "Smartsheet", "blinkit", "Adobe", "Yelp", "Workday"]
tags: ["string", "hash map", "sorting"]
---

## Problem

Given an array of strings, group the anagrams together. Return the groups in any order.

**Example:** `["eat", "tea", "tan", "ate", "nat", "bat"]` → `[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]`.

## Brute force

### Explanation
Keep a list of groups. For each word, compare it with the first word of every group. If they are anagrams (same sorted letters), add it to that group. Otherwise start a new group.

### Pseudocode
```text
groups = empty list
for word in words:
    placed = false
    for group in groups:
        if sorted(word) == sorted(group[0]):
            append word to group
            placed = true
            break
    if not placed:
        append [word] to groups
return groups
```

**Time:** O(n² · k log k), where n is the number of words and k the longest word length · **Space:** O(n · k)

## Optimized (sorted key)

### Explanation
Anagrams have the same sorted letters, so the sorted string works as a shared key. Put each word into a hash map under its key. Each key's list is one group.

### Pseudocode
```text
groups = empty map          # key -> list of words
for word in words:
    key = sorted characters of word, joined into a string
    append word to groups[key]
return the values of groups
```

**Time:** O(n · k log k) · **Space:** O(n · k)

## Code

### Brute force

**JavaScript**

```javascript
function groupAnagrams(strs) {
  const groups = []
  for (const word of strs) {
    const key = [...word].sort().join('')
    const group = groups.find(g => g.key === key)
    if (group) group.items.push(word)
    else groups.push({ key, items: [word] })
  }
  return groups.map(g => g.items)
}
```

**Python**

```python
def groupAnagrams(strs):
    groups = []
    for word in strs:
        key = ''.join(sorted(word))
        for g in groups:
            if g[0] == key:
                g[1].append(word)
                break
        else:
            groups.append([key, [word]])
    return [g[1] for g in groups]
```

### Optimized

**JavaScript**

```javascript
function groupAnagrams(strs) {
  const groups = new Map()
  for (const word of strs) {
    const key = [...word].sort().join('')
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(word)
  }
  return [...groups.values()]
}
```

**Python**

```python
def groupAnagrams(strs):
    groups = {}
    for word in strs:
        groups.setdefault(''.join(sorted(word)), []).append(word)
    return list(groups.values())
```
