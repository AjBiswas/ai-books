(function (D) {
  var F = D.film, row = D.row, text = D.text, tree = D.tree;
  var P = "Ped (trees)";

  function node(v, l, r) { return { k: "n" + v, v: v, l: l || null, r: r || null }; }
  function sample() { return node(1, node(2, node(4), node(5)), node(3, node(6), node(7))); }
  function marks(cur, seen) { return function (k) { return k === cur ? "cur" : (seen[k] ? "done" : ""); }; }
  var TREE_PY = `
class Node:
    def __init__(self, v, l=None, r=None):
        self.v, self.l, self.r = v, l, r

root = Node(1, Node(2, Node(4), Node(5)), Node(3, Node(6), Node(7)))
`;

  D.add({
    id: "traversal", part: P, title: "Binary tree ghoomna (DFS)",
    story: "Family tree: sabse upar daada, neeche unke bachche. Sabse milne ke teen tareeke hain.",
    points: ["Har node ke zyada se zyada 2 bachche.", "<b>Preorder</b>: khud, baayaan, daayaan.", "<b>Inorder</b>: baayaan, khud, daayaan. <b>Postorder</b>: baayaan, daayaan, khud."],
    code: TREE_PY + `
def preorder(n):
    if n:
        print(n.v)        #@pre
        preorder(n.l)
        preorder(n.r)

def inorder(n):
    if n:
        inorder(n.l)
        print(n.v)        #@in
        inorder(n.r)

def postorder(n):
    if n:
        postorder(n.l)
        postorder(n.r)
        print(n.v)        #@post

preorder(root); inorder(root); postorder(root)
`,
    speed: "Har node ek baar: O(n). Stack O(height).",
    trap: "Khaali node (None) check bhoolna.",
    quiz: ["Inorder mein khud ko kab dekhte hain?", ["Baayein ke baad, daayein se pehle", "Sabse pehle", "Sabse aakhir"]],
    run: function () {
      var f = F(), t = sample();
      [["Preorder", "pre", 0], ["Inorder", "in", 1], ["Postorder", "post", 2]].forEach(function (o) {
        var seen = {}, out = [];
        f.add(o[0] + " shuru.", o[1], tree(t), text(o[0] + ":", 0, 220));
        (function go(n) {
          if (!n) return;
          function visit() {
            out.push(n.v);
            f.add(o[0] + ": " + n.v + " dekha.", o[1], tree(t, { s: marks(n.k, seen) }), text(o[0] + ": " + out.join(" "), 0, 220));
            seen[n.k] = 1;
          }
          if (o[2] === 0) visit();
          go(n.l);
          if (o[2] === 1) visit();
          go(n.r);
          if (o[2] === 2) visit();
        })(t);
      });
      return f.frames;
    }
  });

  D.add({
    id: "levelorder", part: P, title: "Level order (BFS on tree)",
    story: "School assembly: pehle principal, phir saare teacher, phir saare bachche. Ek manzil ek baar.",
    points: ["Upar se neeche, har level baayein se daayein.", "<b>Queue</b> use hoti hai.", "Node nikaalo, uske bachche queue mein daalo."],
    code: TREE_PY + `
from collections import deque
q = deque([root])                 #@start
while q:
    n = q.popleft()               #@out
    print(n.v)
    for child in (n.l, n.r):
        if child:
            q.append(child)       #@in
`,
    speed: "O(n).",
    trap: "Queue ki jagah stack use kiya to level order nahi banega.",
    quiz: ["Level order mein kaunsa structure?", ["Queue", "Stack", "Hash table"]],
    run: function () {
      var f = F(), t = sample(), q = [t], seen = {};
      function add(say, tag, cur) {
        f.add(say, tag, tree(t, { s: function (k) { return k === cur ? "cur" : (seen[k] ? "done" : (q.some(function (x) { return x.k === k; }) ? "cmp" : "")); } }),
          text("queue: " + q.map(function (x) { return x.v; }).join(" "), 0, 220));
      }
      add("Root queue mein.", "start");
      while (q.length) {
        var n = q.shift();
        add(n.v + " bahar nikala.", "out", n.k);
        [n.l, n.r].forEach(function (c) { if (c) { q.push(c); add(c.v + " line mein laga.", "in", n.k); } });
        seen[n.k] = 1;
      }
      add("Saare level ho gaye.", "", null);
      return f.frames;
    }
  });

  function insert(root, v, onPath) {
    if (!root) return node(v);
    var n = root;
    for (;;) {
      var side = v < n.v ? "l" : "r";
      if (onPath) onPath(n, side);
      if (!n[side]) { n[side] = node(v); return root; }
      n = n[side];
    }
  }
  function unique(a) { return a.every(function (x, i) { return a.indexOf(x) === i; }); }

  D.add({
    id: "bst", part: P, title: "Binary search tree",
    story: "Library ka niyam: chhote number baayein, bade daayein. Har mod par aadhi library chhoot jaati hai.",
    points: ["Baayein subtree ke sab chhote, daayein ke sab bade.", "Daalna aur dhundhna: bada to daayein, chhota to baayein.", "Inorder ghoomo to sorted list milti hai."],
    code: `
class Node:
    def __init__(self, v):
        self.v, self.l, self.r = v, None, None

def insert(n, v):
    if n is None:
        return Node(v)              #@new
    if v < n.v:                     #@go
        n.l = insert(n.l, v)
    else:
        n.r = insert(n.r, v)
    return n

def find(n, v):
    while n and n.v != v:           #@find
        n = n.l if v < n.v else n.r
    return n is not None            #@found

root = None
for x in [50, 30, 70, 20, 40]:
    root = insert(root, x)
print(find(root, 40))
`,
    speed: "Santulit ped mein O(log n). Sorted data daala to ped line ban jaata hai: O(n).",
    trap: "insert ka lautaya node wapas n.l ya n.r mein na rakhna.",
    quiz: ["BST mein 25 daalna hai, root 50 hai. Kidhar?", ["Baayein", "Daayein", "Root badlo"]],
    input: [50, 30, 70, 20, 40, 60], check: unique, hint: "1 se 10 alag alag number likho.",
    run: function (a) {
      var f = F(), root = null;
      a.forEach(function (v) {
        var path = {};
        if (root) insert(JSON.parse(JSON.stringify(root)), v, function (n, side) {
          path[n.k] = 1;
          f.add(v + (side === "l" ? " chhota hai " : " bada hai ") + n.v + " se. " + (side === "l" ? "Baayein" : "Daayein") + " jao.", "go",
            tree(root, { s: marks(n.k, path) }), text("daalna: " + v, 0, -50));
        });
        root = insert(root, v);
        f.add(v + " yahan baith gaya.", "new", tree(root, { s: function (k) { return k === "n" + v ? "done" : ""; } }), text("daalna: " + v, 0, -50));
      });
      var t = a[a.length - 1], n = root, seen = {};
      while (n && n.v !== t) {
        seen[n.k] = 1;
        f.add("Dhundho " + t + ": abhi " + n.v, "find", tree(root, { s: marks(n.k, {}) }), text("dhundhna: " + t, 0, -50));
        n = t < n.v ? n.l : n.r;
      }
      f.add(t + " mil gaya!", "found", tree(root, { s: function (k) { return k === "n" + t ? "done" : ""; } }), text("dhundhna: " + t, 0, -50));
      return f.frames;
    }
  });

  D.add({
    id: "avl", part: P, title: "AVL tree: santulan",
    story: "Jhoola ek taraf bhaari ho to jhuk jaata hai. AVL ped ko ghumakar barabar karta hai.",
    points: ["Har node par dono taraf ki unchai ka farak zyada se zyada 1.", "Farak 2 hua to <b>rotation</b>.", "Beech wala upar aata hai."],
    code: `
class Node:
    def __init__(self, v):
        self.v, self.l, self.r, self.h = v, None, None, 1

def h(n):
    return n.h if n else 0

def fix(n):
    n.h = 1 + max(h(n.l), h(n.r))

def rotate_left(x):
    y = x.r                          #@pick
    x.r, y.l = y.l, x                #@turn
    fix(x); fix(y)
    return y

def insert(n, v):                    # sirf daayein bhaari wala case
    if not n:
        return Node(v)               #@add
    n.r = insert(n.r, v)
    fix(n)
    if h(n.r) - h(n.l) > 1:          #@check
        return rotate_left(n)
    return n

root = None
for x in [10, 20, 30]:
    root = insert(root, x)
print(root.v, root.l.v, root.r.v)
`,
    speed: "Santulan ke kaaran dhundhna aur daalna hamesha O(log n).",
    trap: "Sirf ek tarah ka rotation nahi hota: LL, RR, LR, RL chaar case hain. Yahan RR dikhaya hai.",
    quiz: ["10, 20, 30 daalne ke baad root?", ["20", "10", "30"]],
    run: function () {
      var f = F(), a = node(10), b = node(20), c = node(30);
      f.add("10 daala.", "add", tree(a));
      a.r = b; f.add("20 daayein gaya.", "add", tree(a, { s: { n20: "cur" } }));
      b.r = c; f.add("30 aur daayein. Ped tedha ho gaya.", "add", tree(a, { s: { n30: "cur" } }));
      f.add("10 par farak 2 hai!", "check", tree(a, { s: { n10: "bad" } }));
      f.add("20 ko upar uthana hai.", "pick", tree(a, { s: { n10: "bad", n20: "cur" } }));
      b.l = a; a.r = null;
      f.add("Ghuma diya. Ab santulit!", "turn", tree(b, { s: { n10: "done", n20: "done", n30: "done" } }));
      return f.frames;
    }
  });

  D.add({
    id: "heap", part: P, title: "Heap (priority queue)",
    story: "Hospital: jiski haalat sabse gambhir, use pehle dekhte hain, chahe woh baad mein aaya ho.",
    points: ["<b>Min heap</b>: maa hamesha bachchon se chhoti.", "Daalo aakhir mein, phir upar chadhao.", "Sabse chhota nikaalo: aakhri ko upar rakho aur neeche utaro."],
    code: `
import heapq
h = []
for x in [8, 5, 9, 2, 7]:
    heapq.heappush(h, x)      # andar upar chadhta hai  #@push up
print(heapq.heappop(h))       # sabse chhota            #@pop down
print(h[0])
`,
    speed: "push aur pop O(log n). Sabse chhota dekhna O(1).",
    trap: "Heap poori sorted nahi hoti. Sirf upar wala sabse chhota hai.",
    quiz: ["Min heap ke top par kya?", ["Sabse chhota", "Sabse bada", "Sabse naya"]],
    input: [8, 5, 9, 2, 7, 1],
    run: function (v) {
      var f = F(), h = [];
      function add(say, tag, i) { var s = {}; if (i != null) s[i] = "cur"; f.add(say, tag, D.heapTree(h, { s: s }), row(h, { y: 280, s: s })); }
      v.forEach(function (x) {
        h.push(x);
        var i = h.length - 1;
        add(x + " aakhir mein aaya.", "push", i);
        while (i && h[(i - 1) >> 1] > h[i]) {
          var p = (i - 1) >> 1, t = h[p]; h[p] = h[i]; h[i] = t; i = p;
          add(x + " apni maa se chhota, upar chadha.", "up", i);
        }
      });
      var top = h[0], last = h.pop();
      if (h.length) {
        h[0] = last;
        add(top + " nikala. Aakhri " + last + " upar rakha.", "pop", 0);
        var i = 0;
        for (;;) {
          var c = 2 * i + 1;
          if (c >= h.length) break;
          if (h[c + 1] < h[c]) c++;
          if (h[i] <= h[c]) break;
          var t = h[i]; h[i] = h[c]; h[c] = t; i = c;
          add("Chhote bachche se jagah badli.", "down", i);
        }
        add("Heap phir theek. Naya top " + h[0], "down", 0);
      }
      return f.frames;
    }
  });

  D.add({
    id: "trie", part: P, title: "Trie: shabdon ka ped",
    story: "Phone mein \"ca\" likhte hi cat, car dikhte hain. Shuruaati akshar ek hi raaste par chalte hain.",
    points: ["Har node ek akshar.", "Same shuruaat wale shabd raasta share karte hain.", "Shabd ke aakhir par nishaan lagao."],
    code: `
root = {}

def insert(word):
    node = root
    for ch in word:
        node = node.setdefault(ch, {})   #@step
    node["$"] = True                     #@end

def starts_with(prefix):
    node = root
    for ch in prefix:
        if ch not in node:
            return False
        node = node[ch]                  #@find
    return True

for w in ["cat", "car", "cow"]:
    insert(w)
print(starts_with("ca"))
`,
    speed: "Shabd ki lambai L: daalna aur dhundhna O(L), kitne bhi shabd hon.",
    trap: "End nishaan na lagaya to \"ca\" bhi poora shabd lagega.",
    quiz: ["cat aur car kitne node share karte hain (root chhodkar)?", ["2", "1", "3"]],
    run: function () {
      var f = F(), pos = { "": [150, 0], c: [150, 70], ca: [90, 140], co: [220, 140], cat: [50, 210], car: [130, 210], cow: [220, 210] };
      var made = { "": 1 }, ends = {};
      function add(say, tag, cur) {
        var p = {}, edges = [];
        Object.keys(pos).forEach(function (k) { if (made[k] != null) { p[k] = pos[k]; if (k) edges.push([k.slice(0, -1), k]); } });
        f.add(say, tag, D.graph(p, edges, { label: function (k) { return k ? k.slice(-1) : "•"; },
          s: function (k) { return k === cur ? "cur" : (ends[k] ? "done" : ""); } }));
      }
      add("Khaali trie.", "");
      ["cat", "car", "cow"].forEach(function (w) {
        for (var i = 1; i <= w.length; i++) {
          var k = w.slice(0, i), old = made[k];
          made[k] = 1;
          add(w + ": " + w[i - 1] + (old ? " pehle se hai, usi par chalo." : " naya node."), "step", k);
        }
        ends[w] = 1; add(w + " poora hua (hara).", "end", w);
      });
      add("Dhundho \"ca\": c par.", "find", "c");
      add("a par. \"ca\" se shabd shuru hote hain!", "find", "ca");
      return f.frames;
    }
  });

  D.add({
    id: "segment", part: P, title: "Segment tree",
    story: "Har class ka total, phir har floor ka, phir school ka. Beech ke classes ka total jodne mein sab bachche nahi ginne padte.",
    points: ["Patte (leaves) = asli numbers.", "Har upar wala node = apne do bachchon ka jod.", "Sawaal aur update dono tez."],
    code: `
a = [5, 3, 8, 6]
n = len(a)
t = [0] * n + a
for i in range(n - 1, 0, -1):
    t[i] = t[2 * i] + t[2 * i + 1]     #@build

def update(i, v):
    i += n
    t[i] = v                           #@set
    while i > 1:
        i //= 2
        t[i] = t[2 * i] + t[2 * i + 1] #@up

def query(l, r):                       # l se r tak, dono shaamil
    s, l, r = 0, l + n, r + n + 1
    while l < r:
        if l & 1:
            s += t[l]; l += 1          #@take
        if r & 1:
            r -= 1; s += t[r]          #@take
        l //= 2; r //= 2
    return s

update(2, 1)
print(query(1, 3))
`,
    speed: "Banana O(n). Sawaal aur update O(log n).",
    trap: "Sirf leaf badalna aur upar ke jod update na karna.",
    quiz: ["Ek value badli. Kitne node badlenge?", ["Leaf se root tak wale", "Saare", "Sirf leaf"]],
    run: function () {
      var f = F(), t = [0, 0, 0, 0, 5, 3, 8, 6];
      function add(say, tag, hot, st) {
        f.add(say, tag, D.heapTree(t.slice(1).map(function (v, i) { return i < 3 && !v ? "?" : v; }),
          { s: function (k) { return hot.indexOf(+k + 1) >= 0 ? st || "cur" : ""; } }));
      }
      add("Neeche 5, 3, 8, 6.", "", []);
      for (var i = 3; i > 0; i--) { t[i] = t[2 * i] + t[2 * i + 1]; add(t[2 * i] + " + " + t[2 * i + 1] + " = " + t[i], "build", [i]); }
      t[6] = 1; add("8 ko badal kar 1 kiya.", "set", [6]);
      for (i = 3; i > 0; i >>= 1) { t[i] = t[2 * i] + t[2 * i + 1]; add("Upar ka jod: " + t[i], "up", [i]); }
      add("Sawaal: index 1 se 3 ka jod? Leaf 3 lo.", "take", [5], "done");
      add("Leaf 1 aur 6 ka baap " + t[3] + " seedha lo.", "take", [5, 3], "done");
      add("Jawab: 3 + " + t[3] + " = " + (3 + t[3]), "take", [5, 3], "done");
      return f.frames;
    }
  });

  D.add({
    id: "fenwick", part: P, title: "Fenwick tree (BIT)",
    story: "Har khaana kuch padosiyon ka jod sambhalta hai: koi 1 ka, koi 2 ka, koi 4 ka.",
    points: ["Index 1 se shuru.", "<code>i &amp; -i</code> batata hai khaana kitne numbers sambhalta hai.", "Prefix jod: peeche koodte jao. Update: aage koodte jao."],
    code: `
n = 8
tree = [0] * (n + 1)

def add(i, v):
    while i <= n:
        tree[i] += v          #@add
        i += i & -i

def prefix(i):
    s = 0
    while i:
        s += tree[i]          #@sum
        i -= i & -i
    return s

for i, v in enumerate([3, 2, 5, 1, 4, 2, 6, 3], 1):
    add(i, v)
print(prefix(7))
`,
    speed: "Dono kaam O(log n). Code segment tree se chhota.",
    trap: "0 index use kiya to i &amp; -i = 0 aur loop kabhi khatam nahi hoga.",
    quiz: ["6 &amp; -6 kitna hai?", ["2", "6", "1"]],
    run: function () {
      var f = F(), vals = [3, 2, 5, 1, 4, 2, 6, 3], t = [0, 0, 0, 0, 0, 0, 0, 0];
      function draw(say, tag, hot, extra) {
        var s = {}; if (hot != null) s[hot - 1] = "cur";
        f.add(say, tag, row(vals, { label: "a", idx: false }), row(t, { y: 120, id: "t", s: s, idx: false, label: "tree" }),
          row([1, 2, 3, 4, 5, 6, 7, 8], { y: 170, id: "ix", idx: false, s: function () { return "dim"; } }), extra);
      }
      draw("Neeche index 1 se 8.", "");
      vals.forEach(function (v, k) {
        for (var i = k + 1; i <= 8; i += i & -i) { t[i - 1] += v; draw(v + " ko tree[" + i + "] mein joda.", "add", i); }
      });
      var s = 0;
      for (var i = 7; i; i -= i & -i) { s += t[i - 1]; draw("prefix(7): tree[" + i + "] = " + t[i - 1], "sum", i, text("jod = " + s, 0, 220)); }
      return f.frames;
    }
  });
})(DSA);
