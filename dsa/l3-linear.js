(function (D) {
  var F = D.film, row = D.row, items = D.items, text = D.text;
  var LIST = "Linked list", SQ = "Stack aur queue", REC = "Recursion";

  // list nodes laid left to right; links: [[fromId, toId]]
  function chain(nodes, links) {
    return {
      n: nodes.map(function (d) { return { id: d.id, x: d.x, y: d.y || 0, w: 52, h: 42, v: d.v, s: d.s || "" }; }),
      e: links.map(function (l) { return { id: "l" + l[0] + "_" + l[1], a: l[0], b: l[1], dir: 1 }; }),
      t: nodes.filter(function (d) { return d.tag; }).map(function (d) { return { id: "t" + d.id, x: d.x, y: (d.y || 0) - 34, v: d.tag, mid: 1 }; })
    };
  }

  D.add({
    id: "linked", part: LIST, title: "Linked list: judna aur hatna",
    story: "Khazane ki khoj: har parchi par saman aur agli parchi ka pata likha hai.",
    points: ["Har <b>node</b> = value + agle ka pata (<code>next</code>).", "Beech mein daalna: bas do teer badlo.", "Hatana: pichle ka teer agle ke agle par."],
    code: `
class Node:
    def __init__(self, val, nxt=None):
        self.val, self.next = val, nxt

head = Node(10, Node(20, Node(40)))     #@make
p = head.next                           #@walk
new = Node(30)                          #@new
new.next = p.next                       #@link1
p.next = new                            #@link2
head.next = head.next.next              # 20 hatao  #@delete

while head:
    print(head.val)
    head = head.next
`,
    speed: "Teer badalna O(1). Lekin kisi jagah tak chalkar jaana O(n).",
    trap: "Pehle new.next set karo, phir p.next. Ulta kiya to aage ki list kho jayegi.",
    quiz: ["Linked list ka 5th element kaise milta hai?", ["Head se chalkar", "Seedha index se", "Binary search se"]],
    run: function () {
      var f = F();
      function N(id, v, x, y, s, tag) { return { id: id, v: v, x: x, y: y, s: s, tag: tag }; }
      var a = N("a", 10, 0, 0, "", "head"), b = N("b", 20, 100), c = N("c", 40, 200);
      var base = [["a", "b"], ["b", "c"]];
      f.add("Teen node, teer se jude.", "make", chain([a, b, c], base));
      f.add("30 daalna hai 20 ke baad. p ko 20 par le jao.", "walk", chain([a, N("b", 20, 100, 0, "cur", "p"), c], base));
      var n = N("n", 30, 150, 90, "done", "new"), p = N("b", 20, 100, 0, "cur", "p");
      f.add("Naya node banaya.", "new", chain([a, p, c, n], base));
      f.add("Pehle new ka teer 40 par.", "link1", chain([a, p, c, n], base.concat([["n", "c"]])));
      f.add("Ab 20 ka teer new par.", "link2", chain([a, p, c, n], [["a", "b"], ["b", "n"], ["n", "c"]]));
      f.add("Seedhi line mein dekho.", "link2", chain([a, b, N("n", 30, 200, 0, "done"), N("c", 40, 300)], [["a", "b"], ["b", "n"], ["n", "c"]]));
      f.add("Ab 20 hatana hai: head ka teer seedha 30 par.", "delete", chain([a, N("b", 20, 100, 90, "bad"), N("n", 30, 200), N("c", 40, 300)], [["a", "n"], ["b", "n"], ["n", "c"]]));
      f.add("20 gayab. List: 10, 30, 40", "delete", chain([a, N("n", 30, 100), N("c", 40, 200)], [["a", "n"], ["n", "c"]]));
      return f.frames;
    }
  });

  D.add({
    id: "reverse", part: LIST, title: "Linked list ulti karo",
    story: "Bachchon ki line mein sab aage wale ka kandha pakde hain. Ab sabko peechhe wale ka pakadna hai.",
    points: ["Teen ungliyan: <code>prev</code>, <code>cur</code>, <code>nxt</code>.", "Agle ko yaad rakho, phir teer palto.", "Dono ko ek kadam aage."],
    code: `
class Node:
    def __init__(self, val, nxt=None):
        self.val, self.next = val, nxt

def reverse(head):
    prev, cur = None, head          #@start
    while cur:
        nxt = cur.next              #@save
        cur.next = prev             #@flip
        prev, cur = cur, nxt        #@move
    return prev                     #@end

r = reverse(Node(1, Node(2, Node(3))))
print(r.val, r.next.val, r.next.next.val)
`,
    speed: "O(n) time, O(1) extra jagah.",
    trap: "nxt save kiye bina teer palta to baaki list kho gayi.",
    quiz: ["Ulta karne ke baad naya head kaun?", ["prev", "cur", "Purana head"]],
    input: [1, 2, 3, 4], max: 6,
    run: function (v) {
      var f = F(), n = v.length, links = {}, prev = -1, cur = 0, nxt = null;
      for (var i = 0; i < n - 1; i++) links[i] = i + 1;
      function add(say, tag) {
        var nodes = v.map(function (x, i) {
          var names = [];
          if (i === prev) names.push("prev"); if (i === cur) names.push("cur"); if (i === nxt) names.push("nxt");
          return { id: "n" + i, v: x, x: i * 100, s: i === cur ? "cur" : (i <= prev ? "done" : ""), tag: names.join(", ") };
        });
        f.add(say, tag, chain(nodes, Object.keys(links).map(function (k) { return ["n" + k, "n" + links[k]]; })));
      }
      add("prev khaali, cur pehle node par.", "start");
      while (cur < n) {
        nxt = cur + 1 < n ? cur + 1 : null;
        add("Agle ko yaad rakho.", "save");
        if (prev < 0) delete links[cur]; else links[cur] = prev;
        add("Teer peeche ghumao.", "flip");
        prev = cur; cur = cur + 1; nxt = null;
        add("Ek kadam aage.", "move");
      }
      add("Ulti ho gayi! Naya head " + v[n - 1], "end");
      return f.frames;
    }
  });

  D.add({
    id: "cycle", part: LIST, title: "Gol chakkar pakdo (slow aur fast)",
    story: "Gol track par tez daudne wala dheeme wale ko dobara pakad hi leta hai. Seedhi sadak par kabhi nahi.",
    points: ["<code>slow</code> ek kadam, <code>fast</code> do kadam.", "Dono mile to chakkar hai.", "fast aakhir tak pahunch gaya to chakkar nahi. Ise Floyd ka tareeka kehte hain."],
    code: `
def has_cycle(next_of, head):
    slow = fast = head                      #@start
    while fast is not None and next_of[fast] is not None:
        slow = next_of[slow]                #@step
        fast = next_of[next_of[fast]]       #@step
        if slow == fast:
            return True                     #@meet
    return False                            #@no

print(has_cycle([1, 2, 3, 4, 2], 0))
`,
    speed: "O(n) time, O(1) jagah.",
    trap: "fast.next check kiye bina do kadam lene par error aata hai.",
    quiz: ["slow aur fast mil gaye. Matlab?", ["List mein chakkar hai", "List khatam", "List sorted hai"]],
    run: function () {
      var f = F(), pos = { 1: [0, 80], 2: [90, 80], 3: [180, 80], 4: [260, 10], 5: [340, 80], 6: [260, 150] };
      var next = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 3 }, edges = Object.keys(next).map(function (k) { return [k, next[k]]; });
      var slow = 1, fast = 1;
      function add(say, tag, st) {
        f.add(say, tag, D.graph(pos, edges, { dir: 1,
          s: function (k) { return st || (+k === slow && +k === fast ? "bad" : (+k === slow ? "done" : (+k === fast ? "cur" : ""))); },
          sub: function (k) { return (+k === slow ? "slow " : "") + (+k === fast ? "fast" : ""); } }));
      }
      add("Dono node 1 se shuru.", "start");
      do {
        slow = next[slow]; fast = next[next[fast]];
        add("slow " + slow + " par, fast " + fast + " par.", "step");
      } while (slow !== fast);
      add("Mil gaye! Chakkar pakka.", "meet");
      return f.frames;
    }
  });

  function stackScene(st, hot) {
    return {
      n: st.map(function (x, i) { return { id: x.k, x: 0, y: -i * 48, w: 100, h: 42, v: x.v, s: i === st.length - 1 ? hot || "cur" : "" }; })
        .concat([{ id: "floor", x: 0, y: 34, w: 130, h: 8, v: "", s: "cmp" }]),
      t: st.length ? [{ id: "top", x: 70, y: -(st.length - 1) * 48 + 5, v: "top" }] : []
    };
  }

  D.add({
    id: "stack", part: SQ, title: "Stack",
    story: "Thaliyon ka dher. Nayi thali upar rakhte ho aur upar se hi uthate ho.",
    points: ["<b>LIFO</b>: jo aakhir mein aaya, pehle jayega.", "<code>push</code> = upar rakhna, <code>pop</code> = upar se uthana.", "Undo button aur browser ka back button aise hi chalte hain."],
    code: `
stack = []                #@start
stack.append("A")         #@push
stack.append("B")         #@push
stack.append("C")         #@push
print(stack[-1])          # peek  #@peek
print(stack.pop())        #@pop
print(stack.pop())        #@pop
`,
    speed: "push, pop, peek sab O(1).",
    trap: "Khaali stack par pop karne se error. Pehle check karo.",
    quiz: ["1, 2, 3 push kiye. Pehla pop kya dega?", ["3", "1", "2"]],
    run: function () {
      var f = F(), st = [];
      f.add("Khaali stack.", "start", stackScene(st));
      ["A", "B", "C"].forEach(function (c) { st.push({ k: c, v: c }); f.add("push " + c, "push", stackScene(st)); });
      f.add("peek: upar C hai, nikala nahi.", "peek", stackScene(st, "done"));
      var x = st.pop(); f.add("pop: " + x.v + " bahar.", "pop", stackScene(st));
      x = st.pop(); f.add("pop: " + x.v + " bahar.", "pop", stackScene(st));
      return f.frames;
    }
  });

  D.add({
    id: "brackets", part: SQ, title: "Brackets sahi hain?",
    story: "Dabbe ke andar dabba. Jo dabba sabse aakhir mein khola, use sabse pehle band karna hai.",
    points: ["Khulne wala bracket: stack mein daalo.", "Band hone wala: upar wala uska jodi hona chahiye.", "Aakhir mein stack khaali ho."],
    code: `
def valid(s):
    pair = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in s:
        if c not in pair:
            stack.append(c)                         #@push
        elif not stack or stack.pop() != pair[c]:   #@match
            return False                            #@bad
    return not stack                                #@end

print(valid("{[()()]}"))
`,
    speed: "O(n) time, O(n) jagah.",
    trap: "Aakhir mein stack khaali hai ya nahi, ye check bhoolna.",
    quiz: ["\"([)]\" sahi hai?", ["Nahi", "Haan", "Kabhi kabhi"]],
    run: function () {
      var f = F(), s = "{[()()]}".split(""), st = [], pair = { ")": "(", "]": "[", "}": "{" };
      function add(say, tag, i, hot) {
        var m = {}; if (i != null) m[i] = "cur";
        var sc = stackScene(st, hot);
        f.add(say, tag, row(s, { y: 100, s: m, idx: false, w: 36 }), { n: sc.n.map(function (n) { n.x += 150; return n; }) });
      }
      s.forEach(function (c, i) {
        if (!pair[c]) { st.push({ k: "s" + i, v: c }); add(c + " khula. Stack mein daalo.", "push", i); }
        else { add(c + " ko upar " + pair[c] + " chahiye.", "match", i, "done"); st.pop(); add("Jodi bani, dono gaye.", "match", i); }
      });
      add("Stack khaali: sab sahi!", "end");
      return f.frames;
    }
  });

  D.add({
    id: "queue", part: SQ, title: "Queue",
    story: "Ticket ki line. Jo pehle aaya use pehle ticket.",
    points: ["<b>FIFO</b>: pehle aao, pehle jao.", "<code>enqueue</code> peeche, <code>dequeue</code> aage se.", "Python mein <code>deque</code> use karo."],
    code: `
from collections import deque
q = deque()               #@start
q.append("Riya")          #@in
q.append("Aman")          #@in
q.append("Sara")          #@in
print(q.popleft())        #@out
print(q.popleft())        #@out
`,
    speed: "deque mein dono kaam O(1).",
    trap: "List ka pop(0) O(n) hai, kyunki sab khiskte hain.",
    quiz: ["Queue ka niyam?", ["FIFO", "LIFO", "Random"]],
    run: function () {
      var f = F(), q = [];
      function add(say, tag) {
        f.add(say, tag, { n: q.map(function (x, i) { return { id: x, x: i * 90, y: 0, w: 80, h: 44, v: x, s: i === 0 ? "cur" : "" }; }),
          t: [{ id: "f", x: -40, y: -45, v: "aage" }, { id: "b", x: 200, y: -45, v: "peeche" }] });
      }
      add("Khaali line.", "start");
      ["Riya", "Aman", "Sara"].forEach(function (n) { q.push(n); add(n + " line mein laga.", "in"); });
      add(q.shift() + " ko ticket mila.", "out");
      add(q.shift() + " ko ticket mila.", "out");
      return f.frames;
    }
  });

  D.add({
    id: "circular", part: SQ, title: "Circular queue",
    story: "Gol jhoola: aakhri seat ke baad phir pehli seat aati hai. Koi seat bekaar nahi.",
    points: ["Fix size ki array.", "Index <code>% size</code> se ghoom kar 0 par aata hai.", "<code>head</code> = aage wala, <code>count</code> = kitne hain."],
    code: `
size, q = 4, [None] * 4
head = count = 0

def enqueue(x):
    global count
    if count == size:
        return False                     #@full
    q[(head + count) % size] = x         #@in
    count += 1
    return True

def dequeue():
    global head, count
    x = q[head]                          #@out
    q[head] = None
    head = (head + 1) % size
    count -= 1
    return x

for v in [1, 2, 3, 4]:
    enqueue(v)
print(dequeue(), enqueue(5), q)
`,
    speed: "Sab O(1).",
    trap: "head == tail se khaali aur bhari mein farak nahi pata chalta. Isliye count rakho.",
    quiz: ["size 4, index 3 ke baad agla?", ["0", "4", "3"]],
    run: function () {
      var f = F(), q = ["", "", "", ""], head = 0, count = 0, at = [[0, -80], [90, 0], [0, 80], [-90, 0]];
      function add(say, tag, hot) {
        f.add(say, tag, { n: q.map(function (v, i) { return { id: "q" + i, x: at[i][0], y: at[i][1], w: 56, h: 56, c: 1, v: v, sub: i + (i === head ? " head" : ""), s: i === hot ? "cur" : (v === "" ? "" : "done") }; }) });
      }
      add("4 seat gol ghere mein.", "");
      function inn(v) { var i = (head + count) % 4; q[i] = v; count++; add(v + " seat " + i + " par.", "in", i); }
      function out() { var i = head, v = q[i]; q[i] = ""; head = (head + 1) % 4; count--; add(v + " utra. head aage.", "out", i); }
      [1, 2, 3, 4].forEach(inn);
      add("Bhar gaya. Aur koi nahi aa sakta.", "full");
      out(); inn(5); out(); inn(6);
      return f.frames;
    }
  });

  D.add({
    id: "monostack", part: SQ, title: "Agla bada number (monotonic stack)",
    story: "Line mein har bachcha dekhta hai: mere daayein pehla mujhse lamba kaun?",
    points: ["Stack mein woh index rakho jinka jawab abhi nahi mila.", "Naya number upar walon se bada hai to unka jawab wahi hai.", "Har index ek baar andar, ek baar bahar."],
    code: `
def next_greater(a):
    ans = [-1] * len(a)
    stack = []                             #@start
    for i, x in enumerate(a):
        while stack and a[stack[-1]] < x:  #@check
            ans[stack.pop()] = x           #@answer
        stack.append(i)                    #@push
    return ans                             #@end

print(next_greater([4, 2, 1, 5, 3]))
`,
    speed: "O(n), halaanki do loop dikhte hain.",
    trap: "Stack mein value nahi, index rakho. Warna ans mein jagah pata nahi chalegi.",
    quiz: ["[2, 1, 3] mein 1 ka agla bada?", ["3", "2", "-1"]],
    input: [4, 2, 1, 5, 3, 6], max: 8,
    run: function (a) {
      var f = F(), ans = a.map(function () { return "?"; }), st = [];
      function add(say, tag, i) {
        var m = {}; st.forEach(function (k) { m[k] = "cmp"; }); if (i != null) m[i] = "cur";
        f.add(say, tag, row(a, { s: m, label: "a" }), row(ans, { y: 120, id: "ans", label: "jawab", idx: false }),
          text("stack (index): [" + st.join(", ") + "]", 0, 185));
      }
      add("Shuru.", "start");
      a.forEach(function (x, i) {
        while (st.length && a[st[st.length - 1]] < x) {
          add(x + " bada hai " + a[st[st.length - 1]] + " se.", "check", i);
          ans[st.pop()] = x; add("Uska jawab " + x, "answer", i);
        }
        st.push(i); add("Index " + i + " intezaar mein.", "push", i);
      });
      st.forEach(function (k) { ans[k] = -1; });
      add("Jinka koi bada nahi, unka -1.", "end");
      return f.frames;
    }
  });

  D.add({
    id: "recursion", part: REC, title: "Recursion",
    story: "Gudiya ke andar chhoti gudiya, uske andar aur chhoti. Sabse chhoti par ruk jaate ho.",
    points: ["Function <b>khud ko</b> chhote sawaal ke saath bulata hai.", "<b>Base case</b>: yahan rukna hai.", "Har call stack par jamti hai, jawab ulte kram mein lautte hain."],
    code: `
def fact(n):
    if n <= 1:                  #@base
        return 1                #@base
    smaller = fact(n - 1)       #@call
    return n * smaller          #@back

print(fact(4))
`,
    speed: "fact(n) mein n calls: O(n) time aur O(n) stack.",
    trap: "Base case bhoole to calls kabhi nahi rukti: RecursionError.",
    quiz: ["Base case ka kaam?", ["Recursion rokna", "Speed badhana", "Print karna"]],
    input: [4], max: 1, check: function (a) { return a[0] >= 1 && a[0] <= 7; }, hint: "1 se 7 tak ek number.",
    run: function (a) {
      var f = F(), st = [];
      for (var n = a[0]; n > 1; n--) { st.push({ k: "f" + n, v: "fact(" + n + ")" }); f.add("fact(" + n + ") ko fact(" + (n - 1) + ") chahiye.", "call", stackScene(st)); }
      st.push({ k: "f1", v: "fact(1)" });
      f.add("Base case: fact(1) = 1", "base", stackScene(st, "done"));
      var r = 1; st.pop();
      for (var m = 2; m <= a[0]; m++) { f.add("fact(" + m + ") = " + m + " × " + r + " = " + m * r, "back", stackScene(st, "done")); r *= m; st.pop(); }
      f.add("Aakhri jawab: " + r, "back", stackScene(st));
      return f.frames;
    }
  });

  D.add({
    id: "hanoi", part: REC, title: "Tower of Hanoi",
    story: "Teen khambe aur gol chakke. Sab chakke doosre khambe par le jao, bada kabhi chhote ke upar nahi.",
    points: ["Upar ke n-1 chakke beech wale khambe par rakho.", "Sabse bada manzil par le jao.", "n-1 chakke uske upar le aao. Yehi recursion hai."],
    code: `
def hanoi(n, src, dst, mid):
    if n == 0:
        return
    hanoi(n - 1, src, mid, dst)
    print(src, "->", dst)            #@move
    hanoi(n - 1, mid, dst, src)

hanoi(3, "A", "C", "B")
`,
    speed: "2ⁿ - 1 chaal: O(2ⁿ). 64 chakkon mein arabon saal.",
    trap: "mid aur dst ka kram ulta likh dena.",
    quiz: ["3 chakkon ke liye kitni chaal?", ["7", "3", "9"]],
    input: [3], max: 1, check: function (a) { return a[0] >= 1 && a[0] <= 4; }, hint: "1 se 4 chakke.",
    run: function (a) {
      var f = F(), n = a[0], pegs = [[], [], []], count = 0;
      for (var d = n; d >= 1; d--) pegs[0].push(d);
      function add(say, hot) {
        var out = { n: [], t: [] };
        ["A", "B", "C"].forEach(function (name, p) {
          out.n.push({ id: "base" + p, x: p * 160, y: 30, w: 140, h: 10, v: "", s: "cmp" });
          out.t.push({ id: "name" + p, x: p * 160, y: 60, v: name, mid: 1 });
          pegs[p].forEach(function (d, i) { out.n.push({ id: "d" + d, x: p * 160, y: -i * 38, w: 30 + d * 28, h: 32, v: d, s: d === hot ? "cur" : "done" }); });
        });
        f.add(say, hot ? "move" : "", out);
      }
      add("Sab chakke A se C par le jaane hain.");
      (function go(k, s, t, m) {
        if (!k) return;
        go(k - 1, s, m, t);
        var d = pegs[s].pop(); pegs[t].push(d); count++;
        add("Chaal " + count + ": chakka " + d + ", " + "ABC"[s] + " se " + "ABC"[t], d);
        go(k - 1, m, t, s);
      })(n, 0, 2, 1);
      add("Ho gaya " + count + " chaalon mein!");
      return f.frames;
    }
  });

  D.add({
    id: "nqueens", part: REC, title: "Backtracking: 4 queens",
    story: "Bhool bhulaiya mein galat raasta mila to wapas aakar doosra try karte ho.",
    points: ["Har line mein ek queen rakho.", "Koi kisi ko maar na sake (column, tirchha).", "Fasi to peeche jao aur queen hatao. Ye <b>backtracking</b> hai."],
    code: `
def solve(row, cols, n=4):
    if row == n:
        return cols                              #@done
    for c in range(n):
        safe = all(c != pc and abs(c - pc) != row - r
                   for r, pc in enumerate(cols))  #@try
        if safe:
            result = solve(row + 1, cols + [c])   #@place
            if result:
                return result
            # yahan aaye to queen hatani hai      #@back
    return None

print(solve(0, []))
`,
    speed: "Bahut saare raaste: lagbhag O(n!). Galat raaste jaldi kaatne se bachat.",
    trap: "Sirf column check karna, tirchha bhool jaana.",
    quiz: ["Backtracking kya karta hai?", ["Galat chaal wapas leta hai", "Sirf ek raasta try karta hai", "Data sort karta hai"]],
    run: function () {
      var f = F(), n = 4, cols = [];
      function add(say, tag, tr, tc, st) {
        var m = [0, 1, 2, 3].map(function (r) { return [0, 1, 2, 3].map(function (c) { return cols[r] === c || (r === tr && c === tc) ? "Q" : ""; }); });
        f.add(say, tag, D.grid(m, { s: function (r, c) { return r === tr && c === tc ? st : (cols[r] === c ? "done" : ((r + c) % 2 ? "cmp" : "")); } }));
      }
      add("Khaali board.", "");
      (function solve(row) {
        if (row === n) { add("Chaaron queen safe. Hal mil gaya!", "done"); return true; }
        for (var c = 0; c < n; c++) {
          var safe = cols.every(function (pc, r) { return c !== pc && Math.abs(c - pc) !== row - r; });
          add("Line " + row + ", column " + c + (safe ? " safe hai." : " par hamla hoga."), "try", row, c, safe ? "cur" : "bad");
          if (safe) {
            cols.push(c); add("Queen rakhi.", "place");
            if (solve(row + 1)) return true;
            cols.pop(); add("Aage raasta band. Queen wapas.", "back", row, c, "bad");
          }
        }
        return false;
      })(0);
      return f.frames;
    }
  });

  D.add({
    id: "subsets", part: REC, title: "Saare subsets banana",
    story: "Tiffin mein kya le jaayein: har cheez ke liye do hi sawaal, loon ya na loon?",
    points: ["Har element: <b>lo</b> ya <b>chhodo</b>.", "n cheezein to 2ⁿ jode.", "Ye faisle ek ped banate hain."],
    code: `
def subsets(a, i=0, cur=[]):
    if i == len(a):
        print(cur)                       #@leaf
        return
    subsets(a, i + 1, cur + [a[i]])      #@take
    subsets(a, i + 1, cur)               #@skip

subsets([1, 2, 3])
`,
    speed: "O(2ⁿ). n bada hua to bahut dheema.",
    trap: "Ek hi list ko badalte rehna aur copy na banana.",
    quiz: ["4 cheezon ke kitne subsets?", ["16", "8", "4"]],
    run: function () {
      var f = F(), a = [1, 2, 3], found = [];
      function add(say, tag, cur) {
        f.add(say, tag, row(a, { idx: false, s: function (i) { return cur.indexOf(a[i]) >= 0 ? "done" : ""; } }),
          text("abhi: [" + cur.join(",") + "]", 0, 60, "now"),
          { t: found.map(function (s, i) { return { id: "s" + i, x: (i % 4) * 90, y: 100 + Math.floor(i / 4) * 30, v: s }; }) });
      }
      (function go(i, cur) {
        if (i === a.length) { found.push("[" + cur.join(",") + "]"); add("Ek subset mila.", "leaf", cur); return; }
        add(a[i] + " loonga.", "take", cur.concat([a[i]])); go(i + 1, cur.concat([a[i]]));
        add(a[i] + " chhod doonga.", "skip", cur); go(i + 1, cur);
      })(0, []);
      return f.frames;
    }
  });
})(DSA);
