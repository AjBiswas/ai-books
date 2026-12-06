// Reading progress (saved in this browser) and previous / next links. Load after lang.js.
const PROG_KEY = "chemlab-progress";
const progress = (() => {
  let data = { lessons: {}, quiz: {}, notes: {} };
  try { data = { ...data, ...JSON.parse(localStorage.getItem(PROG_KEY)) }; } catch {}
  const save = () => { try { localStorage.setItem(PROG_KEY, JSON.stringify(data)); } catch {} };
  return {
    data,
    lesson(key) { if (!data.lessons[key]) { data.lessons[key] = 1; save(); dispatchEvent(new Event("progress")); } },
    quiz(topic, answered) { if ((data.quiz[topic] || 0) < answered) { data.quiz[topic] = answered; save(); dispatchEvent(new Event("progress")); } },
    note(page, pct) { if ((data.notes[page] || 0) < pct) { data.notes[page] = pct; save(); } },
    // 0..1 for a topic: watched lessons and answered questions count equally
    topic(id, lessons, quizCount) {
      const done = lessons.filter(k => data.lessons[k]).length + Math.min(data.quiz[id] || 0, quizCount);
      return done / (lessons.length + quizCount);
    }
  };
})();

const meter = (value, label) => `<span class="meter"><span style="width:${Math.round(value * 100)}%"></span></span><small>${label}</small>`;

// previous / next: list = [[href, title]], index of the current page
function pager(list, at) {
  const link = (item, word) => item ? `<a href="${item[0]}"><small>${word}</small>${item[1]}</a>` : "<span></span>";
  const nav = document.createElement("nav");
  nav.className = "pager";
  nav.innerHTML = link(list[at - 1], tr("Previous", "Pichhla")) + link(list[at + 1], tr("Next", "Agla"));
  document.querySelector("main").append(nav);
}

const UNIT_PAGES = [["basics", "Basic principles", "Basic principles"], ["hydrocarbons", "Hydrocarbons", "Hydrocarbons"], ["haloalkanes", "Haloalkanes and haloarenes", "Haloalkanes aur Haloarenes"],
  ["alcohols", "Alcohols, phenols and ethers", "Alcohols, Phenols aur Ethers"], ["carbonyl", "Aldehydes, ketones and acids", "Aldehydes, Ketones aur Acids"],
  ["amines", "Amines", "Amines"], ["biomolecules", "Biomolecules", "Biomolecules"]];

addEventListener("DOMContentLoaded", () => {
  // a thin bar at the top shows how far down the page the reader is
  const bar = document.createElement("div");
  bar.id = "scrollbar";
  document.body.prepend(bar);
  const page = location.pathname.split("/").pop() || "index.html";
  const onScroll = () => {
    const room = document.documentElement.scrollHeight - innerHeight;
    const pct = room > 0 ? Math.min(1, scrollY / room) : 0;
    bar.style.width = pct * 100 + "%";
    if (page.startsWith("read-")) progress.note(page, Math.round(pct * 100));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const notes = page.match(/^read-(\w+)\.html$/), lab = page.match(/^ch-(\w+)\.html$/);
  if (notes) pager(UNIT_PAGES.map(([k, en, hi]) => [`read-${k}.html`, tr(en, hi)]), UNIT_PAGES.findIndex(u => u[0] === notes[1]));
  if (lab) {
    const labs = UNIT_PAGES.slice(1);
    pager(labs.map(([k, en, hi]) => [`ch-${k}.html`, tr(en, hi)]), labs.findIndex(u => u[0] === lab[1]));
  }

  // contents page: how much of each topic and each unit's notes is done
  const cards = document.querySelectorAll("[data-topic]");
  if (cards.length) {
    const paint = () => {
      let total = 0, full = 0;
      cards.forEach(c => {
        const v = progress.topic(c.dataset.topic, c.dataset.lessons.split(","), +c.dataset.quiz);
        total += v; if (v >= 1) full++;
        c.querySelector(".state").innerHTML = meter(v, v >= 1 ? tr("Done", "Ho gaya") : v > 0 ? `${Math.round(v * 100)}%` : tr("Not started", "Shuru nahi kiya"));
      });
      document.getElementById("overall").innerHTML = meter(total / cards.length, tr(`Your progress: ${full} of ${cards.length} topics done`, `Aapki progress: ${cards.length} mein se ${full} topics poore`));
      document.querySelectorAll("[data-note]").forEach(a => {
        const pct = progress.data.notes[a.dataset.note];
        if (pct) a.insertAdjacentHTML("afterend", `<small class="readpct">${pct}% ${tr("read", "padha")}</small>`);
      });
    };
    paint();
    // search over titles in both languages and the lesson keys
    document.getElementById("find")?.addEventListener("input", e => {
      const q = e.target.value.trim().toLowerCase();
      cards.forEach(c => c.closest("li").hidden = !!q && !(c.querySelector("h3").textContent + " " + c.dataset.topic + " " + c.dataset.lessons).toLowerCase().includes(q));
      document.querySelectorAll("ul.cards").forEach(u => { if (!u.querySelector("[data-topic]")) return; const empty = ![...u.children].some(li => !li.hidden); u.hidden = u.previousElementSibling.hidden = empty; });
    });
  }
});
