// Holds the English text and swaps it into LESSONS / TOPICS when the reader picks English.
// lesson: [title, [line per beat], {beat: board}, {beat: [question, options or null, why]}]
// topic:  [title, [hook, answer], [[question, options or null, why]], [[card key, card value]]]
const EN_LESSONS = {}, EN_TOPICS = {};

function applyEnglish() {
  for (const [key, [title, lines, boards = {}, asks = {}]] of Object.entries(EN_LESSONS)) {
    const L = LESSONS[key];
    if (!L) continue;
    L.title = title;
    L.beats.forEach((b, i) => {
      b.t = lines[i];
      if (boards[i]) b.b = boards[i];
      if (b.q) { const [q, options, why] = asks[i]; b.q = [q, options || b.q[1], b.q[2], why]; }
    });
  }
  for (const [id, [title, hook, quiz, card]] of Object.entries(EN_TOPICS)) {
    const T = typeof TOPICS !== "undefined" && TOPICS[id];
    if (!T) continue;
    T.title = title; T.hook = hook; T.card = card;
    T.quiz = T.quiz.map((old, n) => { const [q, options, why] = quiz[n]; return [q, options || old[1], old[2], why, old[4], old[5]]; });
  }
}
