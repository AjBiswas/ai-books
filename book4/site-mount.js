// What runs inside a chapter of the single-file site. make_site.js puts this at the end of the
// chemistry bundle, so it sees every lesson, topic and widget for one language.
function mountTopic(id) {
  const T = TOPICS[id], D = DEEP[id];
  document.querySelectorAll("#app figure[data-lesson]").forEach(teacher);
  document.querySelectorAll("#app figure[data-widget]").forEach(box => {
    const [kind, arg] = D.widgets[+box.dataset.widget];
    WIDGETS[kind](box, arg);
  });
  document.querySelectorAll("#app .nextstep").forEach(b => b.onclick = () => {
    const box = b.closest(".example"), hidden = box.querySelectorAll(`ol.l-${LANG} li[hidden]`);
    hidden[0].hidden = false;
    if (hidden.length === 1) b.remove();
  });
  document.querySelectorAll("#app button.watch").forEach(b => b.onclick = () => {
    const box = b.closest("li").querySelector("figure");
    box.hidden = !box.hidden;
    if (!box.hidden && !box.children.length) { box.dataset.lesson = b.dataset.key; teacher(box); }
  });
  if (T.lab) miniLab(T, CH[T.lab.chapter]);
  topicQuestions();
}

// the previous year questions of this topic, one at a time
function topicQuestions() {
  const box = document.querySelector("#app .paperq");
  if (!box) return;
  const here = location.hash.split("~")[0];
  const list = paperQuestions().filter(q => q.topic === here);
  let at = 0;
  function show() {
    const q = list[at];
    box.querySelector(".pqcount").textContent = tr(`Question ${at + 1} of ${list.length}, from ${q.paper}.`, `Sawaal ${at + 1} / ${list.length}, ${q.paper} se.`);
    box.querySelector(".pqbox").replaceChildren(...q.nodes.map(n => n.cloneNode(true)));
    mountPyq(box);
  }
  box.querySelector(".pqnext").hidden = list.length < 2;
  box.querySelector(".pqnext").onclick = () => { at = (at + 1) % list.length; activeLesson?.(); activeLesson = null; show(); };
  show();
}

// every previous year question, copied from the paper chapters already in the page
function paperQuestions() {
  return [...document.querySelectorAll("template[id^='t-b5-ch']")].flatMap(t =>
    [...t.content.querySelectorAll(".attempt")].map(a => {
      const solve = a.nextElementSibling, link = solve.querySelector("a.revise");
      return { nodes: [a.previousElementSibling, a, solve], key: solve.querySelector("figure").dataset.lesson,
        paper: t.dataset.title.split(" · ")[1].split(":")[0], topic: link.getAttribute("href"),
        name: link.querySelector(`.l-${LANG}`).textContent.split(": ").slice(1).join(": ") };
    }));
}

// previous year paper: the answer opens only after the student answers; the animation is built then, so it can measure the screen
// what the student got right or wrong, kept in this browser only: { questionKey: 1 | 0 }
const ANSWERS = "chem-answers";
const answers = () => { try { return JSON.parse(localStorage.getItem(ANSWERS)) || {}; } catch (e) { return {}; } };

function mountPyq(root = document.getElementById("app")) {
  root.querySelectorAll(".attempt").forEach(a => {
    const options = a.querySelectorAll(".opt"), right = +a.dataset.right, solve = a.nextElementSibling;
    options.forEach(b => b.onclick = () => {
      const ok = +b.dataset.n === right;
      try { localStorage.setItem(ANSWERS, JSON.stringify({ ...answers(), [solve.querySelector("figure").dataset.lesson]: ok ? 1 : 0 })); } catch (e) {}
      options.forEach(o => { o.disabled = true; });
      b.classList.add(ok ? "right" : "wrong");
      options[right].classList.add("right");
      a.querySelector(".verdict").textContent = ok ? tr("Correct.", "Sahi.") : tr("Not quite. The correct option is marked.", "Sahi nahi. Sahi option mark kiya hai.");
      solve.hidden = false;
      const box = solve.querySelector("figure[data-lesson]");
      if (!box.children.length) teacher(box);
    });
  });
}

// reference pages (named reactions and others): "watch" buttons open their animation in the next figure
function mountExtra() {
  document.querySelectorAll("#app button.watch").forEach(b => b.onclick = () => {
    const box = b.closest(".row").nextElementSibling;
    box.hidden = !box.hidden;
    if (!box.hidden && !box.children.length) { box.dataset.lesson = b.dataset.key; teacher(box); }
  });
}

// reagent chart: filter by reagent, by group, or both
function mountReagents() {
  const $ = id => document.getElementById(id), { groups, reagents } = REAGENT_CHART;
  const label = Object.fromEntries(groups);
  $("rg").innerHTML = `<option value="">${tr("All reagents", "Saare reagent")}</option>` + reagents.map((r, i) => `<option value="${i}">${r.name}</option>`).join("");
  $("fg").innerHTML = `<option value="">${tr("All groups", "Saare group")}</option>` + groups.map(([id, name]) => `<option value="${id}">${name}</option>`).join("");
  $("rg").value = "4";                                    // start with something to look at: LiAlH₄
  function show() {
    const r = $("rg").value, g = $("fg").value;
    $("chart").innerHTML = reagents.map((x, i) => {
      if (r && +r !== i) return "";
      const rows = x.acts.filter(a => !g || a[0] === g);
      return rows.length ? `<section class="reagent"><h3>${x.name}</h3><p>${x.note}</p><dl>${rows.map(a => `<dt>${label[a[0]]}</dt><dd>${a[1]}</dd>`).join("")}</dl></section>` : "";
    }).join("") || `<p>${tr("This pair is not covered in this chart.", "Yeh jodi is chart mein nahi hai.")}</p>`;
  }
  $("rg").onchange = $("fg").onchange = show;
  show();
}

// practice: the questions are copied from the paper chapters already in the page, so nothing is stored twice
function mountPractice() {
  const $ = id => document.getElementById(id);
  const all = paperQuestions();
  const topics = [...new Map(all.map(q => [q.topic, q.name]))].sort((a, b) => a[1].localeCompare(b[1]));
  $("ptopic").innerHTML = `<option value="">${tr("All topics", "Saare topic")}</option>` +
    topics.map(([id, name]) => `<option value="${id}">${name} (${all.filter(q => q.topic === id).length})</option>`).join("");
  $("pshow").innerHTML = `<option value="all">${tr("All questions", "Saare sawaal")}</option>
<option value="new">${tr("Not tried yet", "Abhi tak nahi kiye")}</option>
<option value="wrong">${tr("Ones I got wrong", "Jo galat hue")}</option>`;
  let list = [], at = 0;
  function show() {
    const q = list[at], done = answers(), tried = all.filter(x => x.key in done);
    activeLesson?.(); activeLesson = null; window.speechSynthesis?.cancel();
    $("pq").replaceChildren();
    $("pnext").hidden = list.length < 2;
    $("pcount").textContent = (q ? tr(`Question ${at + 1} of ${list.length}, from ${q.paper}.`, `Sawaal ${at + 1} / ${list.length}, ${q.paper} se.`)
      : tr("No questions here.", "Yahan koi sawaal nahi.")) + " " +
      tr(`Tried ${tried.length}, right ${tried.filter(x => done[x.key]).length}.`, `Kiye ${tried.length}, sahi ${tried.filter(x => done[x.key]).length}.`);
    if (!q) return;
    $("pq").append(...q.nodes.map(n => n.cloneNode(true)));
    mountPyq();
  }
  function filter() {
    const done = answers(), topic = $("ptopic").value, how = $("pshow").value;
    list = all.filter(q => (!topic || q.topic === topic) && (how === "all" || (how === "new" ? !(q.key in done) : done[q.key] === 0)));
    at = 0;
    show();
  }
  $("ptopic").onchange = $("pshow").onchange = filter;
  $("pnext").onclick = () => { at = (at + 1) % list.length; show(); $("pcount").scrollIntoView({ block: "nearest" }); };
  filter();
}

// full mixing lab of one unit; `links` maps old page names to site chapters
function mountLab(name) {
  runLab(CH[name]);
  const main = document.querySelector("#app main");
  // the chapter opener already shows the title, unit and intro
  main.querySelector("nav").remove();
  main.querySelector("h1").remove();
  main.querySelector("p").remove();
  main.querySelector("p").remove();
}

// notes: only the chosen language is animated (both are in the page for search and switching)
function mountNotes() {
  document.querySelectorAll(`#app .notes.l-${LANG} figure[data-scene]`).forEach(player);
  document.querySelectorAll(`#app .notes.l-${LANG} figure[data-lesson]`).forEach(teacher);
}

function mountMechanisms(notesPage) {
  const $ = id => document.getElementById(id);
  function pick(scene) {
    const [text, points, sec] = ABOUT[scene.t];
    const n = sec.split("-")[1];
    const read = scene.t === "DNA base pairing" ? "" : `<p><a href="#${notesPage}~${n}">${tr(`Read NCERT section ${sec.replace("-", ".")}`, `NCERT section ${sec.replace("-", ".")} poora padho`)}</a></p>`;
    $("about").innerHTML = `<h3>${scene.label || scene.t}</h3><p>${text}</p><ul>${points.map(p => `<li>${p}</li>`).join("")}</ul>${read}`;
    $("stagebox").dataset.scene = scene.t;
    player($("stagebox"));
    document.querySelectorAll("#list button").forEach(b => b.setAttribute("aria-pressed", b.textContent === (scene.label || scene.t)));
  }
  const groups = {};
  for (const s of SCENES) {
    if (!groups[s.g]) {
      const d = document.createElement("div"); d.className = "shelf-group"; d.innerHTML = `<b>${s.g}</b><div class="row"></div>`;
      $("list").append(d); groups[s.g] = d.lastChild;
    }
    const b = document.createElement("button"); b.type = "button"; b.textContent = s.label || s.t;
    b.onclick = () => { pick(s); $("bench").scrollIntoView({ behavior: "smooth" }); };
    groups[s.g].append(b);
  }
  pick(SCENES[0]);
}

function mountMap() {
  const $ = id => document.getElementById(id);
  const names = [...new Set(ROUTES.flatMap(r => [r[0], r[1]]))].sort();
  for (const id of ["from", "to"]) $(id).innerHTML = names.map(n => `<option>${n}</option>`).join("");
  $("from").value = "Alkene"; $("to").value = "Acid";
  const step = ([a, b, how], i, gap) => `<li style="animation-delay:${i * gap}s"><b>${a}</b><span>${how}</span><b>${b}</b></li>`;
  function show() {
    const path = findRoute($("from").value, $("to").value);
    $("path").innerHTML = !path ? `<li>${tr("No route in this map.", "Is map mein raasta nahi hai.")}</li>`
      : !path.length ? `<li>${tr("Same compound.", "Same compound.")}</li>`
      : path.map((r, i) => step(r, i, .45)).join("");
  }
  $("from").onchange = $("to").onchange = show;
  for (const n of names) {
    const b = document.createElement("button"); b.type = "button"; b.textContent = n;
    b.onclick = () => {
      $("nodes").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      const list = ROUTES.filter(r => r[0] === n);
      $("out").innerHTML = list.length ? list.map((r, i) => step(r, i, .1)).join("") : `<li>${tr("Nothing further in this map.", "Is map mein aage kuch nahi.")}</li>`;
    };
    $("nodes").append(b);
  }
  show();
}

// leaving a chapter stops the voice
addEventListener("hashchange", () => { activeLesson?.(); activeLesson = null; window.speechSynthesis?.cancel(); });
