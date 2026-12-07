// node topics-test.js — every lesson line, arrow, quiz link and mini-lab id must exist, and atoms must not sit on each other.
const fs = require("fs"), assert = require("assert");
const r = f => fs.readFileSync(__dirname + "/" + f, "utf8");
const units = fs.readdirSync(__dirname).filter(f => /^unit-.*\.js$/.test(f)).sort();
const src = ["core.js", "draw.js", "lessons-alcohols.js", "lessons-alcohols2.js", "topics-u7.js", "pack.js", ...units].map(r).join("\n");
const { LESSONS, TOPICS } = new Function(src + ";return {LESSONS,TOPICS}")();
const bad = [], check = (ok, msg) => ok || bad.push(msg);
let lines = 0;
for (const [k, l] of Object.entries(LESSONS)) {
  const pts = l.beats.flatMap(x => Object.values(x.m.A));                 // same scaling as draw.js fit()
  const w = Math.max(...pts.map(p => p[1])) - Math.min(...pts.map(p => p[1])), h = Math.max(...pts.map(p => p[2])) - Math.min(...pts.map(p => p[2]));
  const scale = Math.min(100, 420 / (w || 1), 210 / (h || 1)), size = Math.min(1, scale / 80);
  const radius = label => (label === "ring" ? 34 : Math.max(22, label.length * 5.5 + 7)) * size;
  l.beats.forEach((x, i) => {
    const id = `${k} line ${i}`; lines++;
    check(x.t && x.b && /[ऀ-ॿ]/.test(x.hi), id + ": text");
    for (const [p, q] of x.m.B) check(x.m.A[p] && x.m.A[q], id + ": bond " + p + q);
    for (const end of (x.a || []).flat()) for (const a of end.split("-")) check(x.m.A[a], id + ": arrow " + end);
    if (x.q) check(x.q[1][x.q[2]] && x.q[3], id + ": predict");
    const A = Object.values(x.m.A);
    for (let a = 0; a < A.length; a++) for (let b = a + 1; b < A.length; b++)
      check(Math.hypot(A[a][1] - A[b][1], A[a][2] - A[b][2]) * scale >= (radius(A[a][0]) + radius(A[b][0])) * .85, `${id}: overlap ${A[a][0]} / ${A[b][0]}`);
  });
}
const used = new Set(), chapters = {};
for (const [t, T] of Object.entries(TOPICS)) {
  T.lessons.forEach(k => { check(LESSONS[k], t + ": lesson " + k); used.add(k); });
  check(T.hook.length === 2 && T.card.length && T.quiz.length >= 4 && fs.existsSync(__dirname + "/" + T.read), t + ": parts");
  T.quiz.forEach((q, n) => {
    check(q[1][q[2]] && q[3], `${t} quiz ${n}`);
    check(T.lessons.includes(q[4]) && LESSONS[q[4]]?.beats[q[5]], `${t} quiz ${n}: replay link ${q[4]} ${q[5]}`);
  });
  if (T.lab) {
    const C = chapters[T.lab.chapter] ||= new Function(r("core.js") + r(`ch-${T.lab.chapter}.js`) + ";return CHAPTER")();
    T.lab.compounds.forEach(c => check(C.compounds[c], t + ": compound " + c));
    T.lab.reagents.forEach(g => check(C.reagents.some(x => x.id === g), t + ": reagent " + g));
  }
}
Object.keys(LESSONS).forEach(k => check(used.has(k), "unused lesson " + k));
// English mode: every line translated, and no Hinglish left in anything the page shows
const enFiles = ["english.js", "en-alcohols.js", "en-basics.js", "en-hydro-halo.js", "en-carbonyl-amine-bio.js"].map(r).join("\n");
const en = new Function(src + "\n" + enFiles + ";for (const [k, v] of Object.entries(EN_LESSONS)) if (!LESSONS[k] || v[1].length !== LESSONS[k].beats.length) throw new Error('line count ' + k);" +
  "for (const [k, v] of Object.entries(EN_TOPICS)) if (v[2].length !== TOPICS[k].quiz.length) throw new Error('quiz count ' + k);" +
  "for (const k in LESSONS) if (!EN_LESSONS[k]) throw new Error('no English lesson ' + k); for (const k in TOPICS) if (!EN_TOPICS[k]) throw new Error('no English topic ' + k);" +
  "applyEnglish(); return {LESSONS, TOPICS}")();
const hinglish = /\b(hai|hain|nahi|aur|mein|kya|kyun|kaun|karo|karta|banta|bante|wala|wale|bhi|sirf|hota|phir|chahiye|dono|zyada|dheere|gaya|safed|peela|laal|kaala|turant|hawa|liye|koi|sabse|bina|hatao|banana|pehle|baad|lekar|jata|jati|jate|hoga|banega|degree kya)\b/i;
const shown = [];
for (const [k, l] of Object.entries(en.LESSONS)) { shown.push([k, l.title]); l.beats.forEach((b, i) => shown.push([`${k} ${i}`, [b.t, b.b, ...(b.q ? [b.q[0], ...b.q[1], b.q[3]] : [])].join(" | ")])); }
for (const [k, T] of Object.entries(en.TOPICS)) shown.push([k, [T.title, ...T.hook, ...T.card.flat(), ...T.quiz.flatMap(q => [q[0], ...q[1], q[3]])].join(" | ")]);
for (const [where, text] of shown) { const m = text.match(hinglish); check(!m && !/undefined/.test(text), `English ${where}: "${m?.[0]}" in ${text.slice(Math.max(0, (m?.index || 0) - 40), (m?.index || 0) + 40)}`); }

// depth: every topic has points and worked examples in both languages, and every widget it asks for exists
{
  const D = new Function("const LANG='en', tr=(a,b)=>a;" + r("widgets.js") + r("deep-1.js") + r("deep-2.js") + ";return {DEEP, WIDGETS, ROUTES, findRoute}")();
  for (const id in TOPICS) {
    const d = D.DEEP[id];
    check(d && d.points.length >= 2 && d.examples.length >= 2, id + ": depth missing");
    if (!d) continue;
    d.widgets.forEach(([kind]) => check(D.WIDGETS[kind], id + ": widget " + kind));
    d.points.forEach((p, i) => check(p.length === 2 && p.every(Boolean), `${id} point ${i}`));
    d.examples.forEach((e, i) => check(e.length === 4 && e[2].split("|").length === e[3].split("|").length, `${id} example ${i}: steps differ between languages`));
  }
  Object.keys(D.DEEP).forEach(id => check(TOPICS[id], "depth for unknown topic " + id));
  check(D.findRoute("Alkene", "Acid")?.length === 2 && D.findRoute("Benzene", "Phenol"), "conversion map routes");
}

console.log(`${Object.keys(TOPICS).length} topics, ${used.size} lessons, ${lines} lines, ${bad.length} problems`);
bad.slice(0, 60).forEach(b => console.log("  " + b));
if (bad.length) process.exitCode = 1;
