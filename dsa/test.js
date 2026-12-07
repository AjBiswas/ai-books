// node dsa/test.js : every lesson is complete, every frame is drawable, every code sample runs in Python.
const assert = require("assert");
const { execFileSync } = require("child_process");
global.DSA = require("./engine.js");
["l1-basics", "l2-sorting", "l3-linear", "l4-trees", "l5-graphs", "l6-dp"].forEach((f) => require("./" + f + ".js"));
require("./en.js");
// Hinglish words that must not survive into the English text ("a", "se"-like short words are checked as whole words)
const HINGLISH = /\b(hai|hain|nahi|aur|mein|gaya|wala|se|ko|ka|ki|ke|par|kya|ab|karo|jao|sabse|pehle|dhundh\w*)\b/i;
const missing = new Set();

const ids = new Set();
let total = 0;
function check(l, input) {
  const frames = l.run(input);
  assert(frames.length > 0, l.id + ": no animation");
  const tags = new Set(DSA.codeLines(l.code).flatMap((c) => c.tags));
  frames.forEach((f, i) => {
    const where = l.id + " frame " + i;
    assert(f.say && !/undefined|NaN|null/.test(f.say), where + " text: " + f.say);
    assert(!f.tag || tags.has(f.tag), where + ": no code line #@" + f.tag);
    const nodes = new Set();
    f.n.forEach((n) => {
      assert([n.x, n.y, n.w, n.h].every(Number.isFinite), where + " position " + n.id);
      assert(!nodes.has(n.id), where + " duplicate node " + n.id);
      assert(n.v !== undefined, where + " empty value " + n.id);
      nodes.add(n.id);
    });
    f.e.forEach((e) => assert(nodes.has(e.a) && nodes.has(e.b), where + " edge " + e.id));
    f.t.forEach((t) => assert(Number.isFinite(t.x + t.y) && !/undefined|NaN/.test(t.v), where + " label " + t.v));
  });
  frames.forEach((f) => {
    const e = DSA.sayEn(l.id, f.say);
    if (e === null || HINGLISH.test(e)) missing.add(l.id + " | " + f.say);
    [...f.t.map((x) => x.v), ...f.n.flatMap((x) => [x.v, x.sub])].forEach((v) => {
      const shown = DSA.label(v);
      if (typeof shown === "string" && HINGLISH.test(shown)) missing.add(l.id + " label | " + shown);
    });
  });
  total += frames.length;
  return frames;
}

for (const l of DSA.lessons) {
  assert(!ids.has(l.id), "duplicate id " + l.id);
  ids.add(l.id);
  for (const key of ["part", "title", "story", "points", "code", "speed", "trap", "quiz", "run"]) assert(l[key], l.id + " missing " + key);
  assert.strictEqual(l.quiz[1].length, 3, l.id + " quiz");
  assert(check(l, l.input).length > 1, l.id + ": default input does not animate");
  if (l.input) {
    // the smallest, largest-value and repeated inputs the form accepts must not crash
    [[l.input[0]], [1], [999], [3, 3, 3, 3], [9, 8, 7, 6, 5, 4], [-5, -1, -9, -2]]
      .filter((a) => a.length <= (l.max || 10) && (!l.check || l.check(a)))
      .forEach((a) => check(l, a));
  }
  try {
    execFileSync("python", ["-c", DSA.codeLines(l.code).map((c) => c.text).join("\n")], { encoding: "utf8", stdio: "pipe" });
  } catch (e) {
    assert.fail(l.id + " python: " + e.stderr);
  }
}

for (const l of DSA.lessons) {
  const e = DSA.en.lessons[l.id];
  assert(e && e.title && e.story && e.points.length === l.points.length && e.speed && e.trap && e.quiz[1].length === 3, l.id + ": English text incomplete");
  DSA.codeLines(l.code).forEach((c) => { if (c.text.includes("#") && HINGLISH.test(DSA.codeEn(c.text).split("#")[1])) missing.add(l.id + " comment | " + c.text.split("#")[1]); });
}
assert.strictEqual(missing.size, 0, "no English for:\n" + [...missing].slice(0, 60).join("\n"));

// practice and extra quiz: two of each per lesson, three different options, no blank text
const MORE = require("./more.js");
assert.deepStrictEqual(Object.keys(MORE).sort(), [...ids].sort(), "more.js ids");
for (const [id, m] of Object.entries(MORE)) {
  assert(m.practice.length === 2 && m.practice.every((p) => p.length === 4 && p.every(Boolean)), id + " practice");
  assert.strictEqual(m.quiz.length, 2, id + " extra quiz");
  for (const [en, hi, o] of m.quiz) {
    assert(en && hi && o.length === 3, id + " quiz shape");
    assert.strictEqual(new Set(o.map(String)).size, 3, id + " repeated option: " + en);
  }
  const english = [...m.practice.flatMap((p) => [p[0], p[2]]), ...m.quiz.flatMap((q) => [q[0], ...q[2].map((o) => [o].flat()[0])])];
  english.forEach((s) => assert(!HINGLISH.test(s.replace(/"[^"]*"/g, "")), id + " Hinglish in English: " + s));
}

// the animations must reach the right answers
const last = (id, input) => { const l = DSA.lessons.find((x) => x.id === id); const f = l.run(input || l.input); return f[f.length - 1]; };
for (const id of ["bubble", "selection", "insertion", "quick"]) assert.match(last(id, [5, 2, 8, 1, 9, 3]).say, /1, 2, 3, 5, 8, 9/, id);
assert.match(last("kadane").say, /: 6$/);
assert.match(last("coin", [11]).say, /: 2 sikke/);
assert.match(last("knapsack").say, /: 6$/);
assert.match(last("lcs").say, /: 3$/);
assert.match(last("lis").say, /: 3$/);
assert.match(last("kmp").say, /index 5/);
assert.deepStrictEqual(DSA.parseNums("1, 2 3"), [1, 2, 3]);
assert.strictEqual(DSA.parseNums("1, x"), null);

console.log("OK:", DSA.lessons.length, "lessons,", total, "frames checked");
