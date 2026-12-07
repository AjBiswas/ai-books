// Builds Organic Chemistry as Book 5 of the single-file site, in the same page format as the other books.
// node book4/make_site.js   then   python package_single_html.py
// Writes: site-pages.json (chapter pages), site-bundle.js (runtime and quizzes).
const fs = require("fs");
const path = require("path");
const read = f => fs.readFileSync(path.join(__dirname, f), "utf8").replace(/\r/g, "");

// ---------- the runtime bundle: every chemistry file inside one function, once per language ----------
const UNITS_JS = ["basics", "hydrocarbons", "haloalkanes", "carbonyl", "amines-bio"].map(u => `unit-${u}.js`);
const LABS = ["hydrocarbons", "haloalkanes", "alcohols", "carbonyl", "amines", "biomolecules"];
const noAutoMount = s => s.replace(/^document\.querySelectorAll\("figure\[data-\w+\]"\)\.forEach\(\w+\);$/gm, "");
const files = ["core.js", "draw.js", "pictures.js", "lessons-alcohols.js", "lessons-alcohols2.js", "topics-u7.js", "pack.js", ...UNITS_JS,
  "english.js", "en-alcohols.js", "en-basics.js", "en-hydro-halo.js", "en-carbonyl-amine-bio.js"];
const bundle = `window.Chem = (function () {
const made = {};
function make(LANG) {
const tr = (en, hi) => LANG === "hi" ? hi : en;
${files.map(read).join("\n")}
if (LANG === "en") applyEnglish();
const CH = {};
${LABS.map(n => `CH.${n} = (() => {\n${read(`ch-${n}.js`)}\nreturn CHAPTER;\n})();`).join("\n")}
${read("en-lab.js")}
${read("scenes.js")}
${read("en-scenes.js")}
${["player.js", "teacher.js"].map(f => noAutoMount(read(f))).join("\n")}
${["widgets.js", "deep-1.js", "deep-2.js", "extras.js", "point-anim.js", "point-anim-u8.js", "point-anim-u9.js", "point-anim-u7.js", "point-anim-c12.js", "topic.js", "pyq.js", "pyq-isc-2023.js", "pyq-options.js", "pyq-isc-2022s2.js", "pyq-isc-2022s1.js", "pyq-isc-2020.js", "pyq-isc-2019.js", "pyq-isc-2018.js", "pyq-jee-2023-25jan1.js", "pyq-jee-2023-25jan2.js", "pyq-jee-2023-29jan1.js", "pyq-jee-2023-29jan2.js", "pyq-jee-2023-30jan1.js", "pyq-jee-2022-29jun1.js", "pyq-jee-2022-29jun2.js", "pyq-jee-2023-24jan1.js", "pyq-jee-2023-24jan2.js", "pyq-jee-2023-08apr1.js", "pyq-jee-2023-08apr2.js", "named.js", "reagents.js", "struct.js", "ncert-11-8.js", "ncert-11-9.js", "ncert-12-6.js", "ncert-12-7.js", "ncert-12-8.js", "ncert-12-9.js", "ncert-12-10.js"].map(read).join("\n")}
function runLab(CHAPTER) {
${read("lab.js")}
}
${read("site-mount.js")}
return { TOPICS, LESSONS, DEEP, CH, PYQ, PAPERS, PYQ_OPTIONS, labText, mountPyq, mountPractice, mountExtra, mountReagents, NAMED, REAGENT_CHART, STRUCT, NCERT, mountTopic, mountLab, mountNotes, mountMechanisms, mountMap };
}
const get = () => { const l = window.Book ? window.Book.lang() : "en"; return made[l] || (made[l] = make(l)); };
// a language switch redraws the open chemistry chapter in the new language, at the same place
document.addEventListener("click", e => {
  if (!e.target.closest || !e.target.closest("[data-setlang]") || !/^#b5-(?!index)/.test(location.hash)) return;
  const y = scrollY;
  setTimeout(() => { dispatchEvent(new HashChangeEvent("hashchange")); scrollTo(0, y); });
});
return { get, make };
})();
${read("ask-ai.js")}`;

// ---------- load the data in both languages ----------
const quiet = () => {};
const win = {};
new Function("window", "document", "addEventListener", "location", "MutationObserver", bundle)(win, { addEventListener: quiet }, quiet, { hash: "" }, class { observe() {} });
const hi = win.Chem.make("hi"), en = win.Chem.make("en");

// ---------- chapter list: for each NCERT unit its topics, then the notes, then the lab ----------
const UNITS = [
  ["Class 11, Unit 8", "Basic principles and techniques", "Basic principles aur techniques", "u8", "mechanisms"],
  ["Class 11, Unit 9", "Hydrocarbons", "Hydrocarbons", "u9", "hydrocarbons"],
  ["Class 12, Unit 6", "Haloalkanes and haloarenes", "Haloalkanes aur Haloarenes", "u6", "haloalkanes"],
  ["Class 12, Unit 7", "Alcohols, phenols and ethers", "Alcohols, Phenols aur Ethers", "u7", "alcohols"],
  ["Class 12, Unit 8", "Aldehydes, ketones and acids", "Aldehydes, Ketones aur Acids", "u8c", "carbonyl"],
  ["Class 12, Unit 9", "Amines", "Amines", "u9a", "amines"],
  ["Class 12, Unit 10", "Biomolecules", "Biomolecules", "u10", "biomolecules"]];
const chapters = [];
UNITS.forEach((u, part) => {
  const ids = Object.keys(hi.TOPICS).filter(k => hi.TOPICS[k].ncert === u[0]);
  if (!ids.length) throw new Error("no topics for " + u[0]);
  ids.forEach(id => chapters.push({ kind: "topic", id, part }));
  chapters.push({ kind: "notes", id: u[3], part });
  chapters.push({ kind: u[4] === "mechanisms" ? "mech" : "lab", id: u[4], part });
});
// polymers and everyday chemistry sit with the unit chapters, right after Biomolecules
Object.keys(hi.TOPICS).filter(k => hi.TOPICS[k].ncert === "Exam extras").forEach(id => chapters.push({ kind: "topic", id, part: UNITS.length }));
chapters.push({ kind: "map", id: "map", part: UNITS.length + 1 });
hi.PAPERS.filter(([id]) => hi.PYQ.some(p => p.year === id)).forEach(([id]) => chapters.push({ kind: "pyq", id, part: UNITS.length + 2 }));
if (hi.PYQ.some(p => !hi.PAPERS.some(([id]) => id === p.year))) throw new Error("a question belongs to no paper");
const paperName = id => hi.PAPERS.find(p => p[0] === id)[1];
const PARTS = [...UNITS.map(u => [u[1], u[2], u[0]]), ["Polymers and everyday chemistry", "Polymers aur roz ki chemistry", "Class 12, asked in ISC and JEE"], ["Revision tool", "Revision tool", "All units"], ["Previous year questions", "Pichhle saalon ke sawaal", "ISC Class 12 and JEE Main"]];
if (chapters.filter(c => c.kind === "topic").length !== Object.keys(hi.TOPICS).length) throw new Error("a topic belongs to no unit");

const nn = i => String(i + 1).padStart(2, "0");
const bi = (e, h) => `<span class="l-en">${e}</span><span class="l-hi">${h}</span>`;
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const fileOf = (kind, id) => `ch${nn(chapters.findIndex(c => c.kind === kind && c.id === id))}.html`;

function notesSource(id) {
  const parse = folder => {
    const text = read(`${folder}/${id}.html`);
    const meta = Object.fromEntries(text.match(/<!--(.*?)-->/)[1].split("|").map(p => p.trim().split(/: (.*)/s).slice(0, 2)));
    const body = text.replace(/<!--.*?-->/, "").replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, "</table></div>");
    const intro = body.split("<section")[0];
    const sections = [...body.matchAll(/<section data-sec="[\d.]+"><h2>(.*?)<\/h2>([\s\S]*?)<\/section>/g)].map(m => [m[1], m[2]]);
    return { meta, intro, sections };
  };
  return { e: parse("theory-en"), h: parse("theory") };
}

const labCount = id => Object.keys(hi.CH[id].compounds).length * hi.CH[id].reagents.length;

// title and one-line description of a chapter, both languages
function head(c) {
  const u = UNITS[c.part];
  if (c.kind === "topic") {
    const lessons = D => D.TOPICS[c.id].lessons.map(k => D.LESSONS[k].title);
    return { t: [en.TOPICS[c.id].title, hi.TOPICS[c.id].title], d: [lessons(en).join(", "), lessons(hi).join(", ")] };
  }
  if (c.kind === "notes") return { t: [`NCERT notes: ${u[1]}`, `NCERT notes: ${u[2]}`], d: ["Every section of the unit, with the animations in place", "Unit ka har section, animation ke saath"] };
  if (c.kind === "mech") return { t: ["Mechanisms, step by step", "Mechanisms, step by step"], d: ["Watch where the electrons go", "Electron kahan se kahan jaate hain"] };
  if (c.kind === "lab") return { t: [`Mixing lab: ${u[1]}`, `Mixing lab: ${u[2]}`], d: [`${labCount(c.id)} experiments: pick a compound, add anything`, `${labCount(c.id)} experiments: compound chuno, kuch bhi milao`] };
  if (c.kind === "pyq") {
    const n = hi.PYQ.filter(p => p.year === c.id).length;
    return { t: [`${paperName(c.id)}: organic questions`, `${paperName(c.id)}: organic sawaal`], d: [`${n} questions, each with answer and step-by-step animation`, `${n} sawaal, har ek ke jawab aur step-by-step animation ke saath`] };
  }
  return { t: ["Conversion map", "Conversion map"], d: ["From any compound to any other, reagent by reagent", "Kisi bhi compound se doosra, reagent ke saath"] };
}

let sceneNo = 0;
// Ask AI: one box per chapter; "Ask AI about this" buttons copy a point or a question into it.
const ASKTHIS = `<button type="button" class="askthis">${bi("Ask AI about this", "Is par AI se pucho")}</button>`;
const AIS = [["chatgpt", "ChatGPT"], ["gemini", "Gemini"], ["claude", "Claude"], ["perplexity", "Perplexity"]];
const askBox = title => `<section class="askai" data-topic="${title.replace(/"/g, "&quot;")}">
<h2>${bi("Doubt? Ask an AI", "Doubt hai? AI se pucho")}</h2>
<label>${bi("Write your doubt about this chapter. Leave it empty to get the topic explained.", "Is chapter ka apna doubt likho. Khali chhodo to poora topic samjhayega.")}<textarea rows="3"></textarea></label>
<div class="row">${AIS.map(([id, name]) => `<button type="button" data-ai="${id}">${name}</button>`).join("")}<button type="button" data-ai="share" hidden>${bi("Other app on this phone", "Phone ka koi aur app")}</button></div>
<p class="askstate" aria-live="polite"></p>
<p><small>${bi("What you write is sent to the service you choose, so do not add personal details. An AI can be wrong: check with NCERT or your teacher.", "Jo likhoge woh chuni hui service ko jata hai, isliye personal baatein mat likho. AI galat ho sakta hai: NCERT ya teacher se milao.")}</small></p>
</section>`;
const scene = (e, h, body) => `<div class="scene-title"><span class="sn">${++sceneNo}</span><h2>${bi(e, h)}</h2></div>\n${body}\n`;
const quiz = {};

function topicBody(c, i) {
  const E = en.TOPICS[c.id], H = hi.TOPICS[c.id], D = hi.DEEP[c.id];
  quiz[`b5-ch${nn(i)}`] = E.quiz.map((q, n) => ({ q: [q[0], H.quiz[n][0]], o: q[1].map((o, m) => [o, H.quiz[n][1][m]]), a: q[2], w: [q[3], H.quiz[n][3]] }));
  const steps = (list, cls) => `<ol class="${cls}">${list.split("|").map(x => `<li hidden>${x}</li>`).join("")}</ol>`;
  let out = scene("Watch and learn", "Dekho aur samjho",
    `<p>${bi("Press <b>Teach me</b>. When a question appears, predict before you see.", "<b>Samjhao</b> dabao. Beech mein sawaal aaye to pehle andaza lagao.")}</p>` +
    H.lessons.map(k => `<h3>${bi(en.LESSONS[k].title, hi.LESSONS[k].title)}</h3><figure data-lesson="${k}"></figure>`).join(""));
  if (D.widgets.length) out += scene("See it another way", "Ek aur nazar se dekho", D.widgets.map((w, n) => `<figure data-widget="${n}"></figure>`).join(""));
  out += scene("Go deeper", "Gehrai mein", `<ul class="deep">${D.points.map((p, n) => `<li><span class="point">${bi(p[0], p[1])}</span><div class="row">${p[2] ? `<button type="button" class="watch" data-key="pt-${c.id}-${n}">${bi("▶ Watch it step by step", "▶ Ek-ek step dekho")}</button>` : ""}${ASKTHIS}</div>${p[2] ? "<figure hidden></figure>" : ""}</li>`).join("")}</ul>`);
  out += scene("Solved examples", "Solved examples", `<p>${bi("Try first, then open one step at a time.", "Pehle khud socho, phir ek-ek step kholo.")}</p>` +
    D.examples.map(x => `<div class="example"><p><b>${bi(x[0], x[1])}</b></p>${steps(x[2], "l-en")}${steps(x[3], "l-hi")}<button type="button" class="nextstep">${bi("Show next step", "Agla step dikhao")}</button></div>`).join(""));
  if (H.lab) out += scene("Try it yourself", "Khud karo", `<p>${bi("Pick a compound, then a reagent.", "Compound chuno, phir reagent.")}</p><div class="row" id="mc"></div><div class="row" id="mr"></div>
<div class="row"><button type="button" id="mheat" aria-pressed="false">${bi("Heat", "Heat do")}</button></div><svg id="minimol" class="board-svg" viewBox="0 0 520 300" role="img" aria-label="Mini lab"></svg><div id="mout" aria-live="polite"></div>
<p><a href="${fileOf("lab", H.lab.chapter)}">${bi("Open the full lab", "Poori lab kholo")}</a></p>`);
  out += scene("Revision card", "Revision card", `<div class="scroll"><table>${E.card.map(([a, b], n) => `<tr><th>${bi(a, H.card[n][0])}</th><td>${bi(b, H.card[n][1])}</td></tr>`).join("")}</table></div>`);
  const asked = hi.PYQ.filter(p => p.topic === c.id).length;
  if (asked) out += scene("Asked in exams", "Exam mein poocha gaya", `<p>${bi(`${asked} previous year question${asked > 1 ? "s" : ""} from this topic, one at a time.`, `Is topic se ${asked} pichhle saal ke sawaal, ek-ek karke.`)}</p>
<div class="paperq" data-paperq="${asked}"><p class="pqcount" aria-live="polite"></p><div class="pqbox"></div><div class="row"><button type="button" class="pqnext">${bi("Next question", "Agla sawaal")}</button></div></div>`);
  return {
    story: `<p>${bi(E.hook[0], H.hook[0])}</p><details><summary>${bi("Answer", "Jawab")}</summary><p>${bi(E.hook[1], H.hook[1])}</p></details>`,
    points: H.lessons.map(k => bi(en.LESSONS[k].title, hi.LESSONS[k].title)),
    body: out, mount: `Chem.get().mountTopic(${JSON.stringify(c.id)});`
  };
}

function notesBody(c) {
  const { e, h } = notesSource(c.id);
  if (e.sections.length !== h.sections.length) throw new Error(c.id + ": section count differs");
  const both = (a, b) => `<div class="notes l-en">${a}</div><div class="notes l-hi">${b}</div>`;
  return {
    body: both(e.intro, h.intro) + e.sections.map((s, n) => `\n<h2>${bi(s[0], h.sections[n][0])}</h2>${both(s[1], h.sections[n][1])}`).join(""),
    mount: "Chem.get().mountNotes();"
  };
}

// Every question is answered by choosing an option; only then do the answer and explanation open.
// Questions with options in the paper keep them (after the last "<br>(a)"); the others use pyq-options.js.
const optionLine = text => text.includes("<br>(a)") ? text.lastIndexOf("<br>(a)") : text.length;
const printed = text => text.slice(optionLine(text) + 4).split(/\([a-d]\)/).map(s => s.trim()).filter(Boolean);
function attempt(p) {
  const stem = `<p>${bi(...p.q.map(t => t.slice(0, optionLine(t))))}</p>`;
  let options, right;
  if (p.q[0].includes("<br>(a)")) {
    const e = printed(p.q[0]), h = printed(p.q[1]);
    options = e.map((o, n) => [o, h[n]]);
    right = "abcd".indexOf((p.ans[0][0].match(/^\(([a-d])\)/) || [])[1]);
  } else {
    const own = (hi.PYQ_OPTIONS[p.key] || []).map(o => Array.isArray(o) ? o : [o, o]);
    right = [...p.key].reduce((s, c) => s + c.charCodeAt(0), 0) % 4;   // the correct one is written first; move it
    options = own.slice(1);
    options.splice(right, 0, own[0]);
  }
  if (options.length !== 4 || options.some(o => !o || !o[0] || !o[1]) || new Set(options.map(o => o[0])).size !== 4 || right < 0)
    throw new Error(p.key + ": needs four different options and a correct one");
  return `${stem}
<div class="attempt" data-right="${right}">${options.map((o, n) => `<button type="button" class="opt" data-n="${n}">(${"abcd"[n]}) ${bi(o[0], o[1])}</button>`).join("")}
<p class="verdict" aria-live="polite"></p></div>`;
}

// a prefilled issue on the public repository; nothing is sent until the reader submits it there
const report = (paper, n) => "https://github.com/AjBiswas/ai-books/issues/new?title=" +
  encodeURIComponent(`Chemistry: ${paperName(paper)}, question ${n}`) + "&body=" + encodeURIComponent("What looks wrong?\n\n");

function pyqBody(c) {
  const list = hi.PYQ.filter(p => p.year === c.id);
  return {
    story: `<p>${bi(`The organic questions of the Chemistry paper ${paperName(c.id)}. Choose an option first; the explanation and the step-by-step animation open after that. Where the paper asks for a written or numerical answer, the options are made for this book; options drawn as structures in the paper are written as names. Answers and explanations are written for this book; they are not an official marking scheme.`, `Chemistry paper ${paperName(c.id)} ke organic sawaal. Pehle ek option chuno; uske baad explanation aur step-by-step animation khulega. Jahan paper likha hua ya numerical jawab maangta hai, wahan options is kitab ke liye banaye gaye hain; paper ke drawing wale options naam mein likhe hain. Jawab aur explanation is kitab ke liye likhe gaye hain; yeh official marking scheme nahi hai.`)}</p>`,
    body: list.map(p => `
<h2>${bi("Question", "Sawaal")} ${p.n} <small>[${p.marks} ${bi(p.marks > 1 ? "marks" : "mark", "marks")}]</small></h2>
${attempt(p)}
<div class="solve" hidden>
<h3>${bi("Answer and explanation", "Jawab aur explanation")}</h3>
<ul class="deep">${p.ans.map(a => `<li>${bi(a[0], a[1])}</li>`).join("")}</ul>
${p.note ? `<p class="tip">${bi(p.note[0], p.note[1])}</p>` : ""}
<figure data-lesson="${p.key}"></figure>
<div class="row">${ASKTHIS}<a class="report" target="_blank" rel="noopener" href="${report(c.id, p.n)}">${bi("Report a mistake", "Galti batao")}</a></div>
<p><a class="revise" href="${fileOf("topic", p.topic)}">${bi("Revise this topic: " + en.TOPICS[p.topic].title, "Yeh topic dohrao: " + hi.TOPICS[p.topic].title)}</a></p>
</div>`).join(""),
    mount: "Chem.get().mountPyq();"
  };
}

function toolBody(c) {
  if (c.kind === "lab") {
    const C = hi.CH[c.id];
    return { story: `<p>${bi(en.labText(C.intro), C.intro)}</p>`, body: "<main></main>", mount: `Chem.get().mountLab(${JSON.stringify(c.id)});` };
  }
  if (c.kind === "mech") return {
    story: `<p>${bi("Watch where the electrons go, one step at a time. The orange arrow is the path of the electrons.", "Electron kahan se kahan jate hain, ek-ek step karke dekho. Orange teer electron ka raasta hai.")}</p>`,
    body: '<div id="list"></div><section id="bench" aria-label="Mechanism"><div id="about"></div><figure id="stagebox"></figure></section>',
    mount: `Chem.get().mountMechanisms("b5-${fileOf("notes", "u8").slice(0, -5)}");`
  };
  return {
    story: `<p>${bi("Choose where you start and what you want. The map walks you through the reagents. This is the shape of JEE and NEET conversion questions.", "Kahan se shuru karna hai aur kya banana hai, chuno. Map reagent ke saath raasta dikhayega. JEE aur NEET ke conversion sawaal aise hi hote hain.")}</p>`,
    body: `<div class="row"><label>${bi("From", "Kahan se")} <select id="from"></select></label><label>${bi("To", "Kya banana hai")} <select id="to"></select></label></div>
<ol id="path" class="route" aria-live="polite"></ol>
<h2>${bi("Or tap a compound to see everything it can become", "Ya kisi compound par tap karke dekho ki usse kya-kya ban sakta hai")}</h2>
<div class="row" id="nodes"></div><ul id="out" class="route"></ul>
<p><small>${bi("General routes by compound class. Real questions add conditions: the carbon count, 1°/2°/3°, and side products.", "Yeh compound class ke aam raaste hain. Asli sawaal mein carbon ki ginti, 1°/2°/3° aur side product bhi dekhne padte hain.")}</small></p>`,
    mount: "Chem.get().mountMap();"
  };
}

// ---------- pages ----------
const LANGTOG = '<div class="langtog" role="group" aria-label="Language"><button type="button" data-setlang="en" aria-pressed="true">English</button><button type="button" data-setlang="hi" aria-pressed="false">Hinglish</button></div>';
const pages = {};
chapters.forEach((c, i) => {
  sceneNo = 0;
  const H = head(c), part = PARTS[c.part];
  const p = c.kind === "topic" ? topicBody(c, i) : c.kind === "notes" ? notesBody(c) : c.kind === "pyq" ? pyqBody(c) : toolBody(c);
  const link = (k, fallback) => k >= 0 && k < chapters.length
    ? `<a href="ch${nn(k)}.html">${bi(...head(chapters[k]).t)}</a>` : fallback;
  const contents = `<a href="index.html">${bi("Contents", "Vishay-suchi")}</a>`;
  const html = `<div class="page chem">
<div class="topbar">
  <div class="crumbs">${contents}<span>Part ${ROMAN[c.part]} · Chapter ${nn(i)}</span></div>
  ${LANGTOG}
</div>
<section class="opener col">
  <div class="eyebrow">Chapter ${nn(i)} · ${part[2]} · ${bi(part[0], part[1])}</div>
  <h1>${bi(...H.t)}</h1>
  ${p.story ? `<div class="story">${p.story}</div>` : ""}
  ${p.points ? `<ul class="objectives">${p.points.map((x, n) => `<li><b>${n + 1}</b>${x}</li>`).join("")}</ul>` : ""}
</section>
<article class="col">
${p.body}
${c.kind === "notes" ? `<p><a href="#b5-ncert-${["11-8", "11-9", "12-6", "12-7", "12-8", "12-9", "12-10"][c.part]}">${bi("Solve the NCERT exercises of this unit", "Is unit ke NCERT exercises karo")}</a></p>` : ""}
${askBox(H.t[0])}
<nav class="pager">${link(i - 1, contents)}${link(i + 1, "")}</nav>
</article>
</div>`;
  pages[`ch${nn(i)}`] = [`Ch ${i + 1} · ${H.t[0]}`, html, p.mount];
});

// contents page
const list = PARTS.map((p, k) => `<section class="part"><h2><span class="pn">Part ${ROMAN[k]}</span>${bi(p[0], p[1])} <small>${p[2]}</small></h2><ol class="chapters">
${chapters.map((c, i) => [c, i]).filter(([c]) => c.part === k).map(([c, i]) => {
  const H = head(c);
  const tag = { topic: bi("Lesson", "Lesson"), notes: bi("Notes", "Notes"), lab: bi("Lab", "Lab"), mech: bi("Lab", "Lab"), map: bi("Tool", "Tool"), pyq: bi("Paper", "Paper") }[c.kind];
  return `<li><span class="cn">${nn(i)}</span><a class="ct" href="ch${nn(i)}.html">${bi(...H.t)}<span>${bi(...H.d)}</span></a><span class="st ready">${tag}</span></li>`;
}).join("\n")}
</ol></section>`).join("\n");
const topics = Object.keys(hi.TOPICS).length, experiments = LABS.reduce((n, id) => n + labCount(id), 0);
pages.index = ["Organic Chemistry Lab", `<div class="page wide chem">
<div class="topbar">
  <div class="crumbs"><span>${bi("Book 5 · NCERT Class 11-12, JEE and NEET", "Book 5 · NCERT Class 11-12, JEE aur NEET")}</span></div>
  ${LANGTOG}
</div>
<header class="cover">
  <div class="eyebrow">${bi(`${topics} animated lessons · ${experiments} experiments · English and Hinglish`, `${topics} animated lessons · ${experiments} experiments · English aur Hinglish`)}</div>
  <h1>Organic Chemistry Lab</h1>
  <p class="lede">${bi("The 7 organic units of NCERT. In each unit: learn the topics with a speaking, moving board, read the notes, then mix things yourself in the lab.", "NCERT ke 7 organic units. Har unit mein: bolte aur chalte board se topics samjho, notes padho, phir lab mein khud milao.")}</p>
  <p class="callout behaviour">${bi("Check anything important against your NCERT textbook. Do not mix real chemicals at home.", "Zaroori baatein NCERT textbook se milayein. Asli chemicals ghar par na milayein.")}</p>
</header>
<ul class="reference">
<li><a href="#b5-practice">${bi("Practice by topic, and retry the ones you got wrong", "Topic-wise practice, aur galat hue sawaal dobara karo")}</a></li>
<li><a href="#b5-named">${bi("Named reactions", "Named reactions")}</a></li>
<li><a href="#b5-reagents">${bi("Reagent chart", "Reagent chart")}</a></li>
<li>${bi("NCERT exercises:", "NCERT exercises:")} ${["11-8", "11-9", "12-6", "12-7", "12-8", "12-9", "12-10"].map((u, i) => `<a href="#b5-ncert-${u}">${bi(UNITS[i][1], UNITS[i][2])}</a>`).join(" ")}</li>
</ul>
<div class="parts">
${list}
</div>
</div>`, ""];

// Reference pages are not numbered chapters, so they never move a chapter address.
const topicPage = id => `#b5-${fileOf("topic", id).slice(0, -5)}`;
const extraPage = (id, title, intro, body) => {
  pages[id] = [title[0], `<div class="page chem">
<div class="topbar">
  <div class="crumbs"><a href="index.html">${bi("Contents", "Vishay-suchi")}</a></div>
  ${LANGTOG}
</div>
<section class="opener col"><h1>${bi(...title)}</h1><div class="story"><p>${bi(...intro)}</p></div></section>
<article class="col">
${body}
${askBox(title[0])}
</article>
</div>`, "Chem.get().mountExtra();"];
};
const watch = key => `<button type="button" class="watch" data-key="${key}">${bi("▶ Watch it step by step", "▶ Ek-ek step dekho")}</button>`;
// the papers whose question or answer mentions the reaction
const askedIn = words => {
  const hit = en.PYQ.filter(p => { const text = [p.q[0], ...p.ans.map(a => a[0])].join(" "); return words.some(w => text.includes(w)); });
  return [...new Set(hit.map(p => p.year))].map(y => `<a href="#b5-${fileOf("pyq", y).slice(0, -5)}">${paperName(y)}</a>`);
};
extraPage("named", ["Named reactions", "Named reactions"],
  [`${en.NAMED.length} named reactions, each with its equation, a step animation and the papers that mention it.`, `${en.NAMED.length} named reaction, har ek ki equation, step animation aur kis paper mein aaya.`],
  `<p class="jump">${en.NAMED.map((r, i) => `<a href="#b5-named~${i + 1}">${r.name}</a>`).join(" ")}</p>` +
  en.NAMED.map((r, i) => { const papers = askedIn(r.words); return `
<h2>${r.name}</h2>
<p class="eq">${r.eq}</p>
<p><span class="point">${bi(r.use[0], hi.NAMED[i].use[1])}</span></p>
<div class="row">${watch(r.key)}${ASKTHIS}</div><figure hidden></figure>
<p><small>${papers.length ? bi("Mentioned in: ", "Kis paper mein: ") + papers.join(", ") : bi("Not in the papers of this book.", "Is kitab ke papers mein nahi aaya.")}</small></p>
<p><a href="${topicPage(r.topic)}">${bi("Learn the topic: " + en.TOPICS[r.topic].title, "Topic padho: " + hi.TOPICS[r.topic].title)}</a></p>`; }).join(""));

extraPage("reagents", ["Reagent chart", "Reagent chart"],
  ["Pick a reagent to see what it does, or pick a functional group to see what can change it.", "Reagent chuno aur dekho woh kya karta hai, ya group chuno aur dekho use kya badal sakta hai."],
  `<div class="row"><label>${bi("Reagent", "Reagent")} <select id="rg"></select></label><label>${bi("Functional group", "Functional group")} <select id="fg"></select></label></div>
<div id="chart" aria-live="polite"></div>
<p><small>${bi("These are the reactions usual in NCERT and JEE. A pair that is not listed is not covered here.", "Yeh NCERT aur JEE ke aam reactions hain. Jo jodi list mein nahi, woh yahan shamil nahi.")}</small></p>`);
pages.reagents[2] = "Chem.get().mountReagents();";

// NCERT exercises, one page for each unit; the order of units follows the book's parts
const NCERT_UNITS = ["11-8", "11-9", "12-6", "12-7", "12-8", "12-9", "12-10"];
NCERT_UNITS.forEach((u, part) => {
  const name = [UNITS[part][1], UNITS[part][2]], label = UNITS[part][0];
  extraPage("ncert-" + u, [`NCERT exercises: ${name[0]}`, `NCERT exercises: ${name[1]}`],
    [`${label}: all ${en.NCERT[u].length} exercises with a hint and a worked solution. Questions are restated in our own words; check the wording in your textbook. Solutions are written for this book and are not an official key.`,
     `${label}: saare ${en.NCERT[u].length} exercise, hint aur poore solution ke saath. Sawaal apne shabdon mein likhe hain; asli wording textbook mein dekho. Solution is kitab ke liye likhe gaye hain, official key nahi.`],
    en.NCERT[u].map((x, i) => { const h = hi.NCERT[u][i]; return `
<h2>${x.no}</h2>
<p><span class="point">${bi(x.q, h.q)}</span></p>
<details><summary>${bi("Hint", "Hint")}</summary><p>${bi(x.hint, h.hint)}</p></details>
<details><summary>${bi("Solution", "Solution")}</summary><ol>${x.steps.map((s, n) => `<li>${bi(s, h.steps[n] || "")}</li>`).join("")}</ol></details>
<div class="row">${ASKTHIS}</div>`; }).join(""));
  if (en.NCERT[u].some((x, i) => x.steps.length !== hi.NCERT[u][i].steps.length)) throw new Error(u + ": English and Hinglish steps differ in number");
});

// practice page: not a numbered chapter, so adding papers never moves it
pages.practice = ["Practice · Previous year questions", `<div class="page chem">
<div class="topbar">
  <div class="crumbs"><a href="index.html">${bi("Contents", "Vishay-suchi")}</a><span>Practice</span></div>
  ${LANGTOG}
</div>
<section class="opener col"><h1>${bi("Practice", "Practice")}</h1>
<div class="story"><p>${bi("Questions from all the papers, one at a time. Your right and wrong answers are remembered in this browser only.", "Saare paper ke sawaal, ek-ek karke. Sahi-galat sirf isi browser mein yaad rakha jata hai.")}</p></div></section>
<article class="col">
<div class="row"><label>${bi("Topic", "Topic")} <select id="ptopic"></select></label>
<label>${bi("Show", "Dikhao")} <select id="pshow"></select></label></div>
<p id="pcount" aria-live="polite"></p>
<div id="pq"></div>
<div class="row"><button type="button" id="pnext">${bi("Next question", "Agla sawaal")}</button></div>
${askBox("Previous year practice")}
</article>
</div>`, "Chem.get().mountPractice();"];

const OUT = path.join(__dirname, "site-pages.json");
fs.writeFileSync(OUT, JSON.stringify(pages));
fs.writeFileSync(path.join(__dirname, "site-bundle.js"),
  `/* Made by book4/make_site.js */\n${bundle}`);
fs.writeFileSync(path.join(__dirname, "site-quiz.js"),
  "/* Made by book4/make_site.js */\nObject.assign(window.QUIZ, " + JSON.stringify(quiz, null, 1) + ");\n");

// self-check: every previous year question has steps, a real topic, and arrows that point at atoms that exist
for (const p of en.PYQ) {
  const beats = en.LESSONS[p.key].beats;
  if (!en.TOPICS[p.topic] || beats.length < 2 || !p.ans.length) throw new Error(p.key + ": incomplete");
  for (const b of beats) for (const end of (b.a || []).flat()) for (const id of end.split("-")) if (!b.m.A[id]) throw new Error(`${p.key}: arrow to missing atom ${id}`);
}
if (new Set(en.PYQ.map(p => p.key)).size !== en.PYQ.length) throw new Error("duplicate question key");
console.log(`previous year questions: ${en.PYQ.length}`);

// self-check: every internal link points to a chapter that exists
for (const [id, [, html]] of Object.entries(pages))
  for (const [, ref] of html.matchAll(/href="([^"#]+)"/g))
    if (ref !== "index.html" && !ref.startsWith("https:") && !pages[ref.replace(".html", "")]) throw new Error(`${id}: broken link ${ref}`);
console.log(`book5: ${chapters.length} chapters (${topics} lessons), ${Object.keys(quiz).length} quizzes`);
