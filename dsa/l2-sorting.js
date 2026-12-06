(function (D) {
  var F = D.film, row = D.row, items = D.items, text = D.text;
  var P = "Sorting", IN = [5, 2, 8, 1, 9, 3];

  function vals(a) { return a.map(function (x) { return x.v; }).join(", "); }
  function swap(a, i, j) { var t = a[i]; a[i] = a[j]; a[j] = t; }
  // states: [indexes yellow], set of finished indexes
  function marks(cur, done) {
    return function (i) { return cur.indexOf(i) >= 0 ? "cur" : (done(i) ? "done" : ""); };
  }
  var none = function () { return false; }, all = function () { return true; };

  D.add({
    id: "bubble", part: P, title: "Bubble sort",
    story: "Paani mein bulbule upar jaate hain. Yahan sabse bada number har chakkar mein aakhir tak pahunch jaata hai.",
    points: ["Padosi do ko dekho.", "Ulte kram mein hain to adla badli karo.", "Har chakkar ke baad ek number pakki jagah par."],
    code: `
def bubble_sort(a):
    n = len(a)
    for end in range(n - 1, 0, -1):
        for i in range(end):
            if a[i] > a[i + 1]:                    #@cmp
                a[i], a[i + 1] = a[i + 1], a[i]    #@swap
        # a[end] ab pakka                          #@fix
    return a                                       #@end

print(bubble_sort([5, 2, 8, 1]))
`,
    speed: "O(n²). Seekhne ke liye accha, bade data ke liye dheema.",
    trap: "Andar wala loop end tak hi chalao, warna a[i + 1] list ke bahar jayega.",
    quiz: ["Pehle chakkar ke baad kya pakka hota hai?", ["Sabse bada aakhir mein", "Sabse chhota shuru mein", "Kuch nahi"]],
    input: IN,
    run: function (v) {
      var f = F(), a = items(v), n = a.length;
      f.add("Shuru: " + vals(a), "", row(a));
      for (var end = n - 1; end > 0; end--) {
        var fixed = function (i) { return i > end; };
        for (var i = 0; i < end; i++) {
          f.add(a[i].v + " aur " + a[i + 1].v + " ko dekho.", "cmp", row(a, { s: marks([i, i + 1], fixed) }));
          if (a[i].v > a[i + 1].v) { swap(a, i, i + 1); f.add("Ulte the. Adla badli!", "swap", row(a, { s: marks([i, i + 1], fixed) })); }
        }
        f.add(a[end].v + " apni pakki jagah par.", "fix", row(a, { s: marks([], function (i) { return i >= end; }) }));
      }
      f.add("Sorted: " + vals(a), "end", row(a, { s: marks([], all) }));
      return f.frames;
    }
  });

  D.add({
    id: "selection", part: P, title: "Selection sort",
    story: "Line mein bachche. Sabse chhote ko bulao aur pehle khada karo. Phir bache hue mein se agla.",
    points: ["Bache hue mein <b>sabse chhota</b> dhundho.", "Use aage wali khaali jagah se badlo.", "Yehi dohrao."],
    code: `
def selection_sort(a):
    n = len(a)
    for i in range(n):
        small = i                                #@start
        for j in range(i + 1, n):
            if a[j] < a[small]:                  #@cmp
                small = j                        #@new
        a[i], a[small] = a[small], a[i]          #@swap
    return a                                     #@end

print(selection_sort([5, 2, 8, 1]))
`,
    speed: "Hamesha O(n²), data pehle se sorted ho tab bhi.",
    trap: "Swap andar wale loop ke baad karo, andar nahi.",
    quiz: ["Har chakkar mein kitne swap?", ["Zyada se zyada 1", "n", "Koi had nahi"]],
    input: IN,
    run: function (v) {
      var f = F(), a = items(v), n = a.length;
      for (var i = 0; i < n; i++) {
        var m = i, fixed = function (k) { return k < i; };
        var st = function (j) { return function (k) { return k === m ? "bad" : (k === j ? "cur" : (k < i ? "done" : "")); }; };
        f.add("Jagah " + i + " ke liye sabse chhota chahiye.", "start", row(a, { s: st(-1), ptr: { i: i } }));
        for (var j = i + 1; j < n; j++) {
          f.add(a[j].v + " chhota hai " + a[m].v + " se?", "cmp", row(a, { s: st(j), ptr: { i: i, j: j } }));
          if (a[j].v < a[m].v) { m = j; f.add("Naya sabse chhota: " + a[m].v, "new", row(a, { s: st(j), ptr: { i: i } })); }
        }
        swap(a, i, m);
        f.add(a[i].v + " jagah " + i + " par aa gaya.", "swap", row(a, { s: marks([], function (k) { return k <= i; }) }));
      }
      f.add("Sorted: " + vals(a), "end", row(a, { s: marks([], all) }));
      return f.frames;
    }
  });

  D.add({
    id: "insertion", part: P, title: "Insertion sort",
    story: "Taash ke patte haath mein lagate ho: naya patta uthaya aur sahi jagah ghusa diya.",
    points: ["Baayaan hissa hamesha sorted.", "Agla patta uthao.", "Bade patton ko daayein khiskao aur use wahan rakho."],
    code: `
def insertion_sort(a):
    for i in range(1, len(a)):                     #@pick
        j = i
        while j > 0 and a[j - 1] > a[j]:           #@cmp
            a[j - 1], a[j] = a[j], a[j - 1]        #@swap
            j -= 1
    return a                                       #@end

print(insertion_sort([5, 2, 8, 1]))
`,
    speed: "Bura haal O(n²). Lagbhag sorted data par O(n), bahut tez.",
    trap: "j &gt; 0 check bhoologe to index -1 se a ka aakhri element utha lega.",
    quiz: ["Insertion sort sabse tez kab?", ["Data lagbhag sorted ho", "Data ulta ho", "Data bahut bada ho"]],
    input: IN,
    run: function (v) {
      var f = F(), a = items(v);
      for (var i = 1; i < a.length; i++) {
        var j = i, left = function (k) { return k <= i; };
        f.add(a[i].v + " uthaya.", "pick", row(a, { s: marks([i], function (k) { return k < i; }) }));
        while (j > 0) {
          f.add("Baayein wala " + a[j - 1].v + " bada hai " + a[j].v + " se?", "cmp", row(a, { s: marks([j - 1, j], left) }));
          if (a[j - 1].v <= a[j].v) break;
          swap(a, j - 1, j); j--;
          f.add("Haan, jagah badlo.", "swap", row(a, { s: marks([j], left) }));
        }
      }
      f.add("Sorted: " + vals(a), "end", row(a, { s: marks([], all) }));
      return f.frames;
    }
  });

  D.add({
    id: "merge", part: P, title: "Merge sort",
    story: "Badi copy jaanchni hai: aadhi dost ko do. Woh bhi aadhi aage deta hai. Phir sorted dher milate jao.",
    points: ["<b>Todo</b>: aadha aadha jab tak ek ek bache.", "<b>Jodo</b>: do sorted hisson ke aage wale dekho, chhota pehle lo.",
      "Ise divide and conquer kehte hain."],
    code: `
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left = merge_sort(a[:mid])                 #@split
    right = merge_sort(a[mid:])                #@split
    out = []
    while left and right:
        pick = left if left[0] <= right[0] else right
        out.append(pick.pop(0))                #@take
    return out + left + right                  #@done

print(merge_sort([5, 2, 8, 1]))
`,
    speed: "O(n log n) hamesha. Extra jagah O(n). (Is code mein pop(0) seekhne ke liye hai, asli code index use karta hai.)",
    trap: "Aakhir mein bache hue elements jodna bhool jaana.",
    quiz: ["Merge sort ka time?", ["O(n log n)", "O(n²)", "O(log n)"]],
    input: IN, max: 8,
    run: function (v) {
      var f = F(), a = items(v), pos = {};
      a.forEach(function (x, i) { pos[x.k] = [i, 0]; });
      function scene(cur, done) {
        var out = { n: [] };
        a.forEach(function (x) {
          var p = pos[x.k];
          out.n.push({ id: x.k, x: p[0] * 62, y: p[1] * 70, w: 48, h: 44, v: x.v, s: cur.indexOf(x) >= 0 ? "cur" : (done.indexOf(x) >= 0 ? "done" : "") });
        });
        return out;
      }
      (function sort(list, lo, d) {
        if (list.length <= 1) return list;
        var mid = list.length >> 1, L = list.slice(0, mid), R = list.slice(mid);
        L.forEach(function (x, i) { pos[x.k] = [lo + i - 0.15, d + 1]; });
        R.forEach(function (x, i) { pos[x.k] = [lo + mid + i + 0.15, d + 1]; });
        f.add("Todo: [" + vals(L) + "] aur [" + vals(R) + "]", "split", scene(list, []));
        L = sort(L, lo, d + 1);
        R = sort(R, lo + mid, d + 1);
        var out = [];
        while (L.length || R.length) {
          var side = !R.length || (L.length && L[0].v <= R[0].v) ? L : R, x = side.shift();
          pos[x.k] = [lo + out.length, d];
          out.push(x);
          f.add("Chhota wala upar: " + x.v, "take", scene([x], out));
        }
        f.add("Jud gaya: [" + vals(out) + "]", "done", scene([], out));
        return out;
      })(a.slice(), 0, 0);
      f.add("Poora sorted!", "done", scene([], a));
      return f.frames;
    }
  });

  D.add({
    id: "quick", part: P, title: "Quick sort",
    story: "Ek bachche ko captain (pivot) banao. Usse chhote baayein, bade daayein. Captain ki jagah pakki.",
    points: ["Aakhri number ko <b>pivot</b> lo.", "Chhoton ko aage ikattha karo.", "Pivot beech mein. Ab dono taraf yehi karo."],
    code: `
def quick_sort(a, lo=0, hi=None):
    if hi is None:
        hi = len(a) - 1
    if lo >= hi:
        return a
    pivot, i = a[hi], lo                    #@pivot
    for j in range(lo, hi):
        if a[j] < pivot:                    #@cmp
            a[i], a[j] = a[j], a[i]         #@swap
            i += 1
    a[i], a[hi] = a[hi], a[i]               #@place
    quick_sort(a, lo, i - 1)
    quick_sort(a, i + 1, hi)
    return a

print(quick_sort([5, 2, 8, 1]))
`,
    speed: "Aam taur par O(n log n). Har baar kharab pivot mila to O(n²).",
    trap: "Sorted data par aakhri element ko pivot lena sabse bura case hai. Random pivot lo.",
    quiz: ["Partition ke baad pivot kahan hota hai?", ["Apni final jagah par", "Hamesha beech mein", "Hamesha aakhir mein"]],
    input: IN,
    run: function (v) {
      var f = F(), a = items(v), fixed = {};
      function add(say, tag, cur, piv, lo, hi) {
        f.add(say, tag, row(a, { s: function (k) {
          return k === piv ? "bad" : (cur.indexOf(k) >= 0 ? "cur" : (fixed[k] ? "done" : (k < lo || k > hi ? "dim" : "")));
        } }));
      }
      (function sort(lo, hi) {
        if (lo > hi) return;
        if (lo === hi) { fixed[lo] = 1; return; }
        var p = a[hi].v, i = lo;
        add("Pivot (laal) = " + p, "pivot", [], hi, lo, hi);
        for (var j = lo; j < hi; j++) {
          add(a[j].v + " chhota hai " + p + " se?", "cmp", [j], hi, lo, hi);
          if (a[j].v < p) { swap(a, i, j); add("Haan, aage bhejo.", "swap", [i], hi, lo, hi); i++; }
        }
        swap(a, i, hi); fixed[i] = 1;
        add("Pivot " + p + " apni pakki jagah par.", "place", [], -1, lo, hi);
        sort(lo, i - 1); sort(i + 1, hi);
      })(0, a.length - 1);
      f.add("Sorted: " + vals(a), "", row(a, { s: marks([], all) }));
      return f.frames;
    }
  });

  D.add({
    id: "counting", part: P, title: "Counting sort",
    story: "Rang wali goliyan hain. Har rang kitni baar aaya gino, phir ginti ke hisaab se wapas lagao.",
    points: ["Compare bilkul nahi karte.", "Har value ki ginti rakho.", "Chhoti value se shuru karke likhte jao."],
    code: `
def counting_sort(a):              # 0 se 9 tak ke number
    count = [0] * 10               #@start
    for x in a:
        count[x] += 1              #@count
    out = []
    for value in range(10):
        out += [value] * count[value]   #@write
    return out                     #@end

print(counting_sort([4, 2, 2, 8, 3]))
`,
    speed: "O(n + k), jahan k values ki range hai. Chhoti range par bahut tez.",
    trap: "Range bahut badi ho (jaise 0 se 100 crore) to memory barbaad.",
    quiz: ["Counting sort kab accha hai?", ["Values ki range chhoti ho", "Data strings ho", "Range bahut badi ho"]],
    input: [4, 2, 2, 8, 3, 3, 1], check: function (a) { return a.every(function (x) { return x >= 0 && x <= 9; }); }, hint: "1 se 10 number likho, har ek 0 se 9.",
    run: function (a) {
      var f = F(), count = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], out = [];
      function add(say, tag, ai, ci) {
        var s = {}, c = {}; if (ai != null) s[ai] = "cur"; if (ci != null) c[ci] = "cur";
        f.add(say, tag, row(a, { s: s, w: 42, label: "input" }), row(count, { y: 115, w: 42, id: "c", s: c, label: "ginti" }),
          row(out, { y: 230, w: 42, id: "o", idx: false, label: "output" }));
      }
      add("Ginti ke 10 khaane, sab 0.", "start");
      a.forEach(function (x, i) { count[x]++; add(x + " ki ginti badhao.", "count", i, x); });
      count.forEach(function (c, v) {
        for (var k = 0; k < c; k++) { out.push(v); add(v + " likho (" + c + " baar).", "write", null, v); }
      });
      add("Sorted!", "end");
      return f.frames;
    }
  });

  D.add({
    id: "heapsort", part: P, title: "Heap sort",
    story: "Pahaadi ka raja: sabse bada upar baithta hai. Use utaar kar line ke aakhir mein bhejo, phir naya raja chuno.",
    points: ["Pehle array ko <b>max heap</b> banao (maa dono bachchon se badi).", "Upar wala aakhri se swap.", "Baaki heap ko theek karo. Dohrao."],
    code: `
def sift(a, i, n):
    while 2 * i + 1 < n:
        c = 2 * i + 1
        if c + 1 < n and a[c + 1] > a[c]:
            c += 1                          #@child
        if a[i] >= a[c]:
            return
        a[i], a[c] = a[c], a[i]             #@down
        i = c

def heap_sort(a):
    for i in range(len(a) // 2 - 1, -1, -1):
        sift(a, i, len(a))                  #@build
    for end in range(len(a) - 1, 0, -1):
        a[0], a[end] = a[end], a[0]         #@out
        sift(a, 0, end)
    return a

print(heap_sort([5, 2, 8, 1]))
`,
    speed: "O(n log n) hamesha, extra jagah O(1).",
    trap: "Swap ke baad heap ka size chhota karna zaroori, warna sorted hissa bigad jayega.",
    quiz: ["Max heap mein sabse upar kya?", ["Sabse bada", "Sabse chhota", "Beech wala"]],
    input: IN,
    run: function (v) {
      var f = F(), a = v.slice(), size = a.length;
      function add(say, tag, cur) {
        var st = function (k) { k = +k; return cur.indexOf(k) >= 0 ? "cur" : (k >= size ? "done" : ""); };
        f.add(say, tag, D.heapTree(a, { s: st }), row(a, { y: 250, s: st }));
      }
      function sift(i, n) {
        while (2 * i + 1 < n) {
          var c = 2 * i + 1;
          if (c + 1 < n && a[c + 1] > a[c]) c++;
          add("Bada bachcha " + a[c] + ", maa " + a[i], "child", [i, c]);
          if (a[i] >= a[c]) return;
          swap(a, i, c); add("Bada upar aaya.", "down", [i, c]); i = c;
        }
      }
      add("Array ko ped ki tarah dekho.", "", []);
      for (var i = (a.length >> 1) - 1; i >= 0; i--) { add("Index " + i + " se heap banao.", "build", [i]); sift(i, a.length); }
      for (var end = a.length - 1; end > 0; end--) {
        swap(a, 0, end); size = end;
        add("Sabse bada " + a[end] + " aakhir mein bheja.", "out", [0]);
        sift(0, end);
      }
      size = 0;
      add("Sorted!", "", []);
      return f.frames;
    }
  });
})(DSA);
