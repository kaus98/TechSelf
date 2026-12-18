---
title: "Lowest Common Ancestor of a Binary Tree"
category: "Trees"
difficulty: "Medium"
importance: "Low"
companies: ["Airwallex", "Wix", "Meta", "Atlassian", "Amazon", "Adobe"]
tags: ["tree", "dfs", "recursion"]
---

## Problem

Given a binary tree and two nodes `p` and `q` in it, return their lowest common ancestor: the deepest node that has both `p` and `q` as descendants (a node counts as its own descendant).

**Example:** in a tree rooted at 3 with children 5 and 1, the LCA of 5 and 1 is 3.

## Brute force

### Explanation
Find the path from the root to `p` and the path from the root to `q`, and store each as a list of nodes. Walk both lists from the root while they match. The last node they share is the LCA.

### Pseudocode
```text
path_p = path from root to p (list of nodes)
path_q = path from root to q (list of nodes)
lca = root
for i from 0 to min(length(path_p), length(path_q)) - 1:
    if path_p[i] == path_q[i]: lca = path_p[i]
    else: break
return lca
```

**Time:** O(n) · **Space:** O(n) for the two paths

## Optimized (single recursive search)

### Explanation
Search both subtrees. If the current node is `p` or `q`, return it. If `p` and `q` were found in different subtrees, the current node is the LCA. If both were found in one subtree, the LCA is inside that subtree, so pass its result up.

### Pseudocode
```text
function lca(node):
    if node is null or node == p or node == q: return node
    left = lca(node.left)
    right = lca(node.right)
    if left is not null and right is not null: return node
    return left if left is not null else right
return lca(root)
```

**Time:** O(n) · **Space:** O(h) for recursion

## Code

### Brute force

**JavaScript**

```javascript
function lowestCommonAncestor(root, p, q) {
  const path = (node, target) => {
    if (!node) return null
    if (node === target) return [node]
    for (const child of [node.left, node.right]) {
      const sub = path(child, target)
      if (sub) return [node, ...sub]
    }
    return null
  }
  const pp = path(root, p)
  const qq = path(root, q)
  let lca = root
  for (let i = 0; i < Math.min(pp.length, qq.length) && pp[i] === qq[i]; i++) lca = pp[i]
  return lca
}
```

**Python**

```python
def lowestCommonAncestor(root, p, q):
    def path(node, target):
        if node is None:
            return None
        if node is target:
            return [node]
        for child in (node.left, node.right):
            sub = path(child, target)
            if sub:
                return [node] + sub
        return None

    pp = path(root, p)
    qq = path(root, q)
    lca = root
    for i in range(min(len(pp), len(qq))):
        if pp[i] is not qq[i]:
            break
        lca = pp[i]
    return lca
```

### Optimized

**JavaScript**

```javascript
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root
  const left = lowestCommonAncestor(root.left, p, q)
  const right = lowestCommonAncestor(root.right, p, q)
  if (left && right) return root
  return left || right
}
```

**Python**

```python
def lowestCommonAncestor(root, p, q):
    if root is None or root is p or root is q:
        return root
    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)
    if left and right:
        return root
    return left or right
```
