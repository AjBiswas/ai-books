(function (D) {
  var F = D.film, row = D.row, text = D.text, grid = D.grid;
  var GR = "Greedy", DP = "Dynamic programming", STR = "String matching";

  D.add({
    id: "activity", part: GR, title: "Greedy: zyada se zyada kaam",
    story: "Mele mein bahut shows hain. Zyada se zyada dekhne hain to jo sabse jaldi khatam ho, use chuno.",
    points: ["<b>Greedy</b>: har baar abhi ka sabse accha chunav.", "Shows ko khatam hone ke time se sort karo.", "Jo pichle ke baad shuru ho, use lo."],
    code: `
shows = [(1, 3), (2, 5), (4, 7), (6, 8), (5, 9), (8, 10)]
end, picked = 0, []
for s, e in sorted(shows, key=lambda x: x[1]):   #@look
    if s >= end:
        picked.append((s, e))                    #@take
        end = e
    # warna takraata hai                         #@skip
print(picked)                                    #@end
`,
    speed: "Sort ke kaaran O(n log n).",
    trap: "Greedy har sawaal mein sahi nahi hota. Jaise ajeeb sikkon wala change.",
    quiz: ["Shows kis hisaab se sort kiye?", ["Khatam hone ke time", "Shuru hone ke time", "Lambai"]],
    run: function () {
      var f = F(), shows = [[1, 3], [2, 5], [4, 7], [6, 8], [5, 9], [8, 10]].sort(function (a, b) { return a[1] - b[1]; });
      var st = {}, end = 0;
      function add(say, tag) {
        f.add(say, tag, { n: shows.map(function (s, i) {
          return { id: "s" + i, x: (s[0] + s[1]) * 22, y: i * 42, w: (s[1] - s[0]) * 44 - 4, h: 32, v: s[0] + " se " + s[1], s: st[i] || "" };
        }) });
      }
      add("Khatam hone ke time se lage hue shows.", "");
      shows.forEach(function (s, i) {
        st[i] = "cur"; add("Show " + s[0] + " se " + s[1] + ". Pichla " + end + " par khatam.", "look");
        if (s[0] >= end) { st[i] = "done"; end = s[1]; add("Le liya.", "take"); }
        else { st[i] = "dim"; add("Takraata hai. Chhoda.", "skip"); }
      });
      add("Itne show dekh sakte ho (hare).", "end");
      return f.frames;
    }
  });

  D.add({
    id: "huffman", part: GR, title: "Huffman coding",
    story: "Jo shabd roz bolte ho uska chhota naam rakhte ho. Zyada aane wale akshar ko chhota code do.",
    points: ["Har akshar kitni baar aata hai gino.", "Do sabse chhote jodkar ek node banao.", "Baayein = 0, daayein = 1."],
    code: `
import heapq
freq = {"A": 5, "B": 9, "C": 12, "D": 13, "E": 16}
h = [(f, c, c) for c, f in freq.items()]
heapq.heapify(h)                               #@start
while len(h) > 1:
    f1, k1, left = heapq.heappop(h)            #@pick
    f2, k2, right = heapq.heappop(h)           #@pick
    heapq.heappush(h, (f1 + f2, k1 + k2, (left, right)))  #@merge

def show(node, code=""):
    if isinstance(node, str):
        print(node, code)                      #@code
    else:
        show(node[0], code + "0")
        show(node[1], code + "1")

show(h[0][2])
`,
    speed: "O(n log n).",
    trap: "Har baar dobara sabse chhote do chunne hain, naye node ko bhi shaamil karke.",
    quiz: ["Sabse zyada aane wale akshar ka code?", ["Chhota", "Lamba", "Sabka barabar"]],
    run: function () {
      var f = F(), forest = [["A", 5], ["B", 9], ["C", 12], ["D", 13], ["E", 16]].map(function (p) { return { k: p[0], v: p[1], ch: p[0] }; });
      function add(say, tag, hot, codes) {
        var parts = { n: [], e: [], t: [] }, x = 0;
        forest.forEach(function (root) {
          var width = 0;
          (function count(n) { if (n) { width++; count(n.l); count(n.r); } })(root);
          var t = D.tree(root, { gap: 46, s: hot, sub: function (k) {
            return /^.$/.test(k) ? k + (codes ? " = " + codes[k] : "") : "";
          } });
          t.n.forEach(function (n) { n.x += x; });
          parts.n = parts.n.concat(t.n); parts.e = parts.e.concat(t.e);
          x += width * 46 + 24;
        });
        f.add(say, tag, parts);
      }
      add("Har akshar aur uski ginti.", "start", {});
      var made = 0;
      while (forest.length > 1) {
        forest.sort(function (a, b) { return a.v - b.v; });
        var a = forest.shift(), b = forest.shift(), hot = {}; hot[a.k] = "cur"; hot[b.k] = "cur";
        forest.unshift(a, b);
        add("Do sabse chhote: " + a.v + " aur " + b.v, "pick", hot);
        forest.splice(0, 2, { k: "m" + made++, v: a.v + b.v, l: a, r: b });
        var h2 = {}; h2["m" + (made - 1)] = "done";
        add("Jodkar " + (a.v + b.v), "merge", h2);
      }
      var codes = {};
      (function walk(n, c) { if (!n.l) codes[n.k] = c; else { walk(n.l, c + "0"); walk(n.r, c + "1"); } })(forest[0], "");
      add("Root se chalo: baayein 0, daayein 1.", "code", {}, codes);
      return f.frames;
    }
  });

  D.add({
    id: "fib", part: DP, title: "DP kya hai: Fibonacci",
    story: "2 + 2 + 2 ka jawab ek baar nikal kar yaad rakho. Dobara poochhe to turant batao.",
    points: ["Bada sawaal chhote sawaalon se banta hai.", "Wahi chhota sawaal baar baar aata hai.", "Jawab <b>table mein likh lo</b>. Yehi DP hai."],
    code: `
def fib(n):
    dp = [0, 1]                          #@start
    for i in range(2, n + 1):
        dp.append(dp[i-1] + dp[i-2])     #@add
    return dp[n]                         #@end

print(fib(8))
`,
    speed: "Yaad rakhne se O(n). Sirf recursion se lagbhag O(2ⁿ).",
    trap: "Base values (0 aur 1) galat rakhna.",
    quiz: ["DP ka mool mantra?", ["Ek baar nikalo, yaad rakho", "Har baar dobara nikalo", "Sab sort karo"]],
    input: [8], max: 1, check: function (a) { return a[0] >= 2 && a[0] <= 12; }, hint: "2 se 12 tak ek number.",
    run: function (a) {
      var f = F(), dp = [0, 1];
      f.add("fib(0) = 0, fib(1) = 1", "start", row(dp));
      for (var i = 2; i <= a[0]; i++) {
        dp.push(dp[i - 1] + dp[i - 2]);
        var s = {}; s[i] = "cur"; s[i - 1] = s[i - 2] = "cmp";
        f.add(dp[i - 1] + " + " + dp[i - 2] + " = " + dp[i], "add", row(dp, { s: s }));
      }
      var e = {}; e[a[0]] = "done";
      f.add("fib(" + a[0] + ") = " + dp[a[0]], "end", row(dp, { s: e }));
      return f.frames;
    }
  });

  D.add({
    id: "kadane", part: DP, title: "Kadane: sabse bada tukda",
    story: "Game mein points milte aur katte hain. Lagataar kaunse rounds mein sabse zyada kamaya?",
    points: ["Har jagah poochho: purana saath le chaloon ya yahin se naya shuru?", "<code>cur = max(x, cur + x)</code>", "Sabse bada cur yaad rakho."],
    code: `
def kadane(a):
    cur = best = a[0]               #@start
    for x in a[1:]:
        cur = max(x, cur + x)       #@cur
        best = max(best, cur)       #@best
    return best                     #@end

print(kadane([-2, 1, -3, 4, -1, 2, 1, -5, 4]))
`,
    speed: "O(n) time, O(1) jagah.",
    trap: "best ko 0 se shuru karna. Saare negative hon to jawab galat.",
    quiz: ["[-3, -1, -2] ka jawab?", ["-1", "0", "-6"]],
    input: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
    run: function (a) {
      var f = F(), cur = a[0], best = a[0], from = 0;
      function add(say, tag, i) {
        f.add(say, tag, row(a, { s: function (k) { return k >= from && k <= i ? "cur" : ""; } }), text("cur = " + cur + "    best = " + best, 0, 80));
      }
      add("Pehle se shuru.", "start", 0);
      for (var i = 1; i < a.length; i++) {
        if (a[i] > cur + a[i]) { from = i; cur = a[i]; add("Purana bojh tha. " + a[i] + " se naya shuru.", "cur", i); }
        else { cur += a[i]; add(a[i] + " saath joda.", "cur", i); }
        if (cur > best) { best = cur; add("Naya record " + best, "best", i); }
      }
      add("Sabse bada jod: " + best, "end", a.length - 1);
      return f.frames;
    }
  });

  D.add({
    id: "coin", part: DP, title: "Coin change",
    story: "Dukandaar ko 11 rupaye lautane hain, kam se kam sikkon mein. Sikke: 1, 5, 6.",
    points: ["<code>dp[x]</code> = x rupaye ke liye kam se kam sikke.", "Har sikke ko aakhri sikka maan kar dekho.", "<code>dp[x] = 1 + min(dp[x - sikka])</code>"],
    code: `
def coins_needed(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount                     #@start
    for x in range(1, amount + 1):
        for c in coins:
            if c <= x:
                dp[x] = min(dp[x], dp[x - c] + 1) #@try
    return dp[amount]                             #@end

print(coins_needed([1, 5, 6], 11))
`,
    speed: "O(amount × sikkon ki ginti).",
    trap: "Greedy (pehle bada sikka) yahan 6+1+1+1+1+1 = 6 sikke deta hai. Sahi jawab 5+6 = 2.",
    quiz: ["Sikke 1, 5, 6. 10 rupaye ke liye?", ["2", "5", "3"]],
    input: [11], max: 1, check: function (a) { return a[0] >= 1 && a[0] <= 14; }, hint: "1 se 14 tak ek number.",
    run: function (a) {
      var f = F(), coins = [1, 5, 6], dp = [0];
      for (var i = 1; i <= a[0]; i++) dp.push("∞");
      function add(say, tag, x, from) {
        f.add(say, tag, row(dp, { w: 40, s: function (k) { return k === x ? "cur" : (k === from ? "cmp" : ""); } }), text("sikke: 1, 5, 6", 0, 70));
      }
      add("0 rupaye ke liye 0 sikke.", "start", 0);
      for (var x = 1; x <= a[0]; x++) coins.forEach(function (c) {
        if (c > x) return;
        var v = dp[x - c] + 1;
        if (dp[x] === "∞" || v < dp[x]) dp[x] = v;
        add(x + " rupaye, aakhri sikka " + c + ": " + v + " sikke. Best " + dp[x], "try", x, x - c);
      });
      add("Jawab: " + dp[a[0]] + " sikke", "end", a[0]);
      return f.frames;
    }
  });

  D.add({
    id: "knapsack", part: DP, title: "0/1 Knapsack",
    story: "Bag mein sirf 5 kilo aata hai. Kaunse khilaune lo ki khushi sabse zyada ho?",
    points: ["Har cheez: lo ya chhodo.", "<code>dp[i][w]</code> = pehli i cheezein, w kilo ka bag.", "Dono mein se jo zyada de."],
    code: `
items = [(1, 1), (3, 4), (4, 5)]          # (wazan, khushi)
W = 5
dp = [[0] * (W + 1) for _ in range(len(items) + 1)]
for i, (wt, val) in enumerate(items, 1):
    for w in range(W + 1):
        dp[i][w] = dp[i-1][w]                          #@skip
        if wt <= w:
            dp[i][w] = max(dp[i][w], dp[i-1][w-wt] + val)  #@take
print(dp[-1][W])                                       #@end
`,
    speed: "O(cheezein × W).",
    trap: "dp[i][w-wt] likhna: tab ek cheez baar baar le loge. dp[i-1] chahiye.",
    quiz: ["0/1 ka matlab?", ["Cheez poori lo ya mat lo", "Aadhi bhi le sakte ho", "Kitni baar bhi lo"]],
    run: function () {
      var f = F(), its = [[1, 1], [3, 4], [4, 5]], W = 5, dp = [[0, 0, 0, 0, 0, 0]];
      its.forEach(function () { dp.push(["", "", "", "", "", ""]); });
      var labels = ["kuch nahi", "1kg,1", "3kg,4", "4kg,5"];
      function add(say, tag, i, w, from) {
        f.add(say, tag, grid(dp, { rows: ["0", "1", "2", "3"], cols: [0, 1, 2, 3, 4, 5], s: function (r, c) {
          return r === i && c === w ? "cur" : (r === i - 1 && (c === w || c === from) ? "cmp" : "");
        } }), { t: labels.map(function (l, r) { return { id: "it" + r, x: 6 * 48, y: r * 44 + 5, v: l }; }) });
      }
      add("Line = cheezein, column = bag ka wazan.", "", 0, 0);
      its.forEach(function (it, k) {
        var i = k + 1;
        for (var w = 0; w <= W; w++) {
          dp[i][w] = dp[i - 1][w];
          add("Cheez " + i + " chhodi: " + dp[i][w], "skip", i, w);
          if (it[0] <= w) {
            var v = dp[i - 1][w - it[0]] + it[1];
            dp[i][w] = Math.max(dp[i][w], v);
            add("Lene par " + v + ". Best " + dp[i][w], "take", i, w, w - it[0]);
          }
        }
      });
      add("Sabse zyada khushi: " + dp[3][W], "end", 3, W);
      return f.frames;
    }
  });

  D.add({
    id: "lcs", part: DP, title: "Longest common subsequence",
    story: "Do doston ki gaano ki list. Dono mein same kram mein kitne gaane hain?",
    points: ["Akshar mile: tirchhe wale + 1.", "Nahi mile: upar aur baayein mein bada.", "Aakhri khaane mein jawab."],
    code: `
def lcs(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i-1] == b[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1             #@match
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])  #@miss
    return dp[-1][-1]                                   #@end

print(lcs("ACDB", "ADB"))
`,
    speed: "O(m × n).",
    trap: "Subsequence lagataar hona zaroori nahi. Substring hota hai.",
    quiz: ["\"ABC\" aur \"AC\" ka LCS?", ["2", "1", "3"]],
    run: function () {
      var f = F(), a = "ACDB", b = "ADB", dp = [];
      for (var i = 0; i <= a.length; i++) dp.push([0, i ? "" : 0, i ? "" : 0, i ? "" : 0]);
      function add(say, tag, r, c, from) {
        f.add(say, tag, grid(dp, { rows: ["-"].concat(a.split("")), cols: ["-"].concat(b.split("")), s: function (i, j) {
          return i === r && j === c ? "cur" : (from.some(function (p) { return p[0] === i && p[1] === j; }) ? "cmp" : "");
        } }));
      }
      add("Khaali string ke saath 0.", "", -1, -1, []);
      for (var i = 1; i <= a.length; i++) for (var j = 1; j <= b.length; j++) {
        if (a[i - 1] === b[j - 1]) { dp[i][j] = dp[i - 1][j - 1] + 1; add(a[i - 1] + " mil gaya: tirchha + 1 = " + dp[i][j], "match", i, j, [[i - 1, j - 1]]); }
        else { dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); add(a[i - 1] + " aur " + b[j - 1] + " alag: bada lo = " + dp[i][j], "miss", i, j, [[i - 1, j], [i, j - 1]]); }
      }
      add("LCS ki lambai: " + dp[a.length][b.length], "end", a.length, b.length, []);
      return f.frames;
    }
  });

  D.add({
    id: "lis", part: DP, title: "Longest increasing subsequence",
    story: "Line se kuch bachche chuno (kram mat badlo) ki unki lambai badhti jaye. Zyada se zyada kitne?",
    points: ["<code>dp[i]</code> = i par khatam hone wali sabse lambi badhti line.", "Pehle ke har chhote number se jud sakte ho.", "Sabse bada dp jawab hai."],
    code: `
def lis(a):
    dp = [1] * len(a)                        #@start
    for i in range(len(a)):
        for j in range(i):
            if a[j] < a[i]:                  #@cmp
                dp[i] = max(dp[i], dp[j] + 1)  #@grow
    return max(dp)                           #@end

print(lis([3, 1, 4, 2, 6, 5]))
`,
    speed: "Ye tareeka O(n²). Binary search wala O(n log n).",
    trap: "Aakhri dp[-1] lautana. Jawab max(dp) hai.",
    quiz: ["[5, 4, 3] ka LIS?", ["1", "3", "0"]],
    input: [3, 1, 4, 2, 6, 5], max: 8,
    run: function (a) {
      var f = F(), dp = a.map(function () { return 1; });
      function add(say, tag, i, j) {
        var s = {}; if (i != null) s[i] = "cur"; if (j != null) s[j] = "cmp";
        f.add(say, tag, row(a, { s: s, label: "a" }), row(dp, { y: 120, id: "dp", s: s, idx: false, label: "dp" }));
      }
      add("Har koi akela 1 lambai ka.", "start");
      for (var i = 0; i < a.length; i++) for (var j = 0; j < i; j++) {
        add(a[j] + " chhota hai " + a[i] + " se?", "cmp", i, j);
        if (a[j] < a[i] && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; add("Line lambi hui: " + dp[i], "grow", i, j); }
      }
      add("Sabse lambi: " + Math.max.apply(null, dp), "end");
      return f.frames;
    }
  });

  D.add({
    id: "paths", part: DP, title: "Grid mein raaste ginna",
    story: "Chinti upar baayein kone se neeche daayein jaana chahti hai. Sirf daayein ya neeche. Kitne raaste?",
    points: ["Pehli line aur pehla column: sirf 1 raasta.", "Baaki: upar se aane wale + baayein se aane wale.", "Aakhri khaana jawab."],
    code: `
R, C = 3, 5
dp = [[1] * C for _ in range(R)]              #@start
for r in range(1, R):
    for c in range(1, C):
        dp[r][c] = dp[r-1][c] + dp[r][c-1]    #@add
print(dp[-1][-1])                             #@end
`,
    speed: "O(R × C).",
    trap: "Pehli line ko 0 chhod dena. Sab 0 hi aayega.",
    quiz: ["2 × 2 grid mein kitne raaste?", ["2", "1", "4"]],
    run: function () {
      var f = F(), dp = [0, 1, 2].map(function (r) { return [0, 1, 2, 3, 4].map(function (c) { return r && c ? "" : 1; }); });
      function add(say, tag, r, c) {
        f.add(say, tag, grid(dp, { s: function (i, j) { return i === r && j === c ? "cur" : ((i === r - 1 && j === c) || (i === r && j === c - 1) ? "cmp" : ""); } }));
      }
      add("Kinare wale sab 1.", "start");
      for (var r = 1; r < 3; r++) for (var c = 1; c < 5; c++) {
        dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
        add(dp[r - 1][c] + " + " + dp[r][c - 1] + " = " + dp[r][c], "add", r, c);
      }
      add("Kul raaste: " + dp[2][4], "end", 2, 4);
      return f.frames;
    }
  });

  function slide(f, s, p, i, j, say, tag, state, extra) {
    var top = row(s, { w: 34, s: function (k) { return k === i ? state : ""; } });
    var low = row(p, { w: 34, y: 80, x: (i - j) * 42, id: "p", idx: false, s: function (k) { return k === j ? state : (k < j ? "done" : ""); } });
    f.add(say, tag, top, low, extra);
  }

  D.add({
    id: "naive", part: STR, title: "Pattern dhundhna: seedha tareeka",
    story: "Kitaab mein ek shabd dhundhna: har jagah ungli rakho aur akshar milate jao.",
    points: ["Pattern ko har shuruaati jagah par rakho.", "Akshar ek ek milao.", "Galat mila to pattern ek ghar aage."],
    code: `
def find(text, pat):
    for start in range(len(text) - len(pat) + 1):
        j = 0
        while j < len(pat) and text[start + j] == pat[j]:   #@cmp
            j += 1
        if j == len(pat):
            return start                                    #@found
        # warna ek ghar aage                               #@shift
    return -1

print(find("AAAAAB", "AAAB"))
`,
    speed: "Bura haal O(n × m).",
    trap: "Loop len(text) - len(pat) + 1 tak. +1 bhoole to aakhri jagah chhoot jaati hai.",
    quiz: ["Mismatch par ye tareeka kya karta hai?", ["Pattern ek ghar khiskata hai", "Ruk jaata hai", "Ulta chalta hai"]],
    run: function () {
      var f = F(), s = "AAAAAB".split(""), p = "AAAB".split("");
      for (var st = 0; st <= s.length - p.length; st++) {
        var j = 0;
        while (j < p.length) {
          var ok = s[st + j] === p[j];
          slide(f, s, p, st + j, j, s[st + j] + " aur " + p[j] + (ok ? " mile." : " alag."), "cmp", ok ? "cur" : "bad");
          if (!ok) break;
          j++;
        }
        if (j === p.length) { slide(f, s, p, st + j - 1, j, "Pattern mil gaya, index " + st, "found", "done"); break; }
        slide(f, s, p, st + j, j, "Ek ghar aage.", "shift", "bad");
      }
      return f.frames;
    }
  });

  D.add({
    id: "kmp", part: STR, title: "KMP: dobara mat padho",
    story: "Gaana yaad karte waqt galti hui to bilkul shuru se nahi, jahan tak sahi tha uske hisaab se aage badhte ho.",
    points: ["Pattern ki <b>lps</b> table: shuru aur aakhir kitne same.", "Mismatch par text mein peeche mat jao.", "Pattern ko lps ke hisaab se khiskao."],
    code: `
def kmp(text, pat):
    lps, k = [0] * len(pat), 0
    for i in range(1, len(pat)):
        while k and pat[i] != pat[k]:
            k = lps[k - 1]
        k += pat[i] == pat[k]
        lps[i] = k                    #@table
    j = 0
    for i, ch in enumerate(text):
        while j and ch != pat[j]:
            j = lps[j - 1]            #@jump
        if ch == pat[j]:              #@cmp
            j += 1
        if j == len(pat):
            return i - j + 1          #@found
    return -1

print(kmp("ABABCABABD", "ABABD"))
`,
    speed: "O(n + m).",
    trap: "lps[j] aur lps[j - 1] mein gadbad.",
    quiz: ["KMP ka fayda?", ["Text mein peeche nahi jaata", "Sorting karta hai", "Memory bilkul nahi leta"]],
    run: function () {
      var f = F(), s = "ABABCABABD".split(""), p = "ABABD".split(""), lps = [0, 0, 0, 0, 0], k = 0;
      function table(i) {
        var m = {}; if (i != null) m[i] = "cur";
        f.add("lps[" + i + "] = " + lps[i], "table", row(p, { w: 34, label: "pattern", s: m }), row(lps, { w: 34, y: 80, id: "lps", idx: false, s: m }));
      }
      table(0);
      for (var i = 1; i < p.length; i++) { while (k && p[i] !== p[k]) k = lps[k - 1]; if (p[i] === p[k]) k++; lps[i] = k; table(i); }
      var j = 0;
      for (i = 0; i < s.length; i++) {
        while (j && s[i] !== p[j]) {
          slide(f, s, p, i, j, s[i] + " aur " + p[j] + " alag.", "cmp", "bad");
          j = lps[j - 1];
          slide(f, s, p, i, j, "Pattern koodkar aage. Text wahin.", "jump", "cur");
        }
        var ok = s[i] === p[j];
        slide(f, s, p, i, j, s[i] + " aur " + p[j] + (ok ? " mile." : " alag."), "cmp", ok ? "cur" : "bad");
        if (ok) j++;
        if (j === p.length) { slide(f, s, p, i, j, "Mil gaya, index " + (i - j + 1), "found", "done"); break; }
      }
      return f.frames;
    }
  });

  D.add({
    id: "rabin", part: STR, title: "Rabin-Karp: number se milao",
    story: "Har khidki ka ek \"number\" banao. Number alag to shabd pakka alag, akshar milane ki zarurat nahi.",
    points: ["Pattern ka hash nikaalo.", "Text ki khidki ka hash nikalte hue khiskao.", "Hash mile tabhi akshar jaancho."],
    code: `
def rabin_karp(text, pat, mod=101):
    m = len(pat)
    h = lambda s: sum(ord(c) for c in s) % mod     # aasan hash
    want = h(pat)                                  #@want
    for i in range(len(text) - m + 1):
        if h(text[i:i+m]) == want:                 #@hash
            if text[i:i+m] == pat:                 #@check
                return i                           #@found
    return -1

print(rabin_karp("CABBAC", "BBA"))
`,
    speed: "Rolling hash ke saath aam taur par O(n + m). Upar ka aasan hash har khidki dobara jodta hai: O(n × m).",
    trap: "Hash same hone ka matlab string same hona nahi. Hamesha jaancho.",
    quiz: ["Hash mil gaya. Ab?", ["Akshar milakar jaancho", "Turant jawab do", "Chhod do"]],
    run: function () {
      var f = F(), s = "CABBAC", p = "BBA";
      function h(x) { return x.split("").reduce(function (a, c) { return a + c.charCodeAt(0); }, 0) % 101; }
      var want = h(p);
      function add(say, tag, i, st) {
        f.add(say, tag, row(s.split(""), { s: function (k) { return k >= i && k < i + 3 ? st : ""; } }), text("pattern BBA ka hash = " + want, 0, 80));
      }
      add("Pehle pattern ka hash.", "want", -9, "");
      for (var i = 0; i <= s.length - 3; i++) {
        var w = s.slice(i, i + 3), v = h(w);
        add(w + " ka hash " + v + (v === want ? ", mila!" : ", alag."), "hash", i, v === want ? "cur" : "cmp");
        if (v === want) {
          add(w === p ? "Akshar bhi same." : "Akshar alag: nakli match.", "check", i, w === p ? "done" : "bad");
          if (w === p) { add("Index " + i + " par mila.", "found", i, "done"); break; }
        }
      }
      return f.frames;
    }
  });
})(DSA);
