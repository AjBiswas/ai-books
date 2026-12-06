// Draws one chapter's mixing lab from the global CHAPTER object.
(() => {
const C = CHAPTER, $ = id => document.getElementById(id);
document.querySelector("main").innerHTML = `
<nav><a href="index.html">${tr("All topics", "Saare chapters")}</a> <a href="read-${C.id}.html">${tr("Read this chapter (NCERT)", "Is chapter ko padho (NCERT)")}</a></nav>
<h1>${labText(C.title)}</h1>
<p><small>NCERT ${C.ncert}</small></p>
<p>${labText(C.intro)}</p>
<h2>${tr("Choose a compound", "Compound chuno")}</h2>
<div class="row" id="compounds"></div>
<section id="bench" aria-label="Lab bench">
  <div class="row"><button id="heat" aria-pressed="false"></button><button id="replay">${tr("Replay animation", "Animation dobara")}</button></div>
  <div class="views">
    <svg id="mol" viewBox="0 0 520 300" role="img" aria-label="Molecule animation"></svg>
    <svg id="tube" viewBox="0 0 140 290" role="img" aria-label="Test tube"></svg>
  </div>
  <div aria-live="polite"><p id="verdict">${tr("Add something from the shelf below.", "Neeche shelf se koi cheez milao.")}</p><p id="eq"></p><p id="see"></p></div>
  <div id="made"></div>
  <div id="qa"></div>
</section>
<h2>Shelf <span id="count"></span></h2>
<div id="shelf"></div>
<h2>${tr("Challenges: find these yourself", "Challenge: khud dhoondo")}</h2>
<ul id="missions"></ul>`;

const store = "chemlab:" + C.id;
let saved = {};
try { saved = JSON.parse(localStorage.getItem(store)) || {}; } catch {}
const tried = new Set(saved.tried), done = new Set(saved.done), open = new Set();
let cur = Object.keys(C.compounds)[0], rid = null, hot = false, timer, tint;

function press(box, key) { box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === key)); }
function btn(box, id, html, fn) {
  const b = document.createElement("button"); b.dataset.id = id; b.innerHTML = html;
  b.setAttribute("aria-pressed", "false"); b.onclick = fn; box.append(b); return b;
}
for (const [id, c] of Object.entries(C.compounds))
  btn($("compounds"), id, `${labText(c.name)}<small>${labText(c.sub)}</small>`, () => { cur = id; show(); });
const groups = {};
for (const r of C.reagents) {
  if (!groups[r.g]) {
    const d = document.createElement("div"); d.className = "shelf-group"; d.innerHTML = `<b>${labText(r.g)}</b><div class="row"></div>`;
    $("shelf").append(d); groups[r.g] = d.lastChild;
  }
  btn(groups[r.g], r.id, labText(r.n), () => { rid = r.id; show(); $("bench").scrollIntoView({ behavior: "smooth" }); });
}
$("heat").onclick = () => { hot = !hot; show(); };
$("replay").onclick = () => show();

const view = stage($("mol"));

function drawTube(r) {
  const base = r.start || r.from || "#cfe9f7";
  let s = `<path d="M40 20V210a30 30 0 0 0 60 0V20" fill="#fff" stroke="#14233b" stroke-width="3"/>
  <path id="liquid" d="M43 110V210a27 27 0 0 0 54 0V110Z" style="fill:${base}"/><path d="M32 20H108" stroke="#14233b" stroke-width="4"/>`;
  if (r.gas) for (let i = 0; i < 12; i++) s += `<circle class="bubble" cx="${52 + (i * 17) % 38}" cy="${222 - (i % 3) * 8}" r="${3 + i % 3}" style="animation-delay:${i * .13}s"/>`;
  if (r.ppt) for (let i = 0; i < 30; i++) s += `<circle class="flake" cx="${50 + (i * 13) % 42}" cy="${232 - (i * 7) % 26}" r="3.5" fill="${r.ppt}" stroke="#53627a" stroke-width=".6" style="animation-delay:${i * .05}s"/>`;
  if (r.cloud) for (let i = 0; i < 40; i++) s += `<circle class="flake" cx="${48 + (i * 19) % 46}" cy="${120 + (i * 23) % 100}" r="4" fill="#9aa9b4" style="animation-delay:${i * .04}s"/>`;
  if (r.mirror) s += `<path class="flake" d="M43 120V210a27 27 0 0 0 54 0V120" fill="none" stroke="#9aa3ab" stroke-width="7"/>`;
  if (hot) s += `<path class="flame" d="M70 245c22 20 14 40 0 40s-22-20 0-40Z" fill="#ff8a00"/>`;
  $("tube").innerHTML = s;
  if (r.to) tint = setTimeout(() => { $("liquid").style.fill = r.to; }, 400);
}

// questions stay open while the student switches experiments
function question(key, q, lines) {
  const d = document.createElement("details"); d.open = open.has(key);
  d.innerHTML = `<summary>${q}</summary><ul>${lines.map(l => `<li>${l}</li>`).join("")}</ul>`;
  d.ontoggle = () => d.open ? open.add(key) : open.delete(key);
  $("qa").append(d);
}
function explain(c, g, r) {
  const made = r.made || products(r.eq);
  $("made").innerHTML = made.length
    ? `<table><caption>${tr("What formed", "Kya-kya bana")}</caption>${made.map(([f, n]) => `<tr><td>${labText(f)}</td><td>${labText(n)}</td></tr>`).join("")}</table>`
    : r.s === "no" ? `<p><b>${tr("Nothing new formed.", "Kuch naya nahi bana.")}</b> ${tr(`${labText(c.name)} and the other substance stay as they are.`, `${c.name} aur doosri cheez waise hi rehte hain.`)}</p>` : "";
  $("qa").innerHTML = "";
  const take = [labText(g.need)];
  if (made.length) take.push(tr("Mole ratio (from the equation): ", "Mole ratio (equation se): ") + r.eq.split(" → ")[0].replaceAll("[O]", tr("[O] (oxygen from the oxidising agent)", "[O] (oxidising agent se mila oxygen)")).replaceAll("[H]", tr("[H] (hydrogen from the reducing agent)", "[H] (reducing agent se mila hydrogen)")));
  question("take", tr("What do you need for this experiment?", "Is experiment mein kya-kya lena padta hai?"), take);
  question("cond", tr("Which conditions are needed?", "Kaunsi condition chahiye?"), [labText(r.cond || g.cond)]);
  const why = { yes: tr("Why does this reaction happen?", "Yeh reaction kyun hoti hai?"), no: tr("Why is there no reaction?", "Reaction kyun nahi hoti?"),
    cond: tr("Why has nothing happened yet?", "Abhi reaction kyun nahi hui?"), mix: tr("What happens here?", "Yahan kya hota hai?") }[r.s];
  question("why", why, r.why.map(labText));
  if (r.s !== "cond") question("bond", tr("Which bond broke, which formed?", "Kaunsa bond toota, kaunsa bana?"), [r.s === "no" ? tr("No bond breaks and none forms.", "Koi bond na tootta hai, na banta hai.") : labText(r.bond)]);
  if (r.alt) question("alt", tr("Then how, or with what, would it react?", "Phir reaction kaise ya kisse hogi?"), [labText(r.alt)]);
  if (r.exam) question("exam", tr("What to remember for the exam", "Exam mein kya dhyan rakhein?"), [labText(r.exam)]);
}

function show() {
  clearTimeout(timer); clearTimeout(tint);
  press($("compounds"), cur); press($("shelf"), rid);
  $("heat").setAttribute("aria-pressed", hot);
  $("heat").textContent = hot ? tr("Heat is on", "Heat chalu hai") : tr("Heat", "Heat do");
  const c = C.compounds[cur], g = C.reagents.find(x => x.id === rid);
  const r = g ? g.run(cur, hot) : {};
  view.fit(r.after ? [c.mol, r.after] : [c.mol]);
  view.draw(c.mol); drawTube(r);
  if (g) {
    $("verdict").className = r.s;
    const verdict = { yes: tr("reaction happens", "reaction hui"), no: tr("no reaction", "reaction nahi hoti"), cond: tr("a condition is needed", "condition chahiye"), mix: tr("reacts, but gives a mixture", "reaction hoti hai, par mixture") }[r.s];
    $("verdict").textContent = `${labText(c.name)} + ${labText(g.n)}: ${verdict}`;
    $("eq").textContent = labText(r.eq); $("see").textContent = tr("You will see: ", "Dikhega: ") + labText(r.see);
    explain(c, g, r);
    timer = setTimeout(() => r.after ? view.morph(r.after) : r.s === "mix" || r.s === "cond" ? null : view.bounce(), 600);
    if (r.s !== "cond") {
      tried.add(cur + ":" + rid);
      C.missions.forEach((m, i) => { if (m[1](r, cur, rid)) done.add(i); });
    }
  }
  progress();
}
function progress() {
  try { localStorage.setItem(store, JSON.stringify({ tried: [...tried], done: [...done] })); } catch {}
  document.querySelectorAll("#shelf button").forEach(b => b.classList.toggle("tried", tried.has(cur + ":" + b.dataset.id)));
  $("count").textContent = `(${tried.size} / ${Object.keys(C.compounds).length * C.reagents.length} ${tr("experiments done", "experiment ho gaye")})`;
  $("missions").innerHTML = C.missions.map((m, i) => `<li class="${done.has(i) ? "done" : ""}">${labText(m[0])}${done.has(i) ? tr(": done", ": ho gaya") : ""}</li>`).join("");
}
show();
})();
