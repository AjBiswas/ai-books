(function (D) {
  var F = D.film, row = D.row, text = D.text, graph = D.graph;
  var P = "Graphs";
  var POS = { A: [0, 80], B: [120, 0], C: [120, 160], D: [260, 0], E: [260, 160], F: [380, 80] };
  var EDGES = [["A", "B", 4], ["A", "C", 2], ["B", "C", 1], ["B", "D", 5], ["C", "E", 8], ["D", "E", 2], ["D", "F", 6], ["E", "F", 3]];
  var PLAIN = EDGES.map(function (e) { return [e[0], e[1]]; });
  var NODES = Object.keys(POS);
  function near(u) {
    var out = [];
    EDGES.forEach(function (e) { if (e[0] === u) out.push([e[1], e[2]]); if (e[1] === u) out.push([e[0], e[2]]); });
    return out.sort();
  }
  function key(u, v) { return EDGES.some(function (e) { return e[0] === u && e[1] === v; }) ? u + "-" + v : v + "-" + u; }
  var ADJ = `
g = {"A": "BC", "B": "ACD", "C": "ABE", "D": "BEF", "E": "CDF", "F": "DE"}
`;
  var WEIGHTS = `
edges = [("A","B",4), ("A","C",2), ("B","C",1), ("B","D",5),
         ("C","E",8), ("D","E",2), ("D","F",6), ("E","F",3)]
`;

  D.add({
    id: "graph", part: P, title: "Graph kya hai",
    story: "Dost aur dosti: har dost ek bindu, har dosti ek line.",
    points: ["<b>Node</b> = bindu, <b>edge</b> = jodne wali line.", "Edge par teer (directed) ya number (weight) ho sakta hai.", "Computer mein aam taur par <b>adjacency list</b> rakhte hain."],
    code: `
edges = [("A","B"), ("A","C"), ("B","C"), ("B","D"),
         ("C","E"), ("D","E"), ("D","F"), ("E","F")]
g = {}                                   #@start
for u, v in edges:
    g.setdefault(u, []).append(v)        #@edge
    g.setdefault(v, []).append(u)        #@edge
print(g["B"])                            #@ask
`,
    speed: "Adjacency list ki jagah O(V + E). Matrix ki O(V²).",
    trap: "Undirected graph mein edge dono taraf jodna bhoolna.",
    quiz: ["Facebook dosti kaisa graph hai?", ["Undirected", "Directed", "Tree"]],
    run: function () {
      var f = F(), adj = {};
      function add(say, tag, es, s) {
        f.add(say, tag, graph(POS, PLAIN, { es: es, s: s }),
          { t: NODES.map(function (n, i) { return { id: "a" + n, x: 440, y: i * 30, v: n + ": " + (adj[n] || []).join(", ") }; }) });
      }
      add("6 node.", "start");
      PLAIN.forEach(function (e) {
        (adj[e[0]] = adj[e[0]] || []).push(e[1]); (adj[e[1]] = adj[e[1]] || []).push(e[0]);
        var es = {}, s = {}; es[e.join("-")] = "cur"; s[e[0]] = s[e[1]] = "cur";
        add(e[0] + " aur " + e[1] + " jude.", "edge", es, s);
      });
      add("B ke padosi: " + adj.B.join(", "), "ask", {}, { B: "cur", A: "done", C: "done", D: "done" });
      return f.frames;
    }
  });

  D.add({
    id: "bfs", part: P, title: "BFS: lehron ki tarah",
    story: "Paani mein pathar feko. Lehar pehle paas wali jagah pahunchti hai, phir door.",
    points: ["Pehle saare padosi, phir unke padosi.", "<b>Queue</b> aur <b>visited</b> set.", "Bina weight wale graph mein sabse chhota raasta deta hai."],
    code: ADJ + `
from collections import deque
def bfs(start):
    seen, q = {start}, deque([start])   #@start
    while q:
        u = q.popleft()                 #@out
        print(u)
        for v in g[u]:
            if v not in seen:           #@check
                seen.add(v)             #@in
                q.append(v)             #@in

bfs("A")
`,
    speed: "O(V + E).",
    trap: "Queue mein daalte waqt hi seen mark karo, warna ek node do baar aayega.",
    quiz: ["BFS mein kaunsa structure?", ["Queue", "Stack", "Heap"]],
    run: function () {
      var f = F(), seen = { A: 1 }, done = {}, q = ["A"], es = {};
      function add(say, tag, cur) {
        f.add(say, tag, graph(POS, PLAIN, { es: es, s: function (k) { return k === cur ? "cur" : (done[k] ? "done" : (seen[k] ? "cmp" : "")); } }),
          text("queue: " + q.join(" "), 0, 220));
      }
      add("A se shuru.", "start");
      while (q.length) {
        var u = q.shift();
        add(u + " ko queue se nikala.", "out", u);
        near(u).forEach(function (p) {
          var v = p[0];
          if (!seen[v]) { seen[v] = 1; q.push(v); es[key(u, v)] = "done"; add(v + " naya hai, line mein lagao.", "in", u); }
        });
        done[u] = 1;
      }
      add("Sab ghoom liye.", "", null);
      return f.frames;
    }
  });

  D.add({
    id: "dfs", part: P, title: "DFS: gehraai tak",
    story: "Bhool bhulaiya mein ek raaste par aakhir tak jao. Band mila to wapas aakar agla.",
    points: ["Jitna gehra ja sako jao.", "Phir wapas (backtrack).", "Recursion ya stack se hota hai."],
    code: ADJ + `
seen = set()
def dfs(u):
    seen.add(u)               #@visit
    print(u)
    for v in g[u]:
        if v not in seen:     #@check
            dfs(v)            #@go
    # wapas                   #@back

dfs("A")
`,
    speed: "O(V + E).",
    trap: "visited na rakha to gol gol ghoomte rahoge.",
    quiz: ["DFS pehle kya karta hai?", ["Gehraai mein jaata hai", "Saare padosi dekhta hai", "Sort karta hai"]],
    run: function () {
      var f = F(), seen = {}, es = {}, path = [], done = {};
      function add(say, tag, cur) {
        f.add(say, tag, graph(POS, PLAIN, { es: es, s: function (k) { return k === cur ? "cur" : (done[k] ? "done" : (seen[k] ? "cmp" : "")); } }),
          text("raasta: " + path.join(" "), 0, 220));
      }
      (function go(u) {
        seen[u] = 1; path.push(u); add(u + " par pahunche.", "visit", u);
        near(u).forEach(function (p) {
          var v = p[0];
          if (!seen[v]) { es[key(u, v)] = "done"; add(v + " naya hai, andar jao.", "go", u); go(v); }
        });
        done[u] = 1; path.pop(); add(u + " ke sab padosi ho gaye, wapas.", "back", u);
      })("A");
      return f.frames;
    }
  });

  D.add({
    id: "topo", part: P, title: "Topological sort",
    story: "Kapde pehno: pehle moze phir joote. Kuch kaam doosron se pehle zaroori hain.",
    points: ["Teer wala graph bina chakkar ke (DAG).", "Jiske upar koi teer nahi (indegree 0) woh pehle.", "Use hatao, naye 0 wale line mein lagao."],
    code: `
from collections import deque
g = {"uthna": ["nahana", "bistar"], "nahana": ["kapde"], "bistar": ["school"],
     "kapde": ["school"], "school": []}
indeg = {u: 0 for u in g}
for u in g:
    for v in g[u]:
        indeg[v] += 1                          #@count
q = deque(u for u in g if indeg[u] == 0)       #@ready
while q:
    u = q.popleft()                            #@do
    print(u)
    for v in g[u]:
        indeg[v] -= 1                          #@less
        if indeg[v] == 0:
            q.append(v)                        #@add
`,
    speed: "O(V + E).",
    trap: "Chakkar wale graph mein topological order hota hi nahi.",
    quiz: ["Pehle kaun aata hai?", ["Jiski indegree 0", "Jiske sabse zyada teer", "Koi bhi"]],
    run: function () {
      var f = F(), pos = { uthna: [0, 70], nahana: [130, 0], bistar: [130, 140], kapde: [260, 0], school: [390, 70] };
      var edges = [["uthna", "nahana"], ["uthna", "bistar"], ["nahana", "kapde"], ["bistar", "school"], ["kapde", "school"]];
      var indeg = {}, done = {}, q = [], order = [];
      Object.keys(pos).forEach(function (k) { indeg[k] = 0; });
      edges.forEach(function (e) { indeg[e[1]]++; });
      function add(say, tag, cur) {
        f.add(say, tag, graph(pos, edges, { dir: 1, label: function (k) { return k[0].toUpperCase(); },
          sub: function (k) { return k + " (" + indeg[k] + ")"; },
          s: function (k) { return k === cur ? "cur" : (done[k] ? "done" : (q.indexOf(k) >= 0 ? "cmp" : "")); } }),
          text("kram: " + order.join(", "), 0, 215));
      }
      add("Bracket mein: kitne kaam pehle zaroori.", "count");
      Object.keys(pos).forEach(function (k) { if (!indeg[k]) q.push(k); });
      add("Jinka 0 hai, woh taiyaar.", "ready");
      while (q.length) {
        var u = q.shift(); order.push(u); done[u] = 1; add(u + " kar liya.", "do", u);
        edges.forEach(function (e) {
          if (e[0] !== u) return;
          indeg[e[1]]--; add(e[1] + " ka ek intezaar kam.", "less", e[1]);
          if (!indeg[e[1]]) { q.push(e[1]); add(e[1] + " ab taiyaar.", "add", u); }
        });
      }
      return f.frames;
    }
  });

  D.add({
    id: "dijkstra", part: P, title: "Dijkstra: sabse chhota raasta",
    story: "Maps app: ghar se school ke kai raaste, sabse kam doori wala chahiye.",
    points: ["Shuru ki doori 0, baaki ∞.", "Sabse paas wala bina pakka node chuno.", "Uske raaste se padosi sasta pade to doori update karo."],
    code: WEIGHTS + `
import heapq
g = {}
for u, v, w in edges:
    g.setdefault(u, []).append((v, w))
    g.setdefault(v, []).append((u, w))

dist = {u: float("inf") for u in g}
dist["A"] = 0                            #@start
pq = [(0, "A")]
while pq:
    d, u = heapq.heappop(pq)             #@pick
    if d > dist[u]:
        continue
    for v, w in g[u]:
        if d + w < dist[v]:              #@check
            dist[v] = d + w              #@better
            heapq.heappush(pq, (d + w, v))
print(dist)
`,
    speed: "Heap ke saath O((V + E) log V).",
    trap: "Negative weight hon to Dijkstra galat ho sakta hai. Tab Bellman-Ford.",
    quiz: ["Dijkstra agla node kaise chunta hai?", ["Sabse kam doori wala", "Alphabet se", "Random"]],
    run: function () {
      var f = F(), dist = {}, done = {}, es = {}, via = {};
      NODES.forEach(function (n) { dist[n] = Infinity; });
      dist.A = 0;
      function show(d) { return d === Infinity ? "∞" : d; }
      function add(say, tag, cur, edge) {
        var m = {}; Object.keys(via).forEach(function (n) { m[via[n]] = "done"; }); if (edge) m[edge] = "cur";
        f.add(say, tag, graph(POS, EDGES, { es: m, sub: function (k) { return "d=" + show(dist[k]); },
          s: function (k) { return k === cur ? "cur" : (done[k] ? "done" : ""); } }));
      }
      add("A ki doori 0, baaki anant.", "start");
      for (;;) {
        var u = null;
        NODES.forEach(function (n) { if (!done[n] && (u === null || dist[n] < dist[u])) u = n; });
        if (u === null) break;
        add("Sabse paas: " + u + " (" + dist[u] + ")", "pick", u);
        near(u).forEach(function (p) {
          var v = p[0], nd = dist[u] + p[1];
          if (done[v]) return;
          add(v + ": " + dist[u] + " + " + p[1] + " = " + nd + ", abhi " + show(dist[v]), "check", u, key(u, v));
          if (nd < dist[v]) { dist[v] = nd; via[v] = key(u, v); add("Sasta raasta! " + v + " = " + nd, "better", u); }
        });
        done[u] = 1;
      }
      add("Hari lines sabse chhote raaste hain.", "");
      return f.frames;
    }
  });

  D.add({
    id: "bellman", part: P, title: "Bellman-Ford: minus wale raaste",
    story: "Kuch raaste par chalne se paise milte hain (minus kharcha). Har sadak ko baar baar jaancho.",
    points: ["Saari edges ko <b>V-1 baar</b> jaancho.", "Har baar sasta mile to update.", "Uske baad bhi sasta ho to <b>negative cycle</b> hai."],
    code: `
edges = [("A","B",4), ("A","C",5), ("B","D",3), ("C","B",-3), ("C","D",4)]
dist = {u: float("inf") for u in "ABCD"}
dist["A"] = 0                                #@start
for round in range(3):                       # V - 1
    for u, v, w in edges:
        if dist[u] + w < dist[v]:            #@check
            dist[v] = dist[u] + w            #@better
for u, v, w in edges:
    assert dist[u] + w >= dist[v]            # negative cycle nahi  #@end
print(dist)
`,
    speed: "O(V × E). Dijkstra se dheema par minus sambhal leta hai.",
    trap: "Sirf ek round chalana. Jawab adhoora rahega.",
    quiz: ["Kitne round chahiye (V node)?", ["V - 1", "1", "V × V"]],
    run: function () {
      var f = F(), pos = { A: [0, 80], B: [160, 0], C: [160, 160], D: [320, 80] };
      var edges = [["A", "B", 4], ["A", "C", 5], ["B", "D", 3], ["C", "B", -3], ["C", "D", 4]];
      var dist = { A: 0, B: Infinity, C: Infinity, D: Infinity };
      function add(say, tag, e) {
        var es = {}; if (e) es[e[0] + "-" + e[1]] = "cur";
        f.add(say, tag, graph(pos, edges, { dir: 1, es: es, sub: function (k) { return "d=" + (dist[k] === Infinity ? "∞" : dist[k]); } }));
      }
      add("Shuru.", "start");
      for (var r = 1; r <= 3; r++) edges.forEach(function (e) {
        add("Round " + r + ": " + e[0] + " se " + e[1], "check", e);
        if (dist[e[0]] + e[2] < dist[e[1]]) { dist[e[1]] = dist[e[0]] + e[2]; add(e[1] + " ab " + dist[e[1]], "better", e); }
      });
      add("Aur sasta nahi ho sakta. Negative cycle nahi.", "end");
      return f.frames;
    }
  });

  D.add({
    id: "floyd", part: P, title: "Floyd-Warshall: har jodi ka raasta",
    story: "Har shahar se har shahar ki doori ki table. Poochho: kisi teesre shahar se hokar jaana sasta hai?",
    points: ["Table <code>d[i][j]</code>.", "Beech ka node k ek ek karke try karo.", "<code>d[i][k] + d[k][j]</code> chhota ho to likh do."],
    code: `
INF = float("inf")
d = [[0,   3,   INF, 7],
     [8,   0,   2,   INF],
     [5,   INF, 0,   1],
     [2,   INF, INF, 0]]
for k in range(4):                          #@mid
    for i in range(4):
        for j in range(4):
            if d[i][k] + d[k][j] < d[i][j]:
                d[i][j] = d[i][k] + d[k][j] #@better
print(d)                                    #@end
`,
    speed: "O(V³). Chhote graph ke liye.",
    trap: "k wala loop sabse bahar hona chahiye.",
    quiz: ["Sabse bahar wala loop kaunsa?", ["k (beech ka node)", "i", "j"]],
    run: function () {
      var f = F(), I = Infinity, d = [[0, 3, I, 7], [8, 0, 2, I], [5, I, 0, 1], [2, I, I, 0]];
      function add(say, tag, k, i, j) {
        f.add(say, tag, D.grid(d.map(function (r) { return r.map(function (v) { return v === I ? "∞" : v; }); }),
          { rows: ["A", "B", "C", "D"], cols: ["A", "B", "C", "D"], s: function (r, c) {
            return r === i && c === j ? "cur" : ((r === i && c === k) || (r === k && c === j) ? "cmp" : "");
          } }));
      }
      add("Seedhe raaston ki table.", "");
      for (var k = 0; k < 4; k++) {
        add("Ab " + "ABCD"[k] + " se hokar jaana try karo.", "mid", k);
        for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) {
          if (d[i][k] + d[k][j] < d[i][j]) {
            d[i][j] = d[i][k] + d[k][j];
            add("ABCD"[i] + " se " + "ABCD"[j] + " via " + "ABCD"[k] + " = " + d[i][j], "better", k, i, j);
          }
        }
      }
      add("Ho gaya.", "end");
      return f.frames;
    }
  });

  function finder(parent) { return function find(x) { return parent[x] === x ? x : find(parent[x]); }; }
  var DSU = `
parent = {c: c for c in "ABCDEF"}

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]    # raasta chhota karo
        x = parent[x]
    return x                             #@find
`;

  D.add({
    id: "dsu", part: P, title: "Union-Find",
    story: "School mein groups: do bachche dost bane to dono ke group ek ho gaye. Group ka leader pooch kar pata chalta hai.",
    points: ["<code>find(x)</code>: group ka leader.", "<code>union(a, b)</code>: ek leader doosre ke neeche.", "Same leader matlab same group."],
    code: DSU + `
def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb:
        return False                     #@same
    parent[rb] = ra                      #@join
    return True

for a, b in ["AB", "CD", "EF", "BD", "AC"]:
    union(a, b)
print(find("D") == find("A"))
`,
    speed: "Raasta chhota karne aur size se jodne par lagbhag O(1).",
    trap: "parent[b] = a likhna, leaders ki jagah. Group toot jayenge.",
    quiz: ["A aur D same group mein hain, kaise pata?", ["Dono ka find same", "Dono padosi hain", "Naam se"]],
    run: function () {
      var f = F(), nodes = "ABCDEF".split(""), parent = {}, find;
      nodes.forEach(function (c) { parent[c] = c; });
      find = finder(parent);
      function add(say, tag, hot) {
        var pos = {}, edges = [], col = 0;
        // lay each group out as its own little tree
        (function () {
          function place(u, d) {
            var kids = nodes.filter(function (v) { return v !== u && parent[v] === u; }), xs = kids.map(function (k) { edges.push([k, u]); return place(k, d + 1); });
            var x = xs.length ? (xs[0] + xs[xs.length - 1]) / 2 : col++ * 70;
            pos[u] = [x, d * 80];
            return x;
          }
          nodes.forEach(function (u) { if (parent[u] === u) place(u, 0); });
        })();
        f.add(say, tag, graph(pos, edges, { dir: 1, s: hot }));
      }
      add("Sab apne apne leader.", "");
      ["AB", "CD", "EF", "BD", "AC"].forEach(function (p) {
        var a = find(p[0]), b = find(p[1]), hot = {}; hot[p[0]] = hot[p[1]] = "cur";
        add("union(" + p[0] + ", " + p[1] + "): leaders " + a + " aur " + b, "find", hot);
        if (a === b) add("Pehle se ek group. Kuch nahi karna.", "same", hot);
        else { parent[b] = a; add(b + " ab " + a + " ke neeche.", "join", hot); }
      });
      return f.frames;
    }
  });

  function mst(f, chosen, say, tag, extra, nodesDone) {
    var es = {};
    chosen.forEach(function (k) { es[k] = "done"; });
    Object.keys(extra || {}).forEach(function (k) { es[k] = extra[k]; });
    f.add(say, tag, graph(POS, EDGES, { es: es, s: nodesDone }), text("kul lagat: " + chosen.reduce(function (s, k) {
      return s + EDGES.filter(function (e) { return e[0] + "-" + e[1] === k; })[0][2];
    }, 0), 0, 220));
  }

  D.add({
    id: "kruskal", part: P, title: "Kruskal: sasta jaal (MST)",
    story: "Gaon ke gharon ko kam se kam taar se jodna hai.",
    points: ["Edges ko sasti se mehngi sort karo.", "Jo chakkar na banaye use le lo.", "Chakkar pakadne ke liye Union-Find."],
    code: WEIGHTS + DSU + `
total = 0
for u, v, w in sorted(edges, key=lambda e: e[2]):   #@next
    a, b = find(u), find(v)
    if a != b:
        parent[b] = a                               #@take
        total += w
    # warna chakkar banta, chhodo                   #@skip
print(total)                                        #@end
`,
    speed: "Sort ke kaaran O(E log E).",
    trap: "Chakkar check na karna.",
    quiz: ["6 node ke MST mein kitni edges?", ["5", "6", "8"]],
    run: function () {
      var f = F(), parent = {}, find, chosen = [];
      NODES.forEach(function (n) { parent[n] = n; });
      find = finder(parent);
      mst(f, chosen, "Sabse sasti edge se shuru.", "");
      EDGES.slice().sort(function (a, b) { return a[2] - b[2]; }).forEach(function (e) {
        var k = e[0] + "-" + e[1], x = {}; x[k] = "cur";
        mst(f, chosen, e[0] + " se " + e[1] + ", lagat " + e[2], "next", x);
        var a = find(e[0]), b = find(e[1]);
        if (a !== b) { parent[b] = a; chosen.push(k); mst(f, chosen, "Le liya.", "take"); }
        else mst(f, chosen, "Chakkar banega. Chhodo.", "skip", x);
      });
      mst(f, chosen, "Sab ghar jud gaye.", "end");
      return f.frames;
    }
  });

  D.add({
    id: "prim", part: P, title: "Prim: ped ko ugao",
    story: "Ek ghar se taar shuru karo. Har baar sabse paas wala naya ghar jodo.",
    points: ["Ek node se shuru.", "Jude hue hisse se bahar jaati sabse sasti edge chuno.", "Sab jud jaayein tab ruko."],
    code: WEIGHTS + `
inside, total = {"A"}, 0                 #@start
while len(inside) < 6:
    w, u, v = min((w, u, v) for u, v, w in edges
                  if (u in inside) != (v in inside))   #@pick
    inside |= {u, v}                     #@add
    total += w
print(total)                             #@end
`,
    speed: "Heap ke saath O(E log V). Upar ka seedha code O(V × E).",
    trap: "Aisi edge lena jiske dono sire pehle se andar hon.",
    quiz: ["Prim aur Kruskal dono kya banate hain?", ["Minimum spanning tree", "Sabse chhota raasta", "Sorted list"]],
    run: function () {
      var f = F(), inside = { A: "done" }, chosen = [];
      mst(f, chosen, "A se shuru.", "start", null, inside);
      while (Object.keys(inside).length < 6) {
        var out = EDGES.filter(function (e) { return !inside[e[0]] !== !inside[e[1]]; }), x = {};
        out.forEach(function (e) { x[e[0] + "-" + e[1]] = "cur"; });
        var best = out.reduce(function (a, b) { return b[2] < a[2] ? b : a; });
        mst(f, chosen, "Bahar jaati edges (rangeen). Sabse sasti: " + best[2], "pick", x, inside);
        chosen.push(best[0] + "-" + best[1]); inside[best[0]] = inside[best[1]] = "done";
        mst(f, chosen, best[0] + " se " + best[1] + " jod diya.", "add", null, inside);
      }
      mst(f, chosen, "Sab jud gaye.", "end", null, inside);
      return f.frames;
    }
  });
})(DSA);
