/* Book 3 runtime additions (loaded after book.js; inlined into the single-file edition).
   1) Book.trace(figId, key): a Python-Tutor-style animation that replays a real recorded run
      (window.TRACES[key], made by make_examples.py): current line, variables per function, output.
   2) Book.pyex(): turns every example block into editable code with Run and Reset buttons.
      Run uses Pyodide (Python compiled to WebAssembly), loaded from a CDN the first time. */
(function () {
  var B = window.Book;
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }

  /* ---------- code tracer ---------- */
  function captions(T) {
    var prev = null;
    return T.steps.map(function (s) {
      var code = esc((T.code[s.line - 1] || "").trim());
      var top = s.frames[s.frames.length - 1] || { fn: "main", vars: {} };
      var en = [], hi = [];
      if (prev && s.frames.length > prev.frames.length) {
        en.push("Python steps into <code>" + top.fn + "()</code>"); hi.push("Python <code>" + top.fn + "()</code> ke andar gaya");
      }
      var before = {};
      if (prev) prev.frames.forEach(function (f) { if (f.fn === top.fn) before = f.vars; });
      Object.keys(top.vars).forEach(function (k) {
        if (/^(function|class) /.test(top.vars[k]) && before[k] === top.vars[k]) return;
        if (before[k] !== top.vars[k]) {
          if (/^function /.test(top.vars[k])) { en.push("<code>" + k + "</code> is now a function"); hi.push("<code>" + k + "</code> ab ek function hai"); }
          else { en.push("<code>" + k + "</code> is now <code>" + esc(top.vars[k]) + "</code>"); hi.push("ab <code>" + k + "</code> = <code>" + esc(top.vars[k]) + "</code>"); }
        }
      });
      var newOut = s.out.slice(prev ? prev.out.length : 0).replace(/\n$/, "");
      if (newOut) { en.push("prints <code>" + esc(newOut.split("\n").join(" / ")) + "</code>"); hi.push("print hua: <code>" + esc(newOut.split("\n").join(" / ")) + "</code>"); }
      if (s.ret != null) { en.push("returns <code>" + esc(s.ret) + "</code>"); hi.push("<code>" + esc(s.ret) + "</code> lautaaya"); }
      if (!en.length) { en.push("checks it and moves on"); hi.push("jaanch kar aage badha"); }
      prev = s;
      return ["Line " + s.line + ": <code>" + code + "</code> → " + en.join(", "), "Line " + s.line + ": <code>" + code + "</code> → " + hi.join(", ")];
    });
  }

  B.trace = function (figId, key, opts) {
    var T = (window.TRACES || {})[key], fig = document.getElementById(figId);
    if (!T || !fig) return;
    var box = document.createElement("div");
    box.className = "tracer";
    box.innerHTML = '<div class="tr-code">' + T.code.map(function (l, k) {
      return '<div class="tr-line" data-n="' + (k + 1) + '"><span class="tr-n">' + (k + 1) + "</span><code>" + (esc(l) || " ") + "</code></div>";
    }).join("") + '</div><div class="tr-side"><div class="tr-h"><span class="l-en">Variables</span><span class="l-hi">Variables</span></div>' +
      '<div class="tr-frames"></div><div class="tr-h"><span class="l-en">Output</span><span class="l-hi">Output</span></div><pre class="tr-out"></pre></div>';
    fig.insertBefore(box, fig.firstChild);
    var lines = box.querySelectorAll(".tr-line"), framesEl = box.querySelector(".tr-frames"), outEl = box.querySelector(".tr-out");
    var o = opts || {};
    if (!o.delay) o.delay = 2200;
    var caps = captions(T);
    B.scene(fig, caps, function (i) {
      var s = T.steps[i], p = T.steps[i - 1];
      lines.forEach(function (l) { l.classList.toggle("cur", +l.getAttribute("data-n") === s.line); });
      var cur = box.querySelector(".tr-line.cur");
      if (cur) { var c = box.querySelector(".tr-code"); c.scrollTop = cur.offsetTop - c.clientHeight / 2; }
      framesEl.innerHTML = s.frames.map(function (f, k) {
        var old = {};
        if (p) p.frames.forEach(function (pf) { if (pf.fn === f.fn) old = pf.vars; });
        var rows = Object.keys(f.vars).map(function (name) {
          return '<div class="tr-var' + (p && old[name] !== f.vars[name] ? " changed" : "") + '"><span class="tr-k">' + esc(name) + '</span><span class="tr-v">' + esc(f.vars[name]) + "</span></div>";
        }).join("") || '<div class="tr-empty">–</div>';
        return '<div class="tr-frame' + (k === s.frames.length - 1 ? " top" : "") + '"><div class="tr-fn">' + esc(f.fn) + "</div>" + rows + "</div>";
      }).join("");
      outEl.textContent = s.out || " ";
    }, o);
  };

  /* ---------- runnable examples (Pyodide) ---------- */
  var PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  var ready = null;
  function loadPython() {
    if (ready) return ready;
    ready = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = PYODIDE + "pyodide.js";
      s.onload = function () { window.loadPyodide({ indexURL: PYODIDE }).then(res, rej); };
      s.onerror = function () { ready = null; rej(new Error("offline")); };
      document.head.appendChild(s);
    });
    return ready;
  }

  B.pyex = function () {
    document.querySelectorAll(".pyex:not(.ready)").forEach(function (ex) {
      ex.classList.add("ready");
      var code = ex.querySelector(".pycode"), out = ex.querySelector(".pyout"), bar = ex.querySelector(".pybar");
      var original = code.textContent, recorded = out.textContent;
      if (ex.getAttribute("data-run") !== "1") return;
      code.setAttribute("contenteditable", "true");
      code.setAttribute("spellcheck", "false");
      bar.innerHTML = '<button type="button" class="pyrun">▶ <span class="l-en">Run</span><span class="l-hi">Chalao</span></button>' +
        '<button type="button" class="pyreset"><span class="l-en">Reset</span><span class="l-hi">Reset</span></button>' +
        '<span class="pyhint"><span class="l-en">edit the code, then run it</span><span class="l-hi">code badlo, phir chalao</span></span>';
      bar.querySelector(".pyreset").addEventListener("click", function () { code.textContent = original; out.textContent = recorded; out.classList.remove("live", "err"); });
      bar.querySelector(".pyrun").addEventListener("click", function () {
        var btn = this;
        btn.disabled = true;
        out.classList.remove("err");
        out.textContent = B.lang() === "hi" ? "Python load ho raha hai (pehli baar ~10 MB)…" : "Loading Python (first time, about 10 MB)…";
        loadPython().then(function (py) {
          var buf = "", src = code.innerText;
          // the browser already runs an event loop, so a top-level asyncio.run(x) becomes await x
          src = src.replace(/^asyncio\.run\((.*)\)\s*$/gm, "await $1");
          py.setStdout({ batched: function (t) { buf += t + "\n"; } });
          py.setStderr({ batched: function (t) { buf += t + "\n"; } });
          out.textContent = B.lang() === "hi" ? "Chal raha hai…" : "Running…";
          return py.loadPackagesFromImports(src).then(function () {
            var ns = py.globals.get("dict")();
            return py.runPythonAsync(src, { globals: ns });
          }).then(function () {
            out.textContent = buf || (B.lang() === "hi" ? "(kuch print nahi hua)" : "(nothing was printed)");
            out.classList.add("live");
          }, function (e) {
            var msg = String(e.message || e).trim().split("\n");
            out.textContent = buf + msg.slice(-1)[0];       // the last line of the traceback is the useful one
            out.classList.add("live", "err");
          });
        }, function () {
          out.textContent = B.lang() === "hi" ? "Browser mein Python chalaane ke liye internet chahiye. Ya file ko apne computer par chalao." :
            "Running Python in the browser needs an internet connection. Or run the file on your computer.";
        }).then(function () { btn.disabled = false; });
      });
    });
  };
})();
