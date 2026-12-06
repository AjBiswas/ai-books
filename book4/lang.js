// Language and theme, shared with the other books on the site (same localStorage keys).
const PREF = { lang: "harness-book-lang", theme: "harness-book-theme" };
const readPref = k => { try { return localStorage.getItem(k); } catch { return null; } };
const savePref = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const LANG = readPref(PREF.lang) === "hi" ? "hi" : "en";              // English is the default, as in the other books
const tr = (en, hi) => LANG === "hi" ? hi : en;
{
  const root = document.documentElement;
  root.setAttribute("data-lang", LANG);
  root.setAttribute("lang", LANG === "hi" ? "hi-Latn" : "en");
  root.setAttribute("data-theme", readPref(PREF.theme) || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
}
addEventListener("DOMContentLoaded", () => {
  const bar = document.createElement("div");
  bar.className = "topbar";
  bar.innerHTML = `<div class="langtog" role="group" aria-label="Language">
      <button type="button" data-setlang="en" aria-pressed="${LANG === "en"}">English</button>
      <button type="button" data-setlang="hi" aria-pressed="${LANG === "hi"}">Hinglish</button></div>
    <button type="button" id="themebtn">${tr("Light / dark", "Light / dark")}</button>`;
  document.body.prepend(bar);
  bar.querySelectorAll("[data-setlang]").forEach(b => b.onclick = () => { savePref(PREF.lang, b.dataset.setlang); location.reload(); });
  bar.querySelector("#themebtn").onclick = () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    savePref(PREF.theme, next);
  };
  // pages that are not translated yet say so instead of silently showing Hinglish
  if (LANG === "en" && document.body.dataset.only === "hi")
    bar.insertAdjacentHTML("afterend", `<p class="notice">This page is available only in Hinglish for now. The topic lessons are in English.</p>`);
});
