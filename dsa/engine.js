/* DSA course engine: lesson registry, scene helpers, SVG player, pages.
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
  var NS = "http://www.w3.org/2000/svg", timer = null;
  function $(s) { return document.querySelector(s); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function svg(p, tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (p) p.appendChild(e);
    return e;
  }
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var done = {};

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
    var w = Math.max(x1 - x0 + 40, 460), h = Math.max(y1 - y0 + 40, 180);
    return [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, h].join(" ");
  }

  function painter(root) {
    var defs = svg(root, "defs"), mk = svg(defs, "marker", { id: "arrow", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" });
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
        g.children[1].textContent = d.v;
        g.children[2].textContent = d.sub == null ? "" : d.sub;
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
        if (d.dir) line.setAttribute("marker-end", "url(#arrow)");
        g.children[1].setAttribute("x", (a.x + b.x) / 2);
        g.children[1].setAttribute("y", (a.y + b.y) / 2);
        g.children[1].textContent = d.w == null ? "" : d.w;
      });
      sync("t", f.t, function () { return svg(layers.t, "text", { "class": "tx" }); }, function (g, d) {
        g.style.transform = "translate(" + d.x + "px," + d.y + "px)";
        g.setAttribute("text-anchor", d.mid ? "middle" : "start");
        g.textContent = d.v;
      });
    };
  }

  function stop() { clearInterval(timer); timer = null; }

  function player(l, host) {
    host.innerHTML =
      '<div class="stage"><div><svg role="img" aria-label="Animation"></svg><p class="say" aria-live="polite"></p></div><pre></pre></div>' +
      '<div class="bar"><button type="button" class="main" data-a="play">Chalao</button>' +
      '<button type="button" data-a="prev">Pichla</button><button type="button" data-a="next">Agla</button>' +
      '<button type="button" data-a="reset">Shuru se</button>' +
      '<label>Speed <input type="range" min="1" max="5" value="2"></label><span class="count"></span></div>';
    var pre = host.querySelector("pre"), say = host.querySelector(".say"), count = host.querySelector(".count");
    var play = host.querySelector('[data-a="play"]'), speed = host.querySelector("input[type=range]");
    var lines = codeLines(l.code);
    lines.forEach(function (c) { var s = el("span"); s.textContent = c.text || " "; pre.appendChild(s); });
    var frames, paint, i;
    function show(n) {
      i = Math.max(0, Math.min(frames.length - 1, n));
      var f = frames[i];
      paint(f);
      say.textContent = f.say;
      count.textContent = "Step " + (i + 1) + " / " + frames.length;
      lines.forEach(function (c, k) { pre.children[k].className = c.tags.indexOf(f.tag) >= 0 ? "on" : ""; });
      var on = pre.querySelector(".on");
      if (on) pre.scrollTop = on.offsetTop - pre.clientHeight / 2;
      host.querySelector('[data-a="prev"]').disabled = i === 0;
      host.querySelector('[data-a="next"]').disabled = i === frames.length - 1;
    }
    function pause() { stop(); play.textContent = "Chalao"; }
    function start() {
      if (i === frames.length - 1) show(0);
      stop();
      play.textContent = "Roko";
      timer = setInterval(function () {
        if (i === frames.length - 1) pause(); else show(i + 1);
      }, [2600, 1700, 1100, 700, 380][speed.value - 1]);
    }
    function set(input) {
      pause();
      frames = l.run(input);
      var root = host.querySelector("svg");
      root.innerHTML = "";
      root.setAttribute("viewBox", bounds(frames));
      paint = painter(root);
      show(0);
    }
    host.onclick = function (e) {
      var a = e.target.getAttribute("data-a");
      if (a === "play") { if (timer) pause(); else start(); }
      if (a === "next") { pause(); show(i + 1); }
      if (a === "prev") { pause(); show(i - 1); }
      if (a === "reset") { pause(); show(0); }
    };
    speed.oninput = function () { if (timer) start(); };
    host.step = function (d) { pause(); show(i + d); };
    if (l.input) {
      var form = el("form", { "class": "bar own" },
        '<label for="own">Apna data</label><input id="own" type="text"><button>Banao</button><span class="err" role="alert"></span>');
      var box = form.querySelector("input");
      box.value = l.input.join(", ");
      form.onsubmit = function (e) {
        e.preventDefault();
        var a = parseNums(box.value, l.max);
        var bad = !a || (l.check && !l.check(a));
        form.querySelector(".err").textContent = bad ? (l.hint || "1 se " + (l.max || 10) + " tak poore number likho (-999 se 999).") : "";
        if (!bad) set(a);
      };
      host.appendChild(form);
    }
    set(l.input);
  }

  function parts() {
    var out = [];
    lessons.forEach(function (l) { if (out.indexOf(l.part) < 0) out.push(l.part); });
    return out;
  }
  function toc() {
    var q = $("#find").value.toLowerCase(), now = location.hash.slice(1), box = $("#toc");
    box.innerHTML = "";
    parts().forEach(function (p) {
      var list = lessons.filter(function (l) { return l.part === p && (l.title + " " + p).toLowerCase().indexOf(q) >= 0; });
      if (!list.length) return;
      box.appendChild(el("h2", {}, p));
      list.forEach(function (l) {
        var a = el("a", { href: "#" + l.id }, (lessons.indexOf(l) + 1) + ". " + l.title);
        if (done[l.id]) a.className = "ok";
        if (l.id === now) a.setAttribute("aria-current", "page");
        box.appendChild(a);
      });
    });
    $("#progress").textContent = Object.keys(done).length + " / " + lessons.length + " poore";
  }

  function list(a) { return "<ul>" + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; }

  function render() {
    stop();
    var main = $("#main"), l = lessons.filter(function (x) { return "#" + x.id === location.hash; })[0];
    $("#side").classList.remove("open");
    $("#menu").setAttribute("aria-expanded", "false");
    if (!l) {
      var next = lessons.filter(function (x) { return !done[x.id]; })[0] || lessons[0];
      main.innerHTML = "<h1>DSA ko chalte hue dekho</h1><p>Har topic ek kahani, ek animation aur chhota sa code.</p>" +
        '<p><a href="#' + next.id + '">Shuru karo: ' + next.title + "</a></p><div class=\"player\"></div><h2>Raasta</h2>" +
        parts().map(function (p) {
          return "<h3>" + p + '</h3><p class="parts">' + lessons.filter(function (x) { return x.part === p; }).map(function (x) {
            return '<a href="#' + x.id + '">' + x.title + "</a>";
          }).join("") + "</p>";
        }).join("");
      player(lessons.filter(function (x) { return x.id === "bubble"; })[0] || lessons[0], main.querySelector(".player"));
    } else {
      var n = lessons.indexOf(l), prev = lessons[n - 1], nxt = lessons[n + 1];
      main.innerHTML = "<h1>" + l.title + '</h1><p class="story">' + l.story + "</p>" +
        "<h2>Samjho</h2>" + list(l.points) +
        '<h2>Chalte hue dekho</h2><div class="player"></div>' +
        '<div class="cards"><div><h2>Kitna tez?</h2><p>' + l.speed + "</p></div><div><h2>Yahan galti hoti hai</h2><p>" + l.trap + "</p></div></div>" +
        '<h2>Khud check karo</h2><div class="quiz"><p>' + l.quiz[0] + '</p></div><p class="err" id="fb" role="status"></p>' +
        '<div class="pager">' + (prev ? '<button type="button" data-go="' + prev.id + '">Pichla topic</button>' : "") +
        '<button type="button" id="mark">' + (done[l.id] ? "Poora ho gaya ✓" : "Samajh aa gaya") + "</button>" +
        (nxt ? '<button type="button" class="main" data-go="' + nxt.id + '">Agla: ' + nxt.title + "</button>" : "") + "</div>";
      player(l, main.querySelector(".player"));
      var quiz = main.querySelector(".quiz");
      // rotate options per lesson so the right answer is not always in the same place
      l.quiz[1].map(function (o, k) { return [o, k]; }).sort(function (a, b) { return (a[1] + n) % 3 - (b[1] + n) % 3; }).forEach(function (o) {
        var b = el("button", { type: "button" }, o[0]);
        b.onclick = function () {
          var ok = o[1] === 0;
          b.className = ok ? "right" : "wrong";
          $("#fb").textContent = ok ? "Sahi jawab!" : "Nahi, ek baar animation dobara dekho.";
        };
        quiz.appendChild(b);
      });
      main.querySelector("#mark").onclick = function () {
        done[l.id] = 1; save("dsa-done", done); this.textContent = "Poora ho gaya ✓"; toc();
      };
      main.querySelectorAll("[data-go]").forEach(function (b) { b.onclick = function () { location.hash = b.getAttribute("data-go"); }; });
    }
    document.title = (l ? l.title + " | " : "") + "DSA Khel Khel Mein";
    toc();
    window.scrollTo(0, 0);
  }

  function start() {
    done = load("dsa-done", {});
    var theme = load("dsa-theme", window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    $("#theme").onclick = function () {
      theme = theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", theme);
      save("dsa-theme", theme);
    };
    $("#menu").onclick = function () {
      this.setAttribute("aria-expanded", String($("#side").classList.toggle("open")));
    };
    $("#find").oninput = toc;
    window.addEventListener("hashchange", render);
    document.addEventListener("keydown", function (e) {
      var p = $(".player");
      if (!p || !p.step || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") p.step(1);
      if (e.key === "ArrowLeft") p.step(-1);
    });
    render();
  }

  return { add: add, lessons: lessons, film: film, items: items, row: row, graph: graph, tree: tree, heapTree: heapTree,
    grid: grid, text: text, codeLines: codeLines, parseNums: parseNums, bounds: bounds, start: start };
})();
if (typeof module !== "undefined") module.exports = DSA;
