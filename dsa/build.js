// Build Book 4 (DSA) pages from the lesson files, in the same page format as the other books.
// node dsa/build.js   then   python package_single_html.py
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
global.DSA = require("./engine.js");
const FILES = ["l1-basics", "l2-sorting", "l3-linear", "l4-trees", "l5-graphs", "l6-dp"];
FILES.forEach((f) => require("./" + f + ".js"));
require("./en.js");
const MORE = require("./more.js");

const ROOT = path.dirname(__dirname);
const OUT = path.join(__dirname, "pages");   // not book4/: that folder is the Organic Chemistry Lab
fs.mkdirSync(OUT, { recursive: true });
for (const f of ["book.css", "book.js"]) fs.copyFileSync(path.join(ROOT, "book2", f), path.join(OUT, f));
for (const f of ["python.css", "python.js"]) fs.copyFileSync(path.join(ROOT, "book3", f), path.join(OUT, f));

const lessons = DSA.lessons;
const parts = [...new Set(lessons.map((l) => l.part))];
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII"];
const nn = (i) => String(i + 1).padStart(2, "0");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const bi = (en, hi) => `<span class="l-en">${en}</span><span class="l-hi">${hi}</span>`;
const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&family=JetBrains+Mono:wght@400;500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap">
<script>(function(){var r=document.documentElement,t=null;try{t=localStorage.getItem("harness-book-theme")}catch(e){}r.setAttribute("data-theme",t||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))})()</script>
<link rel="stylesheet" href="book.css">`;
const LANG = `<div class="langtog" role="group" aria-label="Language"><button type="button" data-setlang="en" aria-pressed="true">English</button><button type="button" data-setlang="hi" aria-pressed="false">Hinglish</button></div>`;
const scene = (n, title) => `<div class="scene-title"><span class="sn">${n}</span><h2>${title}</h2></div>`;
const quiz = {};
const pair = (o) => (Array.isArray(o) ? o : [o, o]).map(esc);
const practice = (list) => list.map(([qe, qh, ae, ah], i) =>
  `<div class="practice"><p><b>${i + 1}.</b> ${bi(esc(qe), esc(qh))}</p><details><summary>${bi("Show answer", "Jawab dekho")}</summary><p>${bi(esc(ae), esc(ah))}</p></details></div>`).join("\n");
function pyex(id, code, out) {
  return `<div class="pyex" data-run="1"><div class="pyfile"><span>${id}.py</span></div><pre class="pycode">${esc(code.replace(/^\n+/, ""))}</pre><div class="pybar"></div>${out ? `<div class="pyout-label">Output</div><pre class="pyout">${esc(out)}</pre>` : '<pre class="pyout" hidden></pre>'}</div>`;
}

lessons.forEach((l, i) => {
  const part = parts.indexOf(l.part);
  const code = DSA.codeLines(l.code).map((c) => c.text).join("\n");
  const e = DSA.en.lessons[l.id], partEn = DSA.en.parts[l.part] || l.part;
  const codeEn = code.split("\n").map(DSA.codeEn).join("\n");
  const out = execFileSync("python", ["-c", code], { encoding: "utf8", env: { ...process.env, PYTHONIOENCODING: "utf-8" } }).replace(/\r/g, "").trimEnd();
  const prev = lessons[i - 1], next = lessons[i + 1];
  const html = `<!doctype html>
<html lang="hi-Latn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Ch ${i + 1} · ${e.title}</title>
${FONTS}
<link rel="stylesheet" href="python.css">
<link rel="stylesheet" href="../dsa.css">
</head>
<body>
<div class="page">
<div class="topbar">
  <div class="crumbs"><a href="index.html">${bi("Contents", "Vishay-suchi")}</a><span>Part ${ROMAN[part]} · Chapter ${nn(i)}</span></div>
  ${LANG}
</div>
<section class="opener col">
  <div class="eyebrow">Chapter ${nn(i)} · ${bi(partEn, l.part)}</div>
  <h1>${bi(e.title, l.title)}</h1>
  <div class="story"><p class="l-en">${e.story}</p><p class="l-hi">${l.story}</p></div>
  <ul class="objectives">
${l.points.map((p, k) => `    <li><b>${k + 1}</b>${bi(e.points[k], p)}</li>`).join("\n")}
  </ul>
</section>

<article class="col">

${scene(1, bi("Watch it move", "Chalte hue dekho"))}
<figure class="scene" id="scA"></figure>

${scene(2, bi("Your turn", "Ab tum karo"))}
<p>${bi("Think first, or write it on paper. Then open the answer.", "Pehle socho, ya kagaz par likho. Phir jawab kholo.")}</p>
${practice(MORE[l.id].practice)}

${scene(3, bi("Run the code", "Code khud chalao"))}
${code === codeEn ? pyex(l.id, code, out) : `<div class="l-en">${pyex(l.id, codeEn, out)}</div><div class="l-hi">${pyex(l.id, code, out)}</div>`}

<div class="callout harness"><span class="tag">${bi("How fast?", "Kitna tez?")}</span><p class="l-en">${e.speed}</p><p class="l-hi">${l.speed}</p></div>
<div class="callout behaviour"><span class="tag">${bi("Common mistake", "Aam galti")}</span><p class="l-en">${e.trap}</p><p class="l-hi">${l.trap}</p></div>

<nav class="pager">${prev ? `<a href="ch${nn(i - 1)}.html">${bi(DSA.en.lessons[prev.id].title, prev.title)}</a>` : `<a href="index.html">${bi("Contents", "Vishay-suchi")}</a>`}${next ? `<a href="ch${nn(i + 1)}.html">${bi(DSA.en.lessons[next.id].title, next.title)}</a>` : ""}</nav>
</article>
</div>
<script src="book.js"></script>
<script src="python.js"></script>
<script src="../engine.js"></script>
<script src="../en.js"></script>
${FILES.map((f) => `<script src="../${f}.js"></script>`).join("\n")}
<script>
DSA.mount("scA", ${JSON.stringify(l.id)});
if (window.Book && Book.pyex) Book.pyex();
</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(OUT, `ch${nn(i)}.html`), html);
  quiz[`b4-ch${nn(i)}`] = [{ q: [e.quiz[0], l.quiz[0]], o: l.quiz[1].map((o, k) => [e.quiz[1][k], o]), a: 0,
    w: [`Answer: ${e.quiz[1][0]}`, `Sahi jawab: ${l.quiz[1][0]}`] },
    ...MORE[l.id].quiz.map(([qe, qh, options]) => {
      const o = options.map(pair);
      return { q: [esc(qe), esc(qh)], o, a: 0, w: [`Answer: ${o[0][0]}`, `Sahi jawab: ${o[0][1]}`] };
    })];
});

const list = parts.map((p, k) => `<section class="part"><h2><span class="pn">Part ${ROMAN[k]}</span>${bi(DSA.en.parts[p] || p, p)}</h2><ol class="chapters">
${lessons.map((l, i) => [l, i]).filter(([l]) => l.part === p).map(([l, i]) =>
  `<li><span class="cn">${nn(i)}</span><a class="ct" href="ch${nn(i)}.html">${bi(DSA.en.lessons[l.id].title, l.title)}<span>${bi(DSA.en.lessons[l.id].points[0].replace(/<[^>]+>/g, ""), l.points[0].replace(/<[^>]+>/g, ""))}</span></a><span class="st ready">${bi("Ready", "Taiyaar")}</span></li>`).join("\n")}
</ol></section>`).join("\n");

fs.writeFileSync(path.join(OUT, "index.html"), `<title>DSA, the Playful Way</title>
${FONTS}
<style>
  .cover-grid { display: grid; grid-template-columns: 1fr 11rem; gap: 2rem; align-items: center; }
  .cover-grid svg { width: 11rem; height: auto; }
  @media (max-width: 640px) { .cover-grid { grid-template-columns: 1fr; } .cover-grid svg { width: 7rem; } }
</style>
<div class="page wide">
<div class="topbar">
  <div class="crumbs"><span>${bi("Book 4 · A storybook course", "Book 4 · Kahani wala course")}</span></div>
  ${LANG}
</div>
<header class="cover">
  <div class="cover-grid">
    <div>
      <div class="eyebrow">${bi(`With Haron as your mentor · ${lessons.length} chapters · English and Hinglish`, `Haron aapka mentor · ${lessons.length} chapters · English aur Hinglish`)}</div>
      <h1>${bi("DSA, the Playful Way", "DSA khel khel mein")}</h1>
      <p class="lede">${bi("Data structures and algorithms with a story, a moving picture and small Python code for every idea.", "Data structures aur algorithms: har idea ke liye ek kahani, chalti hui tasveer aur chhota sa Python code.")}</p>
    </div>
    <svg viewBox="0 0 120 140" role="img" aria-label="Haron the robot"><use href="#tokku"/></svg>
  </div>
  <div class="legend">
    <span class="lb">${bi("Common mistake", "Aam galti")}</span>
    <span class="lh">${bi("How fast?", "Kitna tez?")}</span>
  </div>
</header>
<div class="parts">
${list}
</div>
</div>
<script src="book.js"></script>
`);
fs.writeFileSync(path.join(OUT, "quiz_b4.js"), "/* Made by dsa/build.js */\nObject.assign(window.QUIZ, " + JSON.stringify(quiz, null, 1) + ");\n");
console.log(`DSA: ${lessons.length} chapters`);
