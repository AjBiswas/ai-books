// node book4/test.js — every compound x reagent x heat in every lab chapter must give a complete, atom-balanced answer.
const fs = require("fs"), assert = require("assert");
const read = f => fs.readFileSync(__dirname + "/" + f, "utf8");

const sub = "₀₁₂₃₄₅₆₇₈₉";
function atoms(formula) {
  const s = formula.replace(/[₀-₉]/g, d => sub.indexOf(d)).replace(/\[/g, "(").replace(/\]/g, ")");
  const stack = [{}];
  for (const [, el, n, open, close, m] of s.matchAll(/([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)/g)) {
    if (open) stack.push({});
    else if (close) { const g = stack.pop(); for (const e in g) stack.at(-1)[e] = (stack.at(-1)[e] || 0) + g[e] * (+m || 1); }
    else stack.at(-1)[el] = (stack.at(-1)[el] || 0) + (+n || 1);
  }
  return stack[0];
}
function side(text) {
  const total = {};
  for (let term of text.split(" + ")) {
    term = term.replace(/↓|↑|\[([OH])\]/g, "$1").trim();
    const [, k, f] = term.match(/^(\d*)(.*)$/);
    for (const [e, n] of Object.entries(atoms(f))) total[e] = (total[e] || 0) + n * (+k || 1);
  }
  return total;
}

const EN = new Function("const LANG='en';" + read("en-lab.js") + ";return EN_LAB")();
const hinglish = /(hai|hain|nahi|aur|mein|kya|kyun|karo|karta|banta|bante|wala|wale|bhi|sirf|phir|chahiye|dono|zyada|sabse|pehle|jata|jati|mukhya|garam|peela|safed|laal|tootta|judta|banao|banega|nikalta|wapas|halka)/i;

for (const file of fs.readdirSync(__dirname).filter(f => /^ch-.*\.js$/.test(f))) {
  const { CHAPTER, products } = new Function(read("core.js") + read(file) + ";return {CHAPTER,products}")();
  let runs = 0, balanced = 0; const bad = [];
  for (const [cid, c] of Object.entries(CHAPTER.compounds)) for (const g of CHAPTER.reagents) for (const hot of [false, true]) {
    const id = `${c.name} + ${g.n} heat=${hot}`;
    try {
      const r = g.run(cid, hot); runs++;
      assert(["yes", "no", "cond", "mix"].includes(r.s), "status");
      assert(g.need && (r.cond || g.cond) && r.why.length && r.see, "missing text");
      assert(!/undefined|\bNaN\b|\[object/.test([r.eq, r.see, r.why, r.alt, r.bond, r.exam].join(" ")), "bad text");
      if (r.s === "no") assert(r.why.length >= 2 && r.alt, "needs full reason and an alternative");
      assert(!(hot && r.s === "cond"), "heat on but still asks for condition");
      for (const text of [r.eq, r.see, r.alt, r.bond, r.exam, r.cond, g.need, g.cond, g.n, ...r.why, ...(r.made || products(r.eq)).flat()])
        if (typeof text === "string") assert(!hinglish.test(EN[text] ?? text), "English mode would show Hinglish: " + (EN[text] ?? text));
      if (r.s === "yes") {
        assert(r.after && r.bond, "needs animation and bond answer");
        for (const [p, q] of r.after.B) assert(r.after.A[p] && r.after.A[q], "bond to missing atom");
        for (const [f, name] of r.made || products(r.eq)) assert(name, "no name for " + f);
        const [left, right] = r.eq.split(" → ");
        assert.deepStrictEqual(side(left), side(right), r.eq);
        balanced++;
      }
    } catch (e) { bad.push(id + ": " + e.message.split("\n")[0] + (e.actual ? " " + JSON.stringify([e.actual, e.expected]) : "")); }
  }
  const unique = [...new Set(bad.map(b => b.replace(/ heat=\w+/, "")))];
  console.log(`${file}: ${runs} runs, ${balanced} equations balanced, ${unique.length} problems`);
  unique.slice(0, 30).forEach(b => console.log("  " + b));
  if (bad.length) process.exitCode = 1;
}
