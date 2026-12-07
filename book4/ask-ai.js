// Ask AI box of the chemistry chapters (single-file site). Outside the per-language factory.
{
// Ask AI. Nothing is sent until the student taps a button.
const AI_URL = { chatgpt: "https://chatgpt.com/?q=", claude: "https://claude.ai/new?q=", perplexity: "https://www.perplexity.ai/search?q=", gemini: "https://gemini.google.com/app" };
const prompt = box => {
  const hi = window.Book && window.Book.lang() === "hi", doubt = box.querySelector("textarea").value.trim().slice(0, 1500);
  return `I am a Class 11-12 student preparing for board, JEE and NEET exams. Subject: organic chemistry. Chapter: ${box.dataset.topic}. ` +
    `Explain in simple ${hi ? "Hinglish (Hindi written in English letters)" : "English"}, step by step, with the mechanism and one example, then ask me one question to check that I understood. ` +
    (doubt ? `My doubt: ${doubt}` : "Explain this chapter from the basics.");
};
const says = (box, en, hi) => { box.querySelector(".askstate").textContent = window.Book && window.Book.lang() === "hi" ? hi : en; };
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest(".askthis, [data-ai]");
  if (!b) return;
  const box = document.querySelector("#app .askai");
  if (b.classList.contains("askthis")) {
    const li = b.closest("li"), solve = b.closest(".solve");
    let text = li ? li.querySelector(".point").innerText : "";
    if (solve) {                                          // a previous year question: send the question and its options
      const attempt = solve.previousElementSibling;
      text = attempt.previousElementSibling.innerText + " " + [...attempt.querySelectorAll(".opt")].map(o => o.innerText).join(" ");
    }
    box.querySelector("textarea").value = text.trim();
    box.scrollIntoView({ behavior: "smooth" });
    says(box, "Added below. Add your own doubt if you like, then choose an app.", "Neeche daal diya. Chaho to apna doubt jodo, phir app chuno.");
    return;
  }
  const ai = b.dataset.ai, text = prompt(box);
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
  const b = document.querySelector('#app [data-ai="share"][hidden]');
  if (b && navigator.share && matchMedia("(pointer: coarse)").matches) b.hidden = false;
}).observe(document.documentElement, { childList: true, subtree: true });
}
