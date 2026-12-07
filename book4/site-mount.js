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
}

// previous year paper: the answer opens only after the student answers; the animation is built then, so it can measure the screen
function mountPyq() {
  document.querySelectorAll("#app .attempt").forEach(a => {
    const options = a.querySelectorAll(".opt"), right = +a.dataset.right, solve = a.nextElementSibling;
    options.forEach(b => b.onclick = () => {
      const ok = +b.dataset.n === right;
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
