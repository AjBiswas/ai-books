(function (D) {
  var F = D.film, row = D.row, items = D.items, text = D.text;
  var START = "Shuruaat", FIND = "Dhundhna", PAT = "Chaalaki wale tareeke";

  D.add({
    id: "intro", part: START, title: "DSA kya hai?",
    story: "Tumhara kamra socho. Khilaune ek dibbe mein, kitaabein shelf par. Sahi jagah rakha to turant mil jaata hai.",
    points: ["<b>Data Structure</b> = cheezein rakhne ka tareeka (dibba, line, ped).",
      "<b>Algorithm</b> = kaam karne ke kadam, jaise Maggi banane ki recipe.",
      "Dono saath aate hain to program tez banta hai."],
    code: `
toys = [7, 3, 9, 5]            # data structure: ek list  #@make
biggest = toys[0]              #@first
for t in toys:                 # algorithm: ek ek ko dekho  #@look
    if t > biggest:            #@look
        biggest = t            #@new
print(biggest)                 #@end
`,
    speed: "Har khilaune ko ek baar dekha. 10 khilaune to 10 baar, 1000 to 1000 baar.",
    trap: "Pehle code likhna aur baad mein sochna. Pehle kadam kaagaz par likho.",
    quiz: ["Algorithm kya hota hai?", ["Kaam karne ke kadam", "Computer ka ek part", "Ek tarah ka dibba"]],
    input: [7, 3, 9, 5],
    run: function (a) {
      var f = F(), best = 0;
      f.add("Ye hamare khilaune hain. Sabse bada dhundhna hai.", "make", row(a));
      f.add("Pehle wale ko abhi ke liye sabse bada maan lo.", "first", row(a, { s: { 0: "done" } }));
      a.forEach(function (v, i) {
        var s = {}; s[best] = "done"; s[i] = "cur";
        f.add(v + " dekha. Kya ye " + a[best] + " se bada hai?", "look", row(a, { s: s, ptr: { t: i } }));
        if (v > a[best]) { best = i; var s2 = {}; s2[i] = "done"; f.add("Haan! Ab sabse bada " + v + " hai.", "new", row(a, { s: s2 })); }
      });
      var s3 = {}; s3[best] = "done";
      f.add("Jawab: " + a[best], "end", row(a, { s: s3 }));
      return f.frames;
    }
  });

  D.add({
    id: "bigo", part: START, title: "Big O: kaam kitna badhta hai",
    story: "Class mein 30 bachche. Ek ko toffee do: 1 kaam. Sabko do: 30 kaam. Sab ek doosre se haath milayein: bahut zyada kaam!",
    points: ["Big O batata hai: data badhne par <b>kadam kitne badhte hain</b>.",
      "<b>O(1)</b> hamesha utne hi kadam. <b>O(log n)</b> har baar aadha. <b>O(n)</b> har cheez ek baar.",
      "<b>O(n²)</b> har cheez ke saath har cheez. Bade data par bahut dheema."],
    code: `
import math
n = 8
print(1)                         # O(1)      #@one
print(int(math.log2(n)))         # O(log n)  #@log
print(sum(1 for i in range(n)))  # O(n)      #@lin
print(sum(1 for i in range(n) for j in range(n)))  # O(n^2)  #@sq
`,
    speed: "Upar se neeche: O(1) sabse tez, phir O(log n), O(n), O(n log n), aur O(n²) sabse dheema.",
    trap: "Big O seconds nahi batata. Ye sirf batata hai ki kaam kis raftaar se badhta hai.",
    quiz: ["1000 cheezon par do loop ek ke andar ek. Lagbhag kitne kadam?", ["10 lakh", "2000", "10"]],
    run: function () {
      var f = F();
      [2, 4, 8, 16, 32].forEach(function (n) {
        var vals = [["O(1)", 1, "one"], ["O(log n)", Math.log2(n), "log"], ["O(n)", n, "lin"], ["O(n²)", n * n, "sq"]];
        vals.forEach(function (v, k) {
          var scene = { n: [], t: [{ id: "h", x: 0, y: -50, v: "n = " + n + " cheezein" }] };
          vals.forEach(function (u, j) {
            if (j > k) return;
            var w = Math.max(40, Math.sqrt(u[1] / 1024) * 330);
            scene.t.push({ id: "l" + j, x: 0, y: j * 50 + 5, v: u[0] });
            scene.n.push({ id: "b" + j, x: 100 + w / 2, y: j * 50, w: w, h: 34, v: u[1], s: j === k ? "cur" : "cmp" });
          });
          f.add(v[0] + ": n = " + n + " par " + v[1] + " kadam.", v[2], scene);
        });
      });
      return f.frames;
    }
  });

  D.add({
    id: "array", part: START, title: "Array: dibbon ki line",
    story: "Train ke dabbe. Har dabbe ka number hai, to tum seedha 3 number dabbe mein ja sakte ho.",
    points: ["Dibbe ek line mein, ginti <b>0 se</b> shuru.",
      "Number (index) pata ho to cheez turant milti hai.",
      "Beech mein nayi cheez daalni ho to baaki sabko ek ghar aage khiskana padta hai."],
    code: `
a = [10, 20, 30, 40]        #@make
print(a[2])                 # seedha jaao  #@get
a.append(None)              # ek khaali jagah  #@room
for i in range(len(a) - 1, 1, -1):
    a[i] = a[i - 1]         # aage khiskao  #@shift
a[2] = 99                   #@put
print(a)
`,
    speed: "Padhna O(1). Beech mein daalna ya nikalna O(n), kyunki khiskana padta hai.",
    trap: "Index 0 se shuru hota hai. 4 dibbon mein aakhri index 3 hai, 4 nahi.",
    quiz: ["a = [5, 6, 7]. a[1] kya hai?", ["6", "5", "7"]],
    input: [10, 20, 30, 40],
    max: 8, check: function (a) { return a.length >= 3; }, hint: "3 se 8 number likho.",
    run: function (vals) {
      var f = F(), a = items(vals);
      f.add("Har dibbe ke neeche uska index likha hai.", "make", row(a));
      f.add("a[2] chahiye: seedha index 2 par gaye. Value " + a[2].v, "get", row(a, { s: { 2: "cur" } }));
      f.add("Index 2 par 99 daalna hai. Pehle peeche ek khaali dibba banao.", "room", row(a.concat([{ k: "new", v: "" }])));
      var b = a.slice();
      for (var i = a.length; i > 2; i--) {
        var shown = b.slice(0, i); shown[i] = b[i - 1]; shown[i - 1] = { k: "gap" + i, v: "" };
        var rest = b.slice(i + 1);
        b = shown.concat(rest);
        var s = {}; s[i] = "cur";
        f.add(b[i].v + " ek ghar aage khiska.", "shift", row(b, { s: s }));
      }
      b[2] = { k: "x99", v: 99 };
      f.add("Jagah ban gayi. 99 andar!", "put", row(b, { s: { 2: "done" } }));
      return f.frames;
    }
  });

  D.add({
    id: "string", part: START, title: "String aur palindrome",
    story: "\"NAMAN\" ulta padho, phir bhi NAMAN. Aise shabd ko palindrome kehte hain.",
    points: ["String = akshron ki array.", "Ek ungli shuru par, ek aakhir par.",
      "Dono akshar same to andar ki taraf chalo. Alag nikle to palindrome nahi."],
    code: `
def is_palindrome(s):
    i, j = 0, len(s) - 1      #@start
    while i < j:
        if s[i] != s[j]:      #@cmp
            return False      #@no
        i += 1                #@move
        j -= 1                #@move
    return True               #@yes

print(is_palindrome("naman"))
`,
    speed: "Aadhe akshron tak jaana padta hai: O(n). Extra jagah O(1).",
    trap: "Bade aur chhote akshar alag hote hain: 'N' aur 'n' same nahi.",
    quiz: ["Inmein palindrome kaunsa hai?", ["level", "apple", "train"]],
    run: function () {
      var f = F(), s = "RACECAR".split(""), i = 0, j = s.length - 1, st = {};
      f.add("Kya RACECAR palindrome hai?", "start", row(s, { ptr: { i: i, j: j } }));
      while (i < j) {
        st[i] = st[j] = "cur";
        f.add(s[i] + " aur " + s[j] + " same hain?", "cmp", row(s, { s: st, ptr: { i: i, j: j } }));
        st[i] = st[j] = "done"; i++; j--;
        f.add("Haan. Dono ungliyan andar khiskao.", "move", row(s, { s: st, ptr: i === j ? { "i=j": i } : { i: i, j: j } }));
      }
      st[i] = "done";
      f.add("Sab jode mil gaye. Ye palindrome hai!", "yes", row(s, { s: st }));
      return f.frames;
    }
  });

  D.add({
    id: "matrix", part: START, title: "Matrix: 2D array",
    story: "Chess board ya cinema ki seatein: pehle line number, phir seat number.",
    points: ["Matrix = array ke andar arrays.", "<code>m[r][c]</code> matlab r wali line, c wala khaana.",
      "Poori matrix ghoomne ke liye do loop."],
    code: `
m = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 9]]
total = 0                    #@start
for r in range(3):
    for c in range(3):
        total += m[r][c]     #@add
print(total)                 #@end
`,
    speed: "R lines aur C khaane: O(R × C).",
    trap: "m[r][c] mein pehle line (row) aati hai, phir column. Ulta mat likhna.",
    quiz: ["Upar wali matrix mein m[1][2] kya hai?", ["6", "8", "2"]],
    run: function () {
      var f = F(), m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], total = 0;
      var o = { rows: [0, 1, 2], cols: [0, 1, 2] };
      f.add("3 line, 3 column. total = 0", "start", D.grid(m, o));
      m.forEach(function (line, r) {
        line.forEach(function (v, c) {
          total += v;
          f.add("m[" + r + "][" + c + "] = " + v + " joda", "add",
            D.grid(m, { rows: o.rows, cols: o.cols, s: function (i, j) { return i === r && j === c ? "cur" : (i * 3 + j < r * 3 + c ? "done" : ""); } }),
            text("total = " + total, 0, 160));
        });
      });
      f.add("Poora jod: " + total, "end", D.grid(m, { rows: o.rows, cols: o.cols, s: function () { return "done"; } }), text("total = " + total, 0, 160));
      return f.frames;
    }
  });

  D.add({
    id: "bits", part: START, title: "Bits: 0 aur 1 ka khel",
    story: "8 switch socho. Har switch on (1) ya off (0). Computer har number aise hi yaad rakhta hai.",
    points: ["Har switch ki keemat dugni: 1, 2, 4, 8, 16...", "<code>n &amp; 1</code> batata hai aakhri switch on hai, matlab number odd hai.",
      "<code>n &gt;&gt; 1</code> sabko ek ghar daayein khiskata hai, yaani aadha."],
    code: `
def count_ones(n):
    count = 0                 #@start
    while n:
        count += n & 1        #@check
        n >>= 1               #@shift
    return count              #@end

print(count_ones(13))
`,
    speed: "Number mein jitne bit, utne kadam: O(log n).",
    trap: "<code>&amp;</code> aur <code>and</code> alag cheezein hain. Bits ke liye <code>&amp;</code>.",
    quiz: ["5 ko binary mein kaise likhenge?", ["101", "110", "011"]],
    input: [13], max: 1, check: function (a) { return a[0] >= 0 && a[0] <= 255; }, hint: "0 se 255 tak ek number likho.",
    run: function (a) {
      var f = F(), n = a[0], count = 0;
      function scene(v, s) {
        var b = v.toString(2).padStart(8, "0").split("");
        return [row(b, { s: s, idx: false }), row([128, 64, 32, 16, 8, 4, 2, 1], { y: 60, idx: false, id: "w", s: function () { return "dim"; } }),
          text("n = " + v + "    count = " + count, 0, 115)];
      }
      function add(say, tag, s) { var p = scene(n, s); f.add(say, tag, p[0], p[1], p[2]); }
      add(n + " ke switch dekho. Neeche har switch ki keemat.", "start");
      while (n) {
        var bit = n & 1; count += bit;
        add("Aakhri switch " + (bit ? "on hai, count badhao." : "off hai."), "check", { 7: bit ? "done" : "bad" });
        n >>= 1;
        add("Sab ek ghar daayein khiske.", "shift");
      }
      add("Total on switch: " + count, "end");
      return f.frames;
    }
  });

  D.add({
    id: "linear", part: FIND, title: "Linear search",
    story: "Bag mein laal pencil dhundhni hai. Ek ek karke sab nikaalo jab tak mil na jaye.",
    points: ["Shuru se chalo.", "Har dibba check karo.", "Mil gaya to ruk jao. Khatam ho gaya to hai hi nahi."],
    code: `
def search(a, target):
    for i in range(len(a)):
        if a[i] == target:     #@check
            return i           #@found
    return -1                  #@none

print(search([4, 9, 2, 7], 2))
`,
    speed: "Sabse bura haal: sab check karne pade, O(n).",
    trap: "Nahi milne par kya lautana hai, ye bhoolna mat. Yahan -1.",
    quiz: ["Linear search ke liye data sorted hona zaroori hai?", ["Nahi", "Haan", "Sirf chhote data mein"]],
    input: [4, 9, 2, 7, 5, 7], hint: "1 se 10 number likho. Aakhri number dhundha jayega.",
    run: function (v) {
      var f = F(), a = v.length > 1 ? v.slice(0, -1) : v, t = v[v.length - 1], s = {};
      for (var i = 0; i < a.length; i++) {
        s[i] = "cur";
        f.add("Kya " + a[i] + " == " + t + "?", "check", row(a, { s: s, ptr: { i: i } }), text("dhundhna hai: " + t, 0, 80));
        if (a[i] === t) { s[i] = "done"; f.add("Mil gaya! Index " + i, "found", row(a, { s: s }), text("dhundhna hai: " + t, 0, 80)); return f.frames; }
        s[i] = "dim";
      }
      f.add(t + " yahan hai hi nahi. -1", "none", row(a, { s: s }), text("dhundhna hai: " + t, 0, 80));
      return f.frames;
    }
  });

  D.add({
    id: "binary", part: FIND, title: "Binary search",
    story: "Dictionary mein shabd dhundhte ho to beech se kholte ho. Phir aadhi kitaab chhod dete ho.",
    points: ["Data <b>sorted</b> hona chahiye.", "Beech wala dekho.",
      "Chahiye wala bada hai to baayaan aadha phenk do, chhota hai to daayaan."],
    code: `
def binary_search(a, target):
    lo, hi = 0, len(a) - 1       #@start
    while lo <= hi:
        mid = (lo + hi) // 2     #@mid
        if a[mid] == target:
            return mid           #@found
        if a[mid] < target:
            lo = mid + 1         #@right
        else:
            hi = mid - 1         #@left
    return -1                    #@none

print(binary_search([1, 3, 5, 7, 9, 11], 9))
`,
    speed: "Har kadam par data aadha: O(log n). 10 lakh cheezon mein sirf lagbhag 20 kadam.",
    trap: "Unsorted data par ye galat jawab deta hai.",
    quiz: ["Binary search ki sabse zaroori shart?", ["Data sorted ho", "Data chhota ho", "Sab number alag hon"]],
    input: [2, 5, 8, 12, 16, 23, 38, 23], hint: "1 se 10 number likho. Aakhri number dhundha jayega.",
    run: function (v) {
      var a = (v.length > 1 ? v.slice(0, -1) : v.slice()).sort(function (x, y) { return x - y; });
      var f = F(), t = v[v.length - 1], lo = 0, hi = a.length - 1;
      function add(say, tag, mid, state) {
        var p = {}; p.lo = lo; if (mid != null) p.mid = mid; p.hi = hi;
        f.add(say, tag, row(a, { s: function (i) { return i === mid ? state : (i < lo || i > hi ? "dim" : ""); }, ptr: p }), text("dhundhna hai: " + t, 0, 80));
      }
      add("Sorted line. " + t + " dhundhna hai.", "start");
      while (lo <= hi) {
        var m = (lo + hi) >> 1;
        add("Beech mein " + a[m] + " hai.", "mid", m, "cur");
        if (a[m] === t) { add("Mil gaya! Index " + m, "found", m, "done"); return f.frames; }
        if (a[m] < t) { lo = m + 1; add(a[m] + " chhota hai. Baayaan hissa gaya.", "right"); }
        else { hi = m - 1; add(a[m] + " bada hai. Daayaan hissa gaya.", "left"); }
      }
      add(t + " nahi mila.", "none");
      return f.frames;
    }
  });

  D.add({
    id: "twopointer", part: PAT, title: "Two pointers",
    story: "Do dost sorted line ke do sire se chalte hain, aisa joda dhundhne jinki umar ka jod 17 ho.",
    points: ["Ek pointer chhote sire par, ek bade sire par.", "Jod kam hai to chhote wala aage.", "Jod zyada hai to bade wala peeche."],
    code: `
def pair_sum(a, target):        # a sorted hai
    i, j = 0, len(a) - 1        #@start
    while i < j:
        s = a[i] + a[j]         #@sum
        if s == target:
            return i, j         #@found
        if s < target:
            i += 1              #@small
        else:
            j -= 1              #@big
    return None                 #@none

print(pair_sum([1, 3, 4, 6, 8, 11], 10))
`,
    speed: "O(n). Har jodi try karte to O(n²) lagta.",
    trap: "Ye trick sorted data par chalti hai.",
    quiz: ["Jod target se kam hai. Kya karein?", ["Chhote wala pointer aage", "Bade wala pointer peeche", "Ruk jao"]],
    run: function () {
      var f = F(), a = [1, 3, 4, 6, 8, 11, 15], t = 17, i = 0, j = a.length - 1;
      function add(say, tag, state) {
        var s = {}; s[i] = s[j] = state || "cur";
        f.add(say, tag, row(a, { s: s, ptr: { i: i, j: j } }), text("target = " + t, 0, 80));
      }
      add("Do sire se shuru.", "start");
      while (i < j) {
        var s = a[i] + a[j];
        add(a[i] + " + " + a[j] + " = " + s, "sum");
        if (s === t) { add("Joda mil gaya!", "found", "done"); return f.frames; }
        if (s < t) { i++; add("Kam hai. i aage badhao.", "small"); }
        else { j--; add("Zyada hai. j peeche lao.", "big"); }
      }
      add("Koi joda nahi.", "none");
      return f.frames;
    }
  });

  D.add({
    id: "window", part: PAT, title: "Sliding window",
    story: "Train ki khidki se 3 ped dikhte hain. Train chali: ek ped gaya, ek naya aaya. Dobara teeno ginne ki zarurat nahi.",
    points: ["k lagataar cheezon ka sabse bada jod chahiye.", "Pehli window ka jod nikaalo.",
      "Khidki khiskao: naya jodo, purana ghatao."],
    code: `
def max_window(a, k):
    s = sum(a[:k])               #@first
    best = s                     #@first
    for i in range(k, len(a)):
        s += a[i] - a[i - k]     #@slide
        best = max(best, s)      #@best
    return best                  #@end

print(max_window([2, 1, 5, 1, 3, 2], 3))
`,
    speed: "O(n). Har window dobara jodte to O(n × k).",
    trap: "Purana element a[i - k] hai, a[i - k - 1] nahi.",
    quiz: ["Window khiskne par kya karte hain?", ["Naya jodo, purana ghatao", "Poora jod dobara karo", "Sirf naya jodo"]],
    input: [2, 1, 5, 1, 3, 2, 6], check: function (a) { return a.length >= 3; }, hint: "3 se 10 number likho. Window 3 ki hai.",
    run: function (a) {
      var f = F(), k = 3, s = a[0] + a[1] + a[2], best = s;
      function add(say, tag, lo) {
        f.add(say, tag, row(a, { s: function (i) { return i >= lo && i < lo + k ? "cur" : ""; } }), text("jod = " + s + "    best = " + best, 0, 80));
      }
      add("Pehli khidki ka jod " + s, "first", 0);
      for (var i = k; i < a.length; i++) {
        s += a[i] - a[i - k];
        add(a[i] + " andar aaya, " + a[i - k] + " bahar gaya.", "slide", i - k + 1);
        if (s > best) { best = s; add("Naya record: " + best, "best", i - k + 1); }
      }
      add("Sabse bada jod: " + best, "end", a.length - k);
      return f.frames;
    }
  });

  D.add({
    id: "prefix", part: PAT, title: "Prefix sum",
    story: "Roz gullak mein paise daalte ho aur har din ka total likhte ho. Beech ke dinon ki bachat bas ek ghatav se nikal aati hai.",
    points: ["<code>p[i]</code> = pehle i cheezon ka jod.", "Ek baar banao.",
      "l se r tak ka jod = <code>p[r+1] - p[l]</code>."],
    code: `
def build(a):
    p = [0]                      #@start
    for x in a:
        p.append(p[-1] + x)      #@add
    return p

p = build([3, 1, 4, 1, 5])
print(p[4] - p[1])               # index 1 se 3  #@ask
`,
    speed: "Banane mein O(n). Uske baad har sawaal O(1).",
    trap: "p mein shuru ka 0 mat bhoolo, warna formula bigad jayega.",
    quiz: ["a = [2, 2, 2]. Prefix array?", ["[0, 2, 4, 6]", "[2, 4, 6]", "[0, 2, 2, 2]"]],
    input: [3, 1, 4, 1, 5], max: 8, check: function (a) { return a.length >= 4; }, hint: "4 se 8 number likho.",
    run: function (a) {
      var f = F(), p = [0];
      function add(say, tag, sa, sp) {
        f.add(say, tag, row(a, { s: sa, label: "a" }), row(p, { y: 130, id: "p", s: sp, label: "p" }));
      }
      add("p ki shuruaat 0 se.", "start", {}, { 0: "cur" });
      a.forEach(function (x, i) {
        p.push(p[i] + x);
        var sa = {}, sp = {}; sa[i] = "cur"; sp[i] = "cmp"; sp[i + 1] = "cur";
        add(p[i] + " + " + x + " = " + p[i + 1], "add", sa, sp);
      });
      add("Index 1 se 3 ka jod: " + p[4] + " - " + p[1] + " = " + (p[4] - p[1]), "ask", { 1: "done", 2: "done", 3: "done" }, { 4: "cur", 1: "bad" });
      return f.frames;
    }
  });

  D.add({
    id: "hash", part: PAT, title: "Hash table",
    story: "School mein roll number se almari milti hai. Roll number 23 hai to almari seedha 23 % 5 = 3.",
    points: ["<b>Hash function</b> key ko almari number banata hai.", "Ek almari mein do aa jayein to <b>collision</b>.",
      "Collision mein wahin ek chhoti list bana dete hain. Python ka <code>dict</code> bhi hashing use karta hai."],
    code: `
table = [[] for _ in range(5)]   #@start

def put(key):
    slot = key % 5               #@hash
    table[slot].append(key)      #@put

for k in [12, 7, 23, 10]:
    put(k)

print(23 in table[23 % 5])       # dhundhna  #@find
`,
    speed: "Aam taur par daalna aur dhundhna O(1). Sab ek hi almari mein gaye to O(n).",
    trap: "Collision ho hi nahi sakta, ye sochna. Hamesha uska intezaam rakho.",
    quiz: ["Table size 5 hai. Key 17 kahan jayegi?", ["Slot 2", "Slot 3", "Slot 7"]],
    input: [12, 7, 23, 10, 17], max: 8, check: function (a) { return a.every(function (x) { return x >= 0; }); }, hint: "1 se 8 number likho, 0 ya bada.",
    run: function (keys) {
      var f = F(), t = [[], [], [], [], []];
      function scene(hot, key) {
        var out = { n: [], t: [] };
        t.forEach(function (list, i) {
          out.n.push({ id: "s" + i, x: 0, y: i * 54, w: 56, h: 44, v: "#" + i, s: i === hot ? "cur" : "cmp" });
          list.forEach(function (v, j) { out.n.push({ id: "k" + v.id, x: 75 + j * 62, y: i * 54, w: 52, h: 40, v: v.v, s: v.v === key ? "done" : "" }); });
        });
        return out;
      }
      f.add("5 khaali almariyan.", "start", scene());
      keys.forEach(function (k, n) {
        var s = k % 5;
        f.add(k + " % 5 = " + s + ". Almari #" + s, "hash", scene(s));
        var hit = t[s].length;
        t[s].push({ id: n, v: k });
        f.add(hit ? "Collision! Pehle se koi hai, saath mein rakh do." : k + " rakh diya.", "put", scene(s, k));
      });
      var q = keys[keys.length - 1];
      f.add(q + " dhundhna: sirf almari #" + (q % 5) + " kholo.", "find", scene(q % 5, q));
      return f.frames;
    }
  });
})(DSA);
