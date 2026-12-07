/* Book 4 (DSA) engine: lesson registry, scene helpers, SVG painter. Playback is Book.scene.
   A frame is {say, tag, n:[nodes], e:[edges], t:[texts]}. `tag` lights the code line marked #@tag. */
var DSA = (function () {
  var lessons = [];

  /* ---------- recording helpers (pure, also used by test.js) ---------- */
  function film() {
    var frames = [];
    return {
      frames: frames,
      add: function (say, tag) {
        var f = { say: say, tag: tag || "", n: [], e: [], t: [] };
        for (var i = 2; i < arguments.length; i++) {
          var p = arguments[i];
          if (!p) continue;
          ["n", "e", "t"].forEach(function (k) { if (p[k]) f[k] = f[k].concat(p[k]); });
        }
        frames.push(f);
      }
    };
  }
  // keyed items: identity survives a swap, so the box visibly moves
  function items(vals) { return vals.map(function (v, i) { return { k: "i" + i, v: v }; }); }
  function pick(spec, i) { return (typeof spec === "function" ? spec(i) : (spec || {})[i]) || ""; }
  /* row of boxes. o: {y, x, w, id, s: state by index, ptr: {name: index}, idx: false, label} */
  function row(arr, o) {
    o = o || {};
    var w = o.w || 52, x = o.x || 0, y = o.y || 0, id = o.id || "r", out = { n: [], e: [], t: [] };
    arr.forEach(function (it, i) {
      var obj = it !== null && typeof it === "object";
      out.n.push({ id: id + (obj ? it.k : i), x: x + i * (w + 8), y: y, w: w, h: 46, v: obj ? it.v : it, s: pick(o.s, i) });
      if (o.idx !== false) out.t.push({ id: id + "x" + i, x: x + i * (w + 8), y: y + 42, v: i, mid: 1 });
    });
    var at = {};
    Object.keys(o.ptr || {}).forEach(function (name) {
      var i = o.ptr[name];
      if (i == null || i < 0 || i > arr.length) return;
      (at[i] = at[i] || []).push(name);
    });
    Object.keys(at).forEach(function (i) {
      out.t.push({ id: id + "p" + at[i].join(), x: x + i * (w + 8), y: y - 38, v: at[i].join(", ") + " ▼", mid: 1 });
    });
    if (o.label) out.t.push({ id: id + "label", x: x - w / 2, y: y - 60, v: o.label });
    return out;
  }
  /* circles at given positions. pos: {key:[x,y]}, edges: [[a,b,label]] */
  function graph(pos, edges, o) {
    o = o || {};
    var out = { n: [], e: [], t: [] };
    Object.keys(pos).forEach(function (k) {
      out.n.push({ id: "g" + k, x: pos[k][0], y: pos[k][1], w: 44, h: 44, c: 1,
        v: o.label ? o.label(k) : k, s: pick(o.s, k), sub: o.sub ? o.sub(k) : "" });
    });
    edges.forEach(function (ed) {
      var key = ed[0] + "-" + ed[1];
      out.e.push({ id: "e" + key, a: "g" + ed[0], b: "g" + ed[1], w: ed[2], dir: o.dir, s: pick(o.es, key) });
    });
    return out;
  }
  /* binary tree of {k, v, l, r}: x from in-order position, so nodes never overlap */
  function tree(root, o) {
    o = o || {};
    var pos = {}, edges = [], vals = {}, col = 0;
    (function walk(n, d) {
      if (!n) return;
      walk(n.l, d + 1);
      pos[n.k] = [col++ * (o.gap || 48), d * 76 + (o.y || 0)];
      vals[n.k] = n.v;
      walk(n.r, d + 1);
      if (n.l) edges.push([n.k, n.l.k]);
      if (n.r) edges.push([n.k, n.r.k]);
    })(root, 0);
    return graph(pos, edges, { s: o.s, es: o.es, sub: o.sub, label: function (k) { return vals[k]; } });
  }
  /* array drawn as a complete binary tree (heap, segment tree) */
  function heapTree(a, o) {
    o = o || {};
    var pos = {}, edges = [], depth = Math.floor(Math.log2(a.length || 1)), W = Math.pow(2, depth) * 56;
    a.forEach(function (v, i) {
      var d = Math.floor(Math.log2(i + 1)), n = Math.pow(2, d), j = i - n + 1;
      pos[i] = [(j + 0.5) * W / n, d * 74 + (o.y || 0)];
      if (i) edges.push([(i - 1) >> 1, i]);
    });
    return graph(pos, edges, { s: o.s, sub: o.sub, label: function (k) { return a[k]; } });
  }
  /* 2D table. o: {s: fn(r,c), rows: labels, cols: labels, w} */
  function grid(m, o) {
    o = o || {};
    var w = o.w || 44, out = { n: [], t: [] };
    m.forEach(function (r, i) {
      r.forEach(function (v, j) {
        out.n.push({ id: "c" + i + "_" + j, x: j * (w + 4), y: i * 44, w: w, h: 40, v: v, s: o.s ? o.s(i, j) || "" : "" });
      });
      if (o.rows) out.t.push({ id: "gr" + i, x: -w, y: i * 44 + 5, v: o.rows[i], mid: 1 });
    });
    (o.cols || []).forEach(function (c, j) { out.t.push({ id: "gc" + j, x: j * (w + 4), y: -30, v: c, mid: 1 }); });
    return out;
  }
  function text(v, x, y, id) { return { t: [{ id: id || "note", x: x || 0, y: y || 0, v: v }] }; }

  function add(l) { lessons.push(l); }

  /* ---------- English (filled by en.js; the lesson files are Hinglish) ---------- */
  var en = { lessons: {}, parts: {}, labels: [], comments: {} };
  function translate(pairs, s) {
    for (var i = 0; i < pairs.length; i++) {
      var re = "^" + pairs[i][0].split("{}").map(function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("([\\s\\S]*?)") + "$";
      var m = String(s).match(new RegExp(re));
      if (!m) continue;
      var next = 1;
      return pairs[i][1].replace(/\{(\d?)\}/g, function (all, k) { return m[k || next++]; });
    }
    return null;
  }
  function label(v) {
    if (typeof v !== "string") return v;
    var out = translate(en.labels, v);
    return out === null ? v : out;
  }
  function sayEn(id, s) { return translate(en.lessons[id].say, s); }
  // the same code with its comments in English (cut at "#", so line numbers and tags stay put)
  function codeEn(text) {
    var at = text.indexOf("#");
    if (at < 0) return text;
    var comment = text.slice(at + 1).trim(), out = comment;
    Object.keys(en.comments).sort(function (a, b) { return b.length - a.length; }).some(function (k) {
      if (comment.indexOf(k) < 0) return false;
      out = comment.replace(k, en.comments[k]);
      return true;
    });
    return text.slice(0, at) + "# " + out;
  }
  function parseNums(s, max) {
    var a = String(s).split(/[,\s]+/).filter(Boolean).map(Number);
    if (!a.length || a.length > (max || 10) || a.some(function (x) { return !Number.isInteger(x) || x < -999 || x > 999; })) return null;
    return a;
  }
  function codeLines(code) {
    return code.replace(/^\n|\s+$/g, "").split("\n").map(function (l) {
      var m = l.match(/\s*#@([\w ]+)$/);
      return { text: m ? l.slice(0, m.index) : l, tags: m ? m[1].split(" ") : [] };
    });
  }

  /* ---------- browser only below ---------- */
  var NS = "http://www.w3.org/2000/svg";
  function svg(p, tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (p) p.appendChild(e);
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }

  function bounds(frames) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    function see(a, b, c, d) { x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, c); y1 = Math.max(y1, d); }
    frames.forEach(function (f) {
      f.n.forEach(function (n) { see(n.x - n.w / 2, n.y - n.h / 2, n.x + n.w / 2, n.y + n.h / 2 + (n.sub !== "" && n.sub != null ? 18 : 0)); });
      f.t.forEach(function (t) {
        var w = String(t.v).length * 8.5;
        see(t.mid ? t.x - w / 2 : t.x, t.y - 14, t.mid ? t.x + w / 2 : t.x + w, t.y + 8);
      });
    });
    var w = Math.max(x1 - x0 + 32, 340), h = Math.max(y1 - y0 + 32, 150);
    return [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, h];
  }

  function painter(root, uid) {
    var defs = svg(root, "defs"), mk = svg(defs, "marker", { id: uid, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" });
    svg(mk, "path", { d: "M0 0L10 5L0 10z" });
    var layers = { e: svg(root, "g"), n: svg(root, "g"), t: svg(root, "g") }, live = { e: {}, n: {}, t: {} };
    function sync(kind, list, make, update) {
      var seen = {};
      list.forEach(function (d) {
        var g = live[kind][d.id];
        if (!g) g = live[kind][d.id] = make(d);
        seen[d.id] = 1;
        update(g, d);
      });
      Object.keys(live[kind]).forEach(function (id) {
        if (!seen[id]) { live[kind][id].remove(); delete live[kind][id]; }
      });
    }
    return function (f) {
      var tr = window.Book.lang() === "hi" ? function (v) { return v; } : label;
      var at = {};
      f.n.forEach(function (n) { at[n.id] = n; });
      sync("n", f.n, function (d) {
        var g = svg(layers.n, "g");
        if (d.c) svg(g, "circle", { r: d.w / 2 });
        else svg(g, "rect", { x: -d.w / 2, y: -d.h / 2, width: d.w, height: d.h, rx: 9 });
        svg(g, "text", {});
        svg(g, "text", { "class": "sub", y: d.h / 2 + 12 });
        return g;
      }, function (g, d) {
        g.setAttribute("class", "nd " + d.s);
        g.style.transform = "translate(" + d.x + "px," + d.y + "px)";
        g.children[1].textContent = tr(d.v);
        g.children[2].textContent = d.sub == null ? "" : tr(d.sub);
      });
      sync("e", f.e.filter(function (e) { return at[e.a] && at[e.b]; }), function () {
        var g = svg(layers.e, "g");
        svg(g, "line", {});
        svg(g, "text", {});
        return g;
      }, function (g, d) {
        var a = at[d.a], b = at[d.b], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
        // stop the line at the node border so arrow heads stay visible
        function r(n) { return n.c ? n.w / 2 : Math.min(n.w / 2 / Math.abs(dx / L || 1e-9), n.h / 2 / Math.abs(dy / L || 1e-9)); }
        var ra = r(a), rb = r(b), line = g.children[0];
        g.setAttribute("class", "ed " + d.s);
        line.setAttribute("x1", a.x + dx / L * ra); line.setAttribute("y1", a.y + dy / L * ra);
        line.setAttribute("x2", b.x - dx / L * rb); line.setAttribute("y2", b.y - dy / L * rb);
        if (d.dir) line.setAttribute("marker-end", "url(#" + uid + ")");
        g.children[1].setAttribute("x", (a.x + b.x) / 2);
        g.children[1].setAttribute("y", (a.y + b.y) / 2);
        g.children[1].textContent = d.w == null ? "" : d.w;
      });
      sync("t", f.t, function () { return svg(layers.t, "text", { "class": "tx" }); }, function (g, d) {
        g.style.transform = "translate(" + d.x + "px," + d.y + "px)";
        g.setAttribute("text-anchor", d.mid ? "middle" : "start");
        g.textContent = tr(d.v);
      });
    };
  }

  /* One lesson's animation inside <figure class="scene">: stage + code with the live line, played by Book.scene. */
  function mount(figId, id) {
    var fig = document.getElementById(figId), l = lessons.filter(function (x) { return x.id === id; })[0];
    if (!fig || !l) return;
    var lines = codeLines(l.code), player = null;
    function draw(input) {
      if (player) player.stop();
      var frames = l.run(input), box = bounds(frames);
      fig.innerHTML = '<div class="tracer dsa"><div class="dsa-stage"></div><div class="tr-code">' + lines.map(function (c, k) {
        var other = codeEn(c.text), shown = other === c.text ? esc(c.text) || " " : '<span class="l-en">' + esc(other) + '</span><span class="l-hi">' + esc(c.text) + "</span>";
        return '<div class="tr-line"><span class="tr-n">' + (k + 1) + "</span><code>" + shown + "</code></div>";
      }).join("") + "</div></div>";
      var root = svg(fig.querySelector(".dsa-stage"), "svg", { viewBox: box.join(" "), role: "img", "aria-label": en.lessons[id].title });
      root.style.maxWidth = box[2] * 1.15 + "px";
      var paint = painter(root, figId + "-arrow"), code = fig.querySelector(".tr-code");
      player = window.Book.scene(fig, frames.map(function (f) { return [esc(sayEn(id, f.say) || f.say), esc(f.say)]; }), function (i) {
        var f = frames[i];
        paint(f);
        [].forEach.call(code.children, function (row, k) { row.classList.toggle("cur", lines[k].tags.indexOf(f.tag) >= 0); });
        var cur = code.querySelector(".cur");
        if (cur) code.scrollTop = cur.offsetTop - code.offsetTop - code.clientHeight / 2;
      }, { delay: 1800 });
    }
    draw(l.input);
    if (!l.input) return;
    var form = document.createElement("form");
    form.className = "dsa-own";
    form.innerHTML = '<label><span class="l-en">Your data</span><span class="l-hi">Apna data</span><input type="text" inputmode="text"></label>' +
      '<button type="submit"><span class="l-en">Build</span><span class="l-hi">Banao</span></button><p role="alert"></p>';
    var input = form.querySelector("input");
    input.value = l.input.join(", ");
    form.onsubmit = function (e) {
      e.preventDefault();
      var a = parseNums(input.value, l.max);
      var bad = !a || (l.check && !l.check(a));
      form.querySelector("p").innerHTML = bad ? '<span class="l-en">' + (en.lessons[id].hint || "Type 1 to " + (l.max || 10) + " whole numbers (-999 to 999).") +
        '</span><span class="l-hi">' + (l.hint || "1 se " + (l.max || 10) + " tak poore number likho (-999 se 999).") + "</span>" : "";
      if (!bad) draw(a);
    };
    fig.parentNode.insertBefore(form, fig.nextSibling);
  }

  return { add: add, lessons: lessons, film: film, items: items, row: row, graph: graph, tree: tree, heapTree: heapTree,
    grid: grid, text: text, codeLines: codeLines, parseNums: parseNums, mount: mount,
    en: en, label: label, sayEn: sayEn, codeEn: codeEn };
})();
if (typeof module !== "undefined") module.exports = DSA;
