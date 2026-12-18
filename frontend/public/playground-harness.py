import contextlib
import copy
import io
import json
import time


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
        self.random = None


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def build_list(a):
    dummy = ListNode()
    t = dummy
    for v in a:
        t.next = ListNode(v)
        t = t.next
    return dummy.next


def list_to_arr(h):
    r = []
    while h:
        r.append(h.val)
        h = h.next
    return r


def build_tree(a):
    if not a or a[0] is None:
        return None
    root = TreeNode(a[0])
    q = [root]
    i = 1
    while q and i < len(a):
        n = q.pop(0)
        if a[i] is not None:
            n.left = TreeNode(a[i])
            q.append(n.left)
        i += 1
        if i < len(a) and a[i] is not None:
            n.right = TreeNode(a[i])
            q.append(n.right)
        i += 1
    return root


def find_node(root, v):
    st = [root]
    while st:
        n = st.pop()
        if n is None:
            continue
        if n.val == v:
            return n
        st.append(n.left)
        st.append(n.right)
    return None


def build_rlist(a):
    nodes = [ListNode(v) for v, _ in a]
    for i, (_, r) in enumerate(a):
        nodes[i].next = nodes[i + 1] if i + 1 < len(nodes) else None
        nodes[i].random = None if r is None else nodes[r]
    return nodes[0] if nodes else None


def rlist_to_arr(h):
    nodes = []
    n = h
    while n:
        nodes.append(n)
        n = n.next
    idx = {id(n): i for i, n in enumerate(nodes)}
    return [[n.val, None if n.random is None else idx[id(n.random)]] for n in nodes]


def build_cycle(d):
    nodes = [ListNode(v) for v in d["vals"]]
    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i + 1]
    if nodes and d.get("pos", -1) >= 0:
        nodes[-1].next = nodes[d["pos"]]
    return nodes[0] if nodes else None


def conv_args(args, types):
    out = []
    tree = None
    for i, a in enumerate(copy.deepcopy(args)):
        t = types[i] if i < len(types) else "json"
        if t == "list":
            out.append(build_list(a))
        elif t == "listarr":
            out.append([build_list(x) for x in a])
        elif t == "tree":
            tree = build_tree(a)
            out.append(tree)
        elif t == "node":
            out.append(find_node(tree, a))
        elif t == "rlist":
            out.append(build_rlist(a))
        elif t == "cycle":
            out.append(build_cycle(a))
        else:
            out.append(a)
    return out


def conv_ret(v, ret, args):
    if ret == "list":
        return list_to_arr(v)
    if ret == "rlist":
        return rlist_to_arr(v)
    if ret == "val":
        return None if v is None else v.val
    if ret == "arg0":
        return args[0]
    return v


def norm(x):
    if isinstance(x, float) and x.is_integer():
        return int(x)
    if isinstance(x, (list, tuple)):
        return [norm(i) for i in x]
    if isinstance(x, dict):
        return {k: norm(v) for k, v in x.items()}
    return x


def canon(v, mode):
    k = lambda x: json.dumps(x, sort_keys=True)
    if mode in ("sortflat", "outer"):
        return sorted(v, key=k)
    if mode == "both":
        return sorted([sorted(r, key=k) if isinstance(r, list) else r for r in v], key=k)
    return v


def run_tests(code, spec_json):
    spec = json.loads(spec_json)
    ns = {"ListNode": ListNode, "TreeNode": TreeNode}
    buf = io.StringIO()
    name = spec.get("fn") or spec.get("cls")
    with contextlib.redirect_stdout(buf):
        try:
            exec(code, ns)
        except Exception as e:
            return json.dumps({"error": f"{type(e).__name__}: {e}", "logs": buf.getvalue()})
        target = ns.get(name)
        if target is None:
            return json.dumps({"error": f"Define a function or class named {name}.", "logs": buf.getvalue()})
        mode = spec.get("compare", "exact")
        results = []
        for c in spec["cases"]:
            ins = c.get("ops") or c.get("in")
            try:
                if "ops" in c:
                    obj = target(*copy.deepcopy(spec.get("ctor", [])))
                    s = time.perf_counter()
                    got = [getattr(obj, op[0])(*copy.deepcopy(op[1:])) for op in c["ops"]]
                    ms = (time.perf_counter() - s) * 1000
                else:
                    args = conv_args(c["in"], spec.get("types", []))
                    s = time.perf_counter()
                    r = target(*args)
                    ms = (time.perf_counter() - s) * 1000
                    got = conv_ret(r, spec.get("returns"), args)
                got = norm(json.loads(json.dumps(got)))
                exp = norm(c["out"])
                ok = json.dumps(canon(got, mode), sort_keys=True) == json.dumps(canon(exp, mode), sort_keys=True)
                results.append({"pass": ok, "ms": ms, "input": ins, "got": got, "expected": exp, "error": None})
            except Exception as e:
                results.append({"pass": False, "ms": 0, "input": ins, "got": None,
                                "expected": c.get("out"), "error": f"{type(e).__name__}: {e}"})
    return json.dumps({"results": results, "logs": buf.getvalue()})
