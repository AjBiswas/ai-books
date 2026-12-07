// One topic page: question, teacher lessons, mini lab, exam check, revision card.
// Needs TOPIC (from topics-*.js), LESSONS, and CHAPTER when the topic has a lab.
function renderTopic() {
  const T = TOPIC, main = document.querySelector("main");
  let n = 0;
  const part = (title, body) => `<section class="step"><h2>${++n}. ${title}</h2>${body}</section>`;
  const D = DEEP[TOPIC_ID];
  main.innerHTML = `<nav><a href="index.html">${tr("All topics", "Saare topics")}</a> <a href="${T.read}">NCERT notes</a></nav>
    <h1>${T.title}</h1><p><small>NCERT ${T.ncert}</small></p><p id="topicprog" class="state"></p>
    ${part(tr("Think", "Socho"), `<p class="hook">${T.hook[0]}</p><details><summary>${tr("Answer", "Jawab")}</summary><p>${T.hook[1]}</p></details>`)}
    ${part(tr("Learn", "Samjho"), tr(`<p>Press <b>Teach me</b>. When a question appears, predict before you see.</p>`, `<p><b>Samjhao</b> dabao. Beech mein sawaal aaye to pehle andaza lagao.</p>`) + T.lessons.map(k => `<figure data-lesson="${k}"></figure>`).join(""))}
    ${D.widgets.length ? part(tr("See it another way", "Ek aur nazar se dekho"), D.widgets.map((w, i) => `<figure data-widget="${i}"></figure>`).join("")) : ""}
    ${part(tr("Go deeper", "Gehrai mein"), `<ul class="deep">${D.points.map(p => `<li>${tr(...p)}</li>`).join("")}</ul>`)}
    ${part(tr("Solved examples", "Solved examples"), `<p>${tr("Try first, then open one step at a time.", "Pehle khud socho, phir ek-ek step kholo.")}</p>` + D.examples.map((e, i) => `<div class="quiz example"><p><b>${tr(e[0], e[1])}</b></p><ol>${tr(e[2], e[3]).split("|").map(x => `<li hidden>${x}</li>`).join("")}</ol><button class="nextstep">${tr("Show next step", "Agla step dikhao")}</button></div>`).join(""))}
    ${T.lab ? part(tr("Try it", "Khud karo"), `<p>${tr("Pick a compound, then a reagent.", "Compound chuno, phir reagent.")}</p><div class="row" id="mc"></div><div class="row" id="mr" style="margin-top:.5rem"></div>
      <button id="mheat" aria-pressed="false">${tr("Heat", "Heat do")}</button><svg id="minimol" viewBox="0 0 520 300" role="img" aria-label="Mini lab"></svg><div id="mout" aria-live="polite"></div>
      <p><a href="${T.lab.full}">${tr("Open the full lab", "Poori lab kholo")}</a></p>`) : ""}
    ${part(tr("Exam check", "Exam check"), T.quiz.map((q, n) => `<div class="quiz" data-q="${n}"><p><b>${n + 1}. ${q[0]}</b></p>
      <div class="row">${q[1].map((o, m) => `<button data-m="${m}">${o}</button>`).join("")}</div><p class="why" aria-live="polite"></p></div>`).join("") + `<p id="score"></p>`)}
    ${part(tr("Revision card", "Revision card"), `<div class="scroll"><table>${T.card.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join("")}</table></div>`)}`;

  document.querySelectorAll("figure[data-lesson]").forEach(teacher);
  document.querySelectorAll("figure[data-widget]").forEach(box => { const [kind, arg] = D.widgets[+box.dataset.widget]; WIDGETS[kind](box, arg); });
  document.querySelectorAll(".nextstep").forEach(b => b.onclick = () => {
    const hidden = b.parentElement.querySelectorAll("li[hidden]");
    hidden[0].hidden = false;
    if (hidden.length === 1) b.remove();
  });

  const paint = () => {
    const v = progress.topic(TOPIC_ID, T.lessons, T.quiz.length);
    document.getElementById("topicprog").innerHTML = meter(v, v >= 1 ? tr("Topic done", "Topic poora") : tr(`${Math.round(v * 100)}% of this topic done`, `Topic ${Math.round(v * 100)}% hua`));
  };
  addEventListener("progress", paint);
  paint();
  const order = Object.keys(TOPICS).map((k, n) => [k, n, +TOPICS[k].ncert.match(/Class (\d+)/)[1], +TOPICS[k].ncert.match(/Unit (\d+)/)[1]])
    .sort((a, b) => a[2] - b[2] || a[3] - b[3] || a[1] - b[1]).map(x => x[0]);
  pager(order.map(k => [`topic.html?t=${k}`, TOPICS[k].title]), order.indexOf(TOPIC_ID));

  const got = new Map();
  document.querySelectorAll(".quiz[data-q]").forEach(box => {   // not the worked examples
    const [, options, right, why, lesson, line] = T.quiz[+box.dataset.q];
    box.querySelectorAll("[data-m]").forEach(b => b.onclick = () => {
      const ok = +b.dataset.m === right, out = box.querySelector(".why");
      box.querySelectorAll("[data-m]").forEach(o => o.setAttribute("aria-pressed", o === b));
      out.textContent = (ok ? tr("Correct. ", "Sahi. ") : tr(`No. Answer: ${options[right]}. `, `Nahi. Sahi jawab: ${options[right]}. `)) + why + " ";
      if (!ok) {
        const see = document.createElement("button"); see.textContent = tr("See it in the animation", "Animation mein dekho");
        see.onclick = () => showLine(lesson, line); out.append(see);
      }
      if (!got.has(box)) got.set(box, ok);
      progress.quiz(TOPIC_ID, got.size);               // only the first try counts
      document.getElementById("score").textContent = tr("Right first time", "Pehli koshish mein sahi") + `: ${[...got.values()].filter(Boolean).length} / ${got.size}`;
    });
  });

  if (T.lab) miniLab(T, CHAPTER);
}

// the small mixing bench inside a topic; needs #mc #mr #mheat #minimol #mout on the page
function miniLab(T, CHAPTER) {
  const $ = id => document.getElementById(id), view = stage($("minimol"));
  let cur = T.lab.compounds[0], rid = null, hot = false, timer;
  const button = (box, id, label, fn) => { const b = document.createElement("button"); b.dataset.id = id; b.textContent = label; b.onclick = fn; box.append(b); };
  T.lab.compounds.forEach(id => button($("mc"), id, labText(CHAPTER.compounds[id].name), () => { cur = id; run(); }));
  T.lab.reagents.forEach(id => button($("mr"), id, labText(CHAPTER.reagents.find(r => r.id === id).n), () => { rid = id; run(); }));
  $("mheat").onclick = () => { hot = !hot; run(); };
  function run() {
    clearTimeout(timer);
    for (const [box, key] of [[$("mc"), cur], [$("mr"), rid]]) box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === key));
    $("mheat").setAttribute("aria-pressed", hot);
    const c = CHAPTER.compounds[cur], g = CHAPTER.reagents.find(x => x.id === rid), r = g ? g.run(cur, hot) : {};
    view.fit(r.after ? [c.mol, r.after] : [c.mol]);
    view.draw(c.mol);
    if (!g) return;
    timer = setTimeout(() => r.after ? view.morph(r.after) : r.s === "no" ? view.bounce() : null, 500);
    const made = r.made || products(r.eq);
    const list = made.map(([f, n]) => `${labText(f)} (${labText(n)})`).join(", ");
    $("mout").innerHTML = `<p class="board">${labText(r.eq) || tr("A condition is needed", "Condition chahiye")}</p><p><b>${tr("You will see", "Dikhega")}:</b> ${labText(r.see)}</p><p><b>${tr("Why", "Kyun")}:</b> ${r.why.map(labText).join(" ")}</p>` +
      (made.length ? `<p><b>${tr("Formed", "Bana")}:</b> ${list}</p>` : "") + (r.alt ? `<p><b>${tr("What would react", "Phir kisse hoga")}:</b> ${labText(r.alt)}</p>` : "");
  }
  run();
}
