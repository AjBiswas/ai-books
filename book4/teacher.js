// "Teacher mode": every line is spoken while the board animates it.
// beat = { t: line shown, hi: same line in Devanagari for the voice, m: molecule, a: electron arrows, b: written on the board }
let activeLesson = null;

function teacher(box) {
  const L = LESSONS[box.dataset.lesson];
  box.innerHTML = `<figcaption><b>${L.title}</b></figcaption>
    <svg viewBox="0 0 520 300" role="img" aria-label="${L.title}"></svg>
    <p class="board"></p>
    <p class="said" aria-live="polite"></p>
    <div class="row"><button class="play"></button><button class="back">${tr("Back", "Peeche")}</button><button class="fwd">${tr("Next", "Aage")}</button>
      <button class="voice" aria-pressed="true">${tr("Voice", "Awaaz")}</button><button class="slow" aria-pressed="false">${tr("Slower", "Dheere")}</button><span></span></div>
    <div class="predict"></div>
    <ol class="lines">${L.beats.map((x, i) => `<li><button data-i="${i}">${x.t}</button></li>`).join("")}</ol>`;
  const $ = s => box.querySelector(s), svg = $("svg"), view = stage(svg);
  let i = 0, playing = false, voice = true, slow = false, timers = [], run = 0, waiting = false;
  const answered = new Set();

  const clear = () => { run++; waiting = false; timers.forEach(clearTimeout); timers = []; window.speechSynthesis?.cancel(); };
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function paint(moved) {
    const x = L.beats[i];
    const picture = typeof PICS !== "undefined" && PICS[box.dataset.lesson]?.[i];
    if (picture) { svg.setAttribute("viewBox", "0 0 520 300"); svg.innerHTML = picture; }
    else {
      view.fit(L.beats.map(y => y.m));              // one scale for the whole lesson
      svg.querySelector(".arrows")?.remove();
      if (moved && svg.querySelector(".atoms")) view.morph(x.m); else view.draw(x.m);
      if (x.a) later(() => view.arrows(x.m, x.a), moved ? 1300 : 250);
    }
    $(".board").textContent = x.b || "";
    $(".said").textContent = x.t;
    $("span").textContent = `${i + 1} / ${L.beats.length}`;
    $(".play").textContent = playing ? tr("Pause", "Ruko") : i ? tr("Resume", "Chalu karo") : tr("Teach me", "Samjhao");
    $(".back").disabled = i === 0;
    $(".fwd").disabled = i === L.beats.length - 1;
    box.querySelectorAll(".lines button").forEach(b => b.setAttribute("aria-current", +b.dataset.i === i));
    const list = $(".lines"), cur = list.querySelector('[aria-current="true"]');
    if (cur) list.scrollTop = cur.parentElement.offsetTop - list.offsetTop - 40;
    ask(x);
    if (i === L.beats.length - 1 && typeof progress !== "undefined") progress.lesson(box.dataset.lesson);
  }

  function ask(x) {
    const p = $(".predict");
    p.innerHTML = "";
    if (!x.q) return;
    const [question, options, right, why] = x.q;
    p.innerHTML = `<p><b>${tr("Predict first:", "Pehle andaza lagao:")}</b> ${question}</p><div class="row">${options.map((o, n) => `<button data-n="${n}">${o}</button>`).join("")}</div><p class="why" aria-live="polite"></p>`;
    p.querySelectorAll("button").forEach(b => b.onclick = () => {
      const ok = +b.dataset.n === right;
      p.querySelector(".why").textContent = (ok ? tr("Correct. ", "Sahi. ") : tr(`No. Answer: ${options[right]}. `, `Nahi. Sahi jawab: ${options[right]}. `)) + why;
      p.querySelectorAll("button").forEach(o => o.setAttribute("aria-pressed", o === b));
      answered.add(i);
      if (waiting) { waiting = false; later(() => go(i + 1), 4200); }
    });
  }

  // speak the line, then move on when the voice is done
  function say() {
    const x = L.beats[i], mine = run, rate = slow ? 0.75 : 0.95;
    const next = () => {
      if (mine !== run || !playing) return;
      if (L.beats[i].q && !answered.has(i)) { waiting = true; return; }
      if (i === L.beats.length - 1) { playing = false; $(".play").textContent = tr("Replay", "Dobara"); return; }
      later(() => go(i + 1), 700);
    };
    const reading = (2200 + x.t.length * 65) / rate;      // time to read it silently
    if (!voice || !window.speechSynthesis) return later(next, reading);
    const voices = speechSynthesis.getVoices(), lang = v => v.lang.replace("_", "-");
    const hi = LANG === "hi" && x.hi && voices.find(v => lang(v).startsWith("hi"));
    const u = new SpeechSynthesisUtterance(hi ? x.hi : x.t);
    u.voice = hi || voices.find(v => lang(v) === "en-IN") || voices.find(v => lang(v).startsWith("en")) || null;
    u.lang = u.voice ? u.voice.lang : "en-IN";
    u.rate = rate;
    let done = false;
    u.onend = u.onerror = () => { if (!done) { done = true; next(); } };
    speechSynthesis.speak(u);
    later(() => { if (!done && !speechSynthesis.speaking) { done = true; later(next, reading); } }, 1500);   // no voice installed
  }

  function go(to) {
    const moved = to === i + 1;
    clear(); i = to; paint(moved);
    if (playing) say();
  }
  function stop() { playing = false; clear(); paint(false); }

  $(".play").onclick = () => {
    if (playing) return stop();
    if (activeLesson && activeLesson !== stop) activeLesson();
    activeLesson = stop;
    playing = true;
    if (i === L.beats.length - 1) i = 0;
    go(i);
  };
  $(".back").onclick = () => go(i - 1);
  $(".fwd").onclick = () => go(i + 1);
  $(".voice").onclick = e => { voice = !voice; e.target.setAttribute("aria-pressed", voice); if (playing) go(i); };
  $(".slow").onclick = e => { slow = !slow; e.target.setAttribute("aria-pressed", slow); if (playing) go(i); };
  box.querySelectorAll(".lines button").forEach(b => b.onclick = () => go(+b.dataset.i));
  paint(false);
}
// jump to a line from outside (quiz "dekho" button)
function showLine(key, line) {
  const box = document.querySelector(`figure[data-lesson="${key}"]`);
  box.querySelector(`.lines button[data-i="${line}"]`).click();
  box.scrollIntoView({ behavior: "smooth" });
}
document.querySelectorAll("figure[data-lesson]").forEach(teacher);
addEventListener("pagehide", () => window.speechSynthesis?.cancel());
