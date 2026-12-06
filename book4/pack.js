// Compact way for a unit file to add lessons and topics.
// line = [shown text, Devanagari for the voice, molecule, board, arrows?, predict?]   predict = [question, options, right, why]
function addLesson(key, title, lines) {
  LESSONS[key] = { title, beats: lines.map(([t, hi, m, b, a, q]) => ({ t, hi, m, b, a, q })) };
}
// quiz = [question, options, right, why, lesson, line]
function addTopic(id, unit, read, title, hook, lessons, quiz, card, lab) {
  TOPICS[id] = { ncert: unit, read, title, hook, lessons, quiz, card, lab };
}
// a straight chain: row("CH₃ CH₂ OH") or row("CH₂ CH₂", "=") ; bonds default to single
function row(labels, kinds = "", y = 1.4, prefix = "a", x0 = 0, gap = 1.2) {
  const L = labels.split(" ");
  return mol(L.map((l, i) => `${prefix}${i}:${l}@${x0 + i * gap},${y}`).join(" "),
    L.slice(1).map((_, i) => `${prefix}${i}${kinds[i] || "-"}${prefix}${i + 1}`).join(" "));
}
// separate pieces side by side, no bonds
const apart = (labels, gap = 1.6) => mol(labels.split(" ").map((l, i) => `p${i}:${l}@${i * gap},1.4`).join(" "));
// benzene ring with groups at 1 (right), 2 (top), 4 (left), 3 (bottom)
function arom(g1, g2, g4, g3) {
  const at = [[g1, "g1", 3.3, 1.5], [g2, "g2", 1.8, 0], [g4, "g4", .3, 1.5], [g3, "g3", 1.8, 3]].filter(x => x[0]);
  return mol("r:ring@1.8,1.5 " + at.map(([l, id, x, y]) => `${id}:${l}@${x},${y}`).join(" "), at.map(x => "r-" + x[1]).join(" "));
}
