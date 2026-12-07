// Ask AI box of the chemistry chapters (single-file site). Outside the per-language factory.
{
// Ask AI. Nothing is sent until the student taps a button.
const AI_URL = { chatgpt: "https://chatgpt.com/?q=", claude: "https://claude.ai/new?q=", perplexity: "https://www.perplexity.ai/search?q=", gemini: "https://gemini.google.com/app" };
const prompt = box => {
  const hi = window.Book && window.Book.lang() === "hi", doubt = box.querySelector("textarea").value.trim().slice(0, 1500);
  return `I am a Class 11-12 student preparing for board, JEE and NEET exams. Subject: organic chemistry. Chapter: ${box.dataset.topic}. ` +
    `Explain in simple ${hi ? "Hinglish (Hindi written in English letters)" : "English"}, step by step, with the mechanism and one example, then ask me one question to check that I understood. ` +
    (box.dataset.about ? `My question is about this: ${box.dataset.about} ` : "") +
    (doubt ? `My doubt: ${doubt}` : box.dataset.about ? "Explain it from the basics." : "Explain this chapter from the basics.");
};
const says = (box, en, hi) => { box.querySelector(".askstate").textContent = window.Book && window.Book.lang() === "hi" ? hi : en; };
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest(".askthis, [data-ai]");
  if (!b) return;
  if (b.classList.contains("askthis")) {
    // the AI choices open right under the button, so the student does not lose their place
    const row = b.closest(".row"), open = row.nextElementSibling;
    if (open && open.classList.contains("inline")) { open.remove(); return; }     // second tap closes it
    document.querySelectorAll("#app .askai.inline").forEach(x => x.remove());
    const li = b.closest("li"), solve = b.closest(".solve");
    let text = li ? li.querySelector(".point").innerText : "";
    if (!li && !solve) {                                  // a reference page: the heading and the line above the button
      let head = row.previousElementSibling, near = [];
      while (head && head.tagName !== "H2") { near.unshift(head.innerText); head = head.previousElementSibling; }
      text = [head ? head.innerText : "", ...near].join(" ");
    }
    if (solve) {                                          // a previous year question: send the question and its options
      const attempt = solve.previousElementSibling;
      text = attempt.previousElementSibling.innerText + " " + [...attempt.querySelectorAll(".opt")].map(o => o.innerText).join(" ");
    }
    const panel = document.querySelector("#app .askai:not(.inline)").cloneNode(true);
    panel.classList.add("inline");
    panel.dataset.about = text.trim().slice(0, 1500);
    panel.querySelector("h2").remove();
    const hi = window.Book && window.Book.lang() === "hi", label = panel.querySelector("label"), area = panel.querySelector("textarea");
    area.value = ""; area.rows = 2;
    label.textContent = hi ? "Apna doubt likho (zaroori nahi), phir app chuno." : "Write your doubt (optional), then choose an app.";
    label.append(area);
    panel.querySelector(".askstate").textContent = "";
    row.after(panel);
    panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    return;
  }
  const box = b.closest(".askai"), ai = b.dataset.ai, text = prompt(box);
  if (ai === "share") { navigator.share({ text }).catch(() => {}); return; }
  const copied = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
  copied.then(() => {
    if (ai === "gemini") says(box, "Your question is copied. Paste it into Gemini and send.", "Sawaal copy ho gaya. Gemini mein paste karke bhejo.");
    else says(box, "Opening. If the question is not filled in, paste it: it is copied.", "Khul raha hai. Sawaal bhara na ho to paste karo: copy ho chuka hai.");
  }, () => {
    box.querySelector("textarea").value = text;
    box.querySelector("textarea").select();
    says(box, "Copy the text in the box and paste it into the app.", "Box ka text copy karke app mein paste karo.");
  });
  window.open(ai === "gemini" ? AI_URL.gemini : AI_URL[ai] + encodeURIComponent(text), "_blank", "noopener");
});
// the phone's share sheet lists the AI apps installed on it
new MutationObserver(() => {
  if (navigator.share && matchMedia("(pointer: coarse)").matches)
    document.querySelectorAll('#app [data-ai="share"][hidden]').forEach(b => { b.hidden = false; });
}).observe(document.documentElement, { childList: true, subtree: true });
}
