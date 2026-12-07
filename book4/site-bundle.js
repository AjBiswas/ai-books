/* Made by book4/make_site.js */
window.Chem = (function () {
const made = {};
function make(LANG) {
const tr = (en, hi) => LANG === "hi" ? hi : en;
// Shared chemistry helpers: no DOM here, so test.js can load it in node.

// molecule: mol("a:CH₃@0,1 b:CH₂@1,1 o:OH@2,1", "a-b b-o")   bonds: - single, = double, # triple
// a label "ring" draws a benzene ring.
function mol(atoms, bonds = "") {
  const A = {};
  for (const t of atoms.trim().split(/\s+/)) {
    const [, id, label, x, y] = t.match(/^([^:]+):(.+)@(-?[\d.]+),(-?[\d.]+)$/);
    A[id] = [label, +x, +y];
  }
  const B = bonds.trim().split(/\s+/).filter(Boolean).map(t => {
    const [, p, o, q] = t.match(/^([^-=#]+)([-=#])([^-=#]+)$/);
    return [p, q, "-=#".indexOf(o) + 1];
  });
  return { A, B };
}

// result builders. a = reaction family (used for the "which bond" answer)
const yes = (eq, see, why, after, extra = {}) => ({ s: "yes", eq, see, why: [].concat(why), after, ...extra });
const no = (why, alt, see = "Koi badlav nahi.") => ({ s: "no", eq: "No reaction", see, why, alt });
const wait = (why, see = "Abhi kuch nahi dikh raha.") => ({ s: "cond", eq: "", see, why: [].concat(why) });

const NAMES = {
  "H₂": "Hydrogen gas", "H₂O": "Water (paani)", "O₂": "Oxygen gas", "N₂": "Nitrogen gas", "CO₂": "Carbon dioxide", "CO": "Carbon monoxide",
  "SO₂": "Sulphur dioxide", "NH₃": "Ammonia", "HCl": "Hydrogen chloride", "HBr": "Hydrogen bromide", "HI": "Hydrogen iodide",
  "NaCl": "Sodium chloride", "NaBr": "Sodium bromide", "NaI": "Sodium iodide", "KCl": "Potassium chloride", "KBr": "Potassium bromide",
  "I₂": "Iodine", "POCl₃": "Phosphoryl chloride (phosphorus oxychloride)", "H₃PO₃": "Phosphorous acid", "CH₄": "Methane"
};

// every term on the right of the arrow, with its name
function products(eq) {
  if (!eq.includes("→")) return [];
  return eq.split(" → ")[1].split(" + ").map(t => {
    const f = t.replace(/^\d+(?=[A-Z([])|↓|↑/g, "");
    return [f, NAMES[f]];
  });
}

// Draws a molecule into an SVG (520x300) and morphs it into another one.
const fillFor = l => /^(O|HO)/.test(l) ? "#ff9d94" : /^N/.test(l) && !/^Na/.test(l) ? "#b7b5ff" : /^(Cl|Br|I)/.test(l) ? "#b8e6a3"
  : l === "H" ? "#fff" : /^C/.test(l) ? "#cfd8dc" : "#9fd3ff";

const radius = label => label === "ring" ? 34 : Math.max(22, label.length * 5.5 + 7);

function stage(svg) {
  let view, W = 520;
  // centre and scale so that every molecule given fits
  function fit(mols) {
    const pts = mols.flatMap(m => Object.values(m.A));
    W = svg.clientWidth && svg.clientWidth < 430 ? 330 : 520;
    svg.setAttribute("viewBox", `0 0 ${W} 300`);
    const xs = pts.map(p => p[1]), ys = pts.map(p => p[2]);
    const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    // side margin: at least the widest circle, so long labels such as "Fructose" are not cut off
    const widest = Math.max(...pts.map(p => radius(p[0])));
    const k = Math.min(100, (W - Math.max(W < 500 ? 64 : 100, 2 * widest + 8)) / (w || 1), 210 / (h || 1));
    view = { k, dx: W / 2 - k * (Math.min(...xs) + w / 2), dy: 150 - k * (Math.min(...ys) + h / 2), r: Math.min(1, k / (W < 500 ? 68 : 80)) };
  }
  const at = ([, x, y]) => [x * view.k + view.dx, y * view.k + view.dy];
  const place = a => { const [x, y] = at(a); return `translate(${x}px,${y}px) scale(${view.r})`; };
  function node(label) {
    if (label === "ring") return `<polygon points="0,-34 29,-17 29,17 0,34 -29,17 -29,-17" fill="#fff" stroke="#14233b" stroke-width="4"/><circle r="19" fill="none" stroke="#14233b" stroke-width="3"/>`;
    const r = radius(label);
    return `<circle r="${r}" fill="${fillFor(label)}"/><text>${label}</text>`;
  }
  const atomSVG = (id, a) => `<g class="atom" data-a="${id}" style="transform:${place(a)}">${node(a[0])}</g>`;
  function bondSVG(m, [p, q, order]) {
    const a = at(m.A[p]), b = at(m.A[q]), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ox = -(b[1] - a[1]) / l, oy = (b[0] - a[0]) / l;
    const offs = order === 1 ? [0] : order === 2 ? [-5, 5] : [-8, 0, 8];
    return offs.map(o => `<line class="bond" x1="${a[0] + ox * o}" y1="${a[1] + oy * o}" x2="${b[0] + ox * o}" y2="${b[1] + oy * o}"/>`).join("");
  }
  const bonds = () => svg.querySelector(".bonds"), atoms = () => svg.querySelector(".atoms");
  return {
    fit,
    draw(m) {
      svg.innerHTML = `<g class="bonds">${m.B.map(b => bondSVG(m, b)).join("")}</g><g class="atoms">${Object.entries(m.A).map(([i, a]) => atomSVG(i, a)).join("")}</g>`;
    },
    // atoms with the same id move; missing ones leave; new ones appear
    morph(to) {
      for (const g of [...atoms().children]) {
        const b = to.A[g.dataset.a];
        if (!b) { g.style.transform += " translate(0px,-110px)"; g.style.opacity = 0; g.removeAttribute("data-a"); continue; }
        g.style.opacity = 1; g.style.transform = place(b); g.innerHTML = node(b[0]);
      }
      for (const [id, b] of Object.entries(to.A)) if (!atoms().querySelector(`[data-a="${id}"]`)) {
        atoms().insertAdjacentHTML("beforeend", atomSVG(id, b));
        atoms().lastElementChild.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 1100 });
      }
      bonds().innerHTML = to.B.map(b => bondSVG(to, b)).join("");
      bonds().animate?.([{ opacity: 0 }, { opacity: 0, offset: .55 }, { opacity: 1 }], { duration: 1400 });
    },
    // curly electron arrows: each end is an atom id, or "a-b" for the middle of a bond. half = single electron
    arrows(m, list, half) {
      const point = end => { const [p, q] = end.split("-"); const a = at(m.A[p]); if (!q) return a; const b = at(m.A[q]); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
      const head = half ? "M0 0L10 5L5 5Z" : "M0 0L10 5L0 10Z";
      svg.insertAdjacentHTML("beforeend", `<g class="arrows"><defs><marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="${head}" fill="#b85a00"/></marker></defs>` +
        list.map(([from, to]) => {
          const a = point(from), b = point(to), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
          const cx = (a[0] + b[0]) / 2 + dy / l * 55, cy = (a[1] + b[1]) / 2 - dx / l * 55;
          const trim = (p, d) => { const n = Math.hypot(cx - p[0], cy - p[1]) || 1; return [p[0] + (cx - p[0]) / n * d, p[1] + (cy - p[1]) / n * d]; };
          const s = trim(a, from.includes("-") ? 6 : 24), e = trim(b, to.includes("-") ? 8 : 28);
          return `<path d="M${s}Q${cx},${cy} ${e}" fill="none" stroke="#b85a00" stroke-width="3" marker-end="url(#tip)"/>`;
        }).join("") + `</g>`);
    },
    // a visitor comes close and leaves: no reaction
    bounce() {
      atoms().insertAdjacentHTML("beforeend", `<g><circle r="20" fill="#ffd9a0" stroke="#14233b" stroke-width="2"/><text y="6" text-anchor="middle" font-weight="700">?</text></g>`);
      const v = atoms().lastElementChild;
      const far = `translate(${W - 30}px,30px)`;
      v.style.transform = far;
      v.animate?.([{ transform: far }, { transform: `translate(${W - 120}px,90px)` }, { transform: far }], { duration: 1400 });
    }
  };
}

// Real pictures (apparatus, test tubes) for lessons where molecule circles would show nothing.
// PICS[lesson][line] = SVG markup for the 520x300 board.
const PICS = (() => {
  const ink = "#1c1c1c";
  const text = (x, y, t, size = 15, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="700" fill="${ink}">${t}</text>`;
  const flame = (x, y) => `<path class="flame" style="transform-origin:${x}px ${y}px" d="M${x} ${y - 30}c16 15 10 30 0 30s-16-15 0-30Z" fill="#ff8a00"/>`;
  const dots = (n, x, y, w, h, color, cls, r = 3.5) => Array.from({ length: n }, (_, i) =>
    `<circle class="${cls}" cx="${x + (i * 37) % w}" cy="${y + (i * 23) % h}" r="${r}" fill="${color}" style="animation-delay:${(i % 12) * .13}s"/>`).join("");
  const tube = (x, label, color, extra = "") => `<path d="M${x - 24} 40V190a24 24 0 0 0 48 0V40" fill="#fff" stroke="${ink}" stroke-width="3"/>
    <path d="M${x - 21} 100V190a21 21 0 0 0 42 0V100Z" fill="${color}"/>${extra}${text(x, 245, label)}`;
  const ppt = (x, color) => dots(22, x - 17, 175, 34, 30, color, "flake");
  const flask = (x, y, color) => `<path d="M${x - 14} ${y - 70}v35a42 42 0 1 0 28 0v-35" fill="#fff" stroke="${ink}" stroke-width="3"/><path d="M${x - 40} ${y + 5}a42 42 0 0 0 80 0Z" fill="${color}"/>`;
  const still = (label, column) => flask(95, 175, "#9fd3ff") + flame(95, 265) +
    (column ? `<rect x="82" y="35" width="26" height="72" fill="#fff" stroke="${ink}" stroke-width="3"/>` + [48, 62, 76, 90].map(y => `<path d="M84 ${y}h22" stroke="${ink}" stroke-width="2"/>`).join("") : "") +
    `<path d="M95 ${column ? 35 : 105}V${column ? 22 : 80}H170L340 170" fill="none" stroke="${ink}" stroke-width="4"/>
     <path d="M195 88L318 152" stroke="#9fd3ff" stroke-width="30" opacity=".6"/>${text(225, 175, "condenser", 13)}
     <path d="M320 195v60h50v-60" fill="#fff" stroke="${ink}" stroke-width="3"/><rect x="323" y="232" width="44" height="21" fill="#9fd3ff"/>
     ${dots(8, 78, 150, 36, 30, "#fff", "bubble")}${dots(4, 338, 180, 14, 30, "#4a9fd8", "flake")}${text(430, 235, "distillate", 13)}${text(260, 285, label)}`;
  const beaker = (x, inside, label) => `<path d="M${x - 50} 90v130q0 12 12 12h76q12 0 12-12V90" fill="#fff" stroke="${ink}" stroke-width="3"/><path d="M${x - 47} 140v80q0 9 9 9h76q9 0 9-9v-80Z" fill="#cfe9f7"/>${inside}${text(x, 280, label)}`;
  const uTube = (x, color, label) => `<path d="M${x - 30} 70v100a30 30 0 0 0 60 0V70" fill="none" stroke="${ink}" stroke-width="22"/><path d="M${x - 30} 70v100a30 30 0 0 0 60 0V70" fill="none" stroke="${color}" stroke-width="16"/>${text(x, 250, label)}`;
  const box = (x, y, w, title, sub, color) => `<rect x="${x}" y="${y}" width="${w}" height="92" rx="12" fill="${color}" stroke="${ink}" stroke-width="2"/>${text(x + w / 2, y + 40, title, 19)}${text(x + w / 2, y + 68, sub, 13)}`;
  const arrow = (x, y, len = 60) => `<path d="M${x} ${y}h${len}m-10-7l10 7-10 7" fill="none" stroke="#a86a00" stroke-width="4"/>`;
  const strip = spots => `<rect x="180" y="25" width="90" height="240" fill="#fff" stroke="${ink}" stroke-width="3"/><path d="M180 228h90" stroke="${ink}" stroke-dasharray="6 5"/><rect x="182" y="245" width="86" height="19" fill="#9fd3ff"/>${spots}`;

  return {
    purify: {
      0: beaker(170, "", "solid heated") + flame(170, 258) + `<ellipse cx="170" cy="75" rx="75" ry="18" fill="#9fd3ff" stroke="${ink}" stroke-width="3"/>` + dots(16, 135, 150, 70, 50, "#fff", "bubble", 5) + dots(14, 125, 82, 90, 14, "#fff", "flake") + text(380, 90, "pure crystals form", 14) + text(380, 112, "on the cold lid", 14),
      1: beaker(130, dots(10, 95, 150, 70, 60, "#a86a00", "bubble"), "hot: all dissolved") + flame(130, 258) + arrow(210, 160) + beaker(390, dots(26, 352, 200, 76, 22, "#fff", "flake", 5) + dots(8, 360, 150, 60, 40, "#a86a00", "bubble", 2), "cool: crystals"),
      2: still("simple: far apart b.p.  |  fractional: close b.p.", true),
      3: flask(80, 180, "#9fd3ff") + flame(80, 270) + text(80, 285, "steam", 13) + `<path d="M80 110V70h140v100" fill="none" stroke="${ink}" stroke-width="4"/>` + flask(220, 180, "#c8a06a") + text(220, 255, "aniline + water", 13) + `<path d="M220 110V60h90l60 80" fill="none" stroke="${ink}" stroke-width="4"/>` + beaker(420, dots(10, 385, 150, 70, 60, "#c8a06a", "flake"), "distillate") + dots(10, 60, 150, 40, 30, "#fff", "bubble"),
      4: strip(`<circle cx="210" cy="90" r="12" fill="#7b2d8e"/><circle cx="240" cy="165" r="12" fill="#d9822b"/>`) + `<path d="M285 228V55" stroke="#23764a" stroke-width="3"/>` + text(295, 60, "solvent front", 13, "start") + text(295, 232, "base line", 13, "start") + text(110, 95, "spot A", 13) + text(110, 170, "spot B", 13) + text(395, 140, "Rf = x / y", 17)
    },
    lassaigne: {
      0: tube(150, "compound + Na", "#e8e8e8") + flame(150, 285) + arrow(220, 140) + tube(370, "extract in water", "#cfe9f7") + text(370, 275, "NaCN  Na₂S  NaX", 14),
      1: tube(150, "extract + FeSO₄", "#c9e2c0") + arrow(220, 140) + tube(370, "+ H₂SO₄: N present", "#0b3c8c", ppt(370, "#0b3c8c")),
      2: tube(150, "extract + acid", "#e8e8e8") + arrow(220, 140) + tube(370, "lead acetate: S", "#d8d8d8", ppt(370, "#111")),
      3: tube(100, "AgCl", "#eef3f4", ppt(100, "#fff")) + tube(260, "AgBr", "#eef3f4", ppt(260, "#f2e6a0")) + tube(420, "AgI", "#eef3f4", ppt(420, "#e8c500")) + text(260, 280, "add HNO₃ first, then AgNO₃", 14),
      4: tube(150, "NaSCN + Fe³⁺", "#e8e8e8") + arrow(220, 140) + tube(370, "N and S both", "#8e0f0f")
    },
    quant: {
      0: flask(70, 160, "#444") + flame(70, 250) + text(70, 280, "compound + CuO", 12) + arrow(120, 130, 45) + uTube(215, "#fff", "CaCl₂: H₂O") + arrow(262, 130, 55) + uTube(370, "#cfe9f7", "KOH: CO₂") + text(300, 35, "weigh both tubes before and after", 14),
      1: `<rect x="220" y="30" width="60" height="215" fill="#cfe9f7" stroke="${ink}" stroke-width="3"/><rect x="222" y="32" width="56" height="80" fill="#fff"/>` + [60, 90, 120, 150, 180, 210].map(y => `<path d="M220 ${y}h18" stroke="${ink}" stroke-width="2"/>`).join("") + dots(12, 230, 180, 40, 50, "#fff", "bubble") + text(250, 275, "N₂ collected over KOH") + text(380, 75, "volume V", 15),
      2: beaker(110, dots(8, 80, 160, 60, 50, "#fff", "bubble"), "(NH₄)₂SO₄ + NaOH") + flame(110, 258) + arrow(190, 150, 90) + text(235, 135, "NH₃", 15) + beaker(370, "", "standard H₂SO₄") + `<rect x="445" y="20" width="14" height="150" fill="#fff" stroke="${ink}" stroke-width="2"/>` + dots(3, 450, 185, 4, 30, "#4a9fd8", "flake") + text(452, 220, "titrate", 12),
      3: tube(150, "fuming HNO₃ + AgNO₃", "#eef3f4") + flame(150, 285) + arrow(225, 140) + tube(370, "weigh AgX", "#eef3f4", ppt(370, "#f2e6a0"))
    },
    vitamins: {
      0: box(20, 90, 110, "A", "carrot, milk", "#f6c66b") + box(145, 90, 110, "D", "sunlight", "#ffe27a") + box(270, 90, 110, "E", "seed oils", "#cfe6a0") + box(395, 90, 110, "K", "green leaves", "#9fd08a") + text(260, 50, "dissolve in fat, stored in liver"),
      1: box(60, 90, 170, "B group", "yeast, milk, grains", "#9fd3ff") + box(290, 90, 170, "C", "amla, citrus", "#ffb48a") + text(260, 50, "dissolve in water, leave in urine"),
      2: box(40, 20, 150, "A", "missing", "#f6c66b") + arrow(210, 66) + text(390, 71, "night blindness", 17) + box(40, 115, 150, "C", "missing", "#ffb48a") + arrow(210, 161) + text(390, 166, "scurvy", 17) + box(40, 205, 150, "D", "missing", "#ffe27a") + arrow(210, 251) + text(390, 256, "rickets", 17),
      3: box(40, 20, 150, "B₁", "missing", "#9fd3ff") + arrow(210, 66) + text(390, 71, "beri-beri", 17) + box(40, 115, 150, "B₁₂", "missing", "#9fd3ff") + arrow(210, 161) + text(390, 166, "pernicious anaemia", 17) + box(40, 205, 150, "K", "missing", "#9fd08a") + arrow(210, 251) + text(390, 256, "slow clotting", 17)
    }
  };
})();

// NCERT Class 12, section 7.4.1: preparation of alcohols, taught beat by beat.
const LESSONS = {};
const beat = (t, hi, m, b, a) => ({ t, hi, m, b, a });

{ // 1. acid catalysed hydration
  const start = mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 h:H⁺@2.4,2.2 w:H₂O@4,1", "m-p p=q");
  const cation = mol("m:CH₃@0,1 p:C⁺H@1.2,1 q:CH₂@2.4,1 h:H@2.4,2.2 w:H₂O@1.2,2.4", "m-p p-q q-h");
  const oxonium = mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 h:H@2.4,2.2 w:O⁺@1.2,2.4 a:H@0.1,2.4 c:H@2.3,3", "m-p p-q q-h p-w w-a w-c");
  const alcohol = mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 h:H@2.4,2.2 w:O@1.2,2.4 a:H@0.1,2.4 c:H⁺@3.6,3", "m-p p-q q-h p-w w-a");
  LESSONS.hydration = { title: "Alkene + paani (acid catalyst): alcohol kaise banta hai", beats: [
    beat("Yeh propene hai. Dekho, do carbon ke beech double bond hai: ek σ aur ek π.", "ये प्रोपीन है। देखो, दो कार्बन के बीच डबल बॉन्ड है: एक सिग्मा और एक पाई।", start, "CH₃CH=CH₂ + H₂O"),
    beat("Akela paani is double bond par attack nahi kar pata. Isliye thoda acid daalte hain, jo H⁺ deta hai.", "अकेला पानी इस डबल बॉन्ड पर अटैक नहीं कर पाता। इसलिए थोड़ा एसिड डालते हैं, जो एच प्लस देता है।", start, "H₂SO₄ se H⁺ milta hai"),
    beat("Step 1. π bond ke electron dheele hote hain. Woh H⁺ ko pakadne jate hain. Orange teer dekho.", "स्टेप एक। पाई बॉन्ड के इलेक्ट्रॉन ढीले होते हैं। वो एच प्लस को पकड़ने जाते हैं। ऑरेंज तीर देखो।", start, "π electrons → H⁺", [["p-q", "h"]]),
    beat("H kinare wale CH₂ par juda, to beech wale carbon par plus charge aa gaya. Yeh 2° carbocation hai.", "एच किनारे वाले कार्बन पर जुड़ा, तो बीच वाले कार्बन पर प्लस चार्ज आ गया। ये सेकेंडरी कार्बोकैटायन है।", cation, "CH₃–C⁺H–CH₃"),
    beat("Ulta kyun nahi? Kyunki tab 1° carbocation banta, jo kam stable hai. Yahi Markovnikov rule ki asli wajah hai.", "उल्टा क्यों नहीं? क्योंकि तब प्राइमरी कार्बोकैटायन बनता, जो कम स्टेबल है। यही मार्कोनीकॉफ रूल की असली वजह है।", cation, "2° carbocation > 1° carbocation"),
    beat("Step 2. Ab paani aata hai. Oxygen ka lone pair plus wale carbon par jata hai.", "स्टेप दो। अब पानी आता है। ऑक्सीजन का लोन पेयर प्लस वाले कार्बन पर जाता है।", cation, "H₂O attack karta hai", [["w", "p"]]),
    beat("Paani jud gaya, par ab oxygen par plus charge hai, kyunki uske paas teen bond hain.", "पानी जुड़ गया, पर अब ऑक्सीजन पर प्लस चार्ज है, क्योंकि उसके पास तीन बॉन्ड हैं।", oxonium, "protonated alcohol"),
    beat("Step 3. Ek O–H bond ke electron oxygen rakh leta hai, aur H⁺ nikal jata hai.", "स्टेप तीन। एक ओ-एच बॉन्ड के इलेक्ट्रॉन ऑक्सीजन रख लेता है, और एच प्लस निकल जाता है।", oxonium, "– H⁺", [["w-c", "w"]]),
    beat("Ban gaya propan-2-ol. H⁺ wapas mil gaya, isliye acid sirf catalyst hai.", "बन गया प्रोपेन टू ऑल। एच प्लस वापस मिल गया, इसलिए एसिड सिर्फ कैटेलिस्ट है।", alcohol, "CH₃CH(OH)CH₃  (propan-2-ol)")
  ] };
}

{ // 2. hydroboration-oxidation
  const start = mol("m:CH₃@0,2 p:CH@1.2,2 q:CH₂@2.4,2 b:BH₂@2.4,0.3 h:H@1.2,0.3", "m-p p=q b-h");
  const borane = mol("m:CH₃@0,2 p:CH@1.2,2 q:CH₂@2.4,2 b:BH₂@2.4,0.8 h:H@1.2,0.8", "m-p p-q q-b p-h");
  const tri = mol("m:CH₃@0,2 p:CH@1.2,2 q:CH₂@2.4,2 b:B@2.4,0.8 h:H@1.2,0.8 r:C₃H₇@3.8,0.2 s:C₃H₇@3.8,1.6", "m-p p-q q-b p-h b-r b-s");
  const done = mol("m:CH₃@0,2 p:CH₂@1.2,2 q:CH₂@2.4,2 b:OH@3.6,2 s:B(OH)₃@3.6,0.4", "m-p p-q q-b");
  LESSONS.hydroboration = { title: "Hydroboration–oxidation: paani ulti taraf se", beats: [
    beat("Wahi propene. Par ab hume OH kinare wale carbon par chahiye. Acid wala tareeka yeh nahi kar sakta.", "वही प्रोपीन। पर अब हमें ओ-एच किनारे वाले कार्बन पर चाहिए। एसिड वाला तरीका ये नहीं कर सकता।", start, "CH₃CH=CH₂ + (BH₃)₂"),
    beat("Diborane aata hai. Boron ke paas sirf chhe electron hain, isliye woh electron ka bhookha hai.", "डाइबोरेन आता है। बोरॉन के पास सिर्फ छह इलेक्ट्रॉन हैं, इसलिए वो इलेक्ट्रॉन का भूखा है।", start, "BH₃ = electrophile"),
    beat("Ek saath do kaam: π electron boron par jate hain, aur B–H ke electron doosre carbon par.", "एक साथ दो काम: पाई इलेक्ट्रॉन बोरॉन पर जाते हैं, और बी-एच के इलेक्ट्रॉन दूसरे कार्बन पर।", start, "ek hi step, ek hi taraf se", [["p-q", "b"], ["b-h", "p"]]),
    beat("Boron zyada H wale kinare carbon par jata hai. Wahan bheed kam hai.", "बोरॉन ज़्यादा एच वाले किनारे के कार्बन पर जाता है। वहाँ भीड़ कम है।", borane, "CH₃CH₂CH₂–BH₂"),
    beat("BH₂ ke bache do H bhi do aur propene se judte hain. Ban gaya tripropylborane.", "बी-एच-टू के बचे दो एच भी दो और प्रोपीन से जुड़ते हैं। बन गया ट्राइप्रोपाइल बोरेन।", tri, "3 CH₃CH=CH₂ → (CH₃CH₂CH₂)₃B"),
    beat("Ab hydrogen peroxide aur NaOH. Har boron wali jagah par OH aa jata hai.", "अब हाइड्रोजन परॉक्साइड और सोडियम हाइड्रॉक्साइड। हर बोरॉन वाली जगह पर ओ-एच आ जाता है।", done, "(C₃H₇)₃B + 3H₂O₂ → 3C₃H₇OH + B(OH)₃  (NaOH)"),
    beat("Mila propan-1-ol. Dikhne mein anti-Markovnikov, aur yield bahut achhi. Yeh H. C. Brown ki khoj hai.", "मिला प्रोपेन वन ऑल। देखने में एंटी मार्कोनीकॉफ, और यील्ड बहुत अच्छी। ये एच सी ब्राउन की खोज है।", done, "acid hydration: propan-2-ol | hydroboration: propan-1-ol")
  ] };
}

{ // 3. reduction of aldehyde and ketone
  const al = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:H@2.6,1 n:H⁻@1.4,2.6 x:H⁺@3.8,0", "a-c c=o c-b");
  const anion = mol("a:CH₃@0,1 c:C@1.4,1 o:O⁻@1.4,0 b:H@2.6,1 n:H@1.4,2.6 x:H⁺@3.8,0", "a-c c-o c-b c-n");
  const ol = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:H@2.6,1 n:H@1.4,2.6 x:H@2.8,0", "a-c c-o c-b c-n o-x");
  const ket = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:CH₃@2.6,1 n:H⁻@1.4,2.6 x:H⁺@3.8,0", "a-c c=o c-b");
  const ketOl = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:CH₃@2.6,1 n:H@1.4,2.6 x:H@2.8,0", "a-c c-o c-b c-n o-x");
  LESSONS.reduction = { title: "Aldehyde aur ketone ka reduction", beats: [
    beat("Yeh ethanal hai. C=O mein oxygen electron apni taraf kheenchta hai, isliye carbon par halka plus charge hai.", "ये एथेनल है। सी डबल बॉन्ड ओ में ऑक्सीजन इलेक्ट्रॉन अपनी तरफ खींचता है, इसलिए कार्बन पर हल्का प्लस चार्ज है।", al, "CH₃CHO,  Cδ+ = Oδ−"),
    beat("NaBH₄ ya LiAlH₄ hydride dete hain, yaani H⁻: do electron wala hydrogen.", "सोडियम बोरोहाइड्राइड या लिथियम एल्युमिनियम हाइड्राइड, हाइड्राइड देते हैं, यानी एच माइनस: दो इलेक्ट्रॉन वाला हाइड्रोजन।", al, "H⁻ = nucleophile"),
    beat("H⁻ carbon par attack karta hai, aur π electron oxygen par chale jate hain.", "एच माइनस कार्बन पर अटैक करता है, और पाई इलेक्ट्रॉन ऑक्सीजन पर चले जाते हैं।", al, "nucleophilic addition", [["n", "c"], ["c-o", "o"]]),
    beat("Oxygen par ab minus charge hai. Carbon flat se tetrahedral ho gaya.", "ऑक्सीजन पर अब माइनस चार्ज है। कार्बन फ्लैट से टेट्राहेड्रल हो गया।", anion, "alkoxide ion"),
    beat("Paani ya acid se H⁺ milta hai. Oxygen use pakad leta hai.", "पानी या एसिड से एच प्लस मिलता है। ऑक्सीजन उसे पकड़ लेता है।", anion, "H₃O⁺", [["o", "x"]]),
    beat("Ban gaya ethanol. Yaad rakho: aldehyde se hamesha 1° alcohol.", "बन गया एथेनॉल। याद रखो: एल्डिहाइड से हमेशा प्राइमरी अल्कोहल।", ol, "CH₃CHO + 2[H] → CH₃CH₂OH"),
    beat("Ab ketone lo, propanone. Carbon par do CH₃ hain. H⁻ aise hi attack karega.", "अब कीटोन लो, प्रोपेनोन। कार्बन पर दो मिथाइल हैं। एच माइनस ऐसे ही अटैक करेगा।", ket, "CH₃COCH₃", [["n", "c"], ["c-o", "o"]]),
    beat("Mila propan-2-ol. Ketone se hamesha 2° alcohol. H₂ gas ke saath Ni, Pt ya Pd bhi yahi karte hain.", "मिला प्रोपेन टू ऑल। कीटोन से हमेशा सेकेंडरी अल्कोहल। हाइड्रोजन गैस के साथ निकल, प्लैटिनम या पैलेडियम भी यही करते हैं।", ketOl, "CH₃COCH₃ + H₂ → CH₃CH(OH)CH₃  (Ni/Pt/Pd)")
  ] };
}

{ // 4. reduction of acids and esters
  const acid = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:OH@2.7,1", "a-c c=o c-b");
  const product = mol("a:CH₃@0,1 c:CH₂@1.4,1 b:OH@2.7,1 w:H₂O@1.4,0", "a-c c-b");
  const ester = mol("a:CH₃@0,1 c:C@1.4,1 o:O@1.4,0 b:O@2.6,1 e:C₂H₅@3.8,1", "a-c c=o c-b b-e");
  const two = mol("a:CH₃@0,1 c:CH₂@1.2,1 o:OH@2.3,1 b:HO@3.4,2 e:C₂H₅@4.6,2", "a-c c-o b-e");
  LESSONS.acidred = { title: "Acid aur ester se alcohol", beats: [
    beat("Ethanoic acid mein carbon par do oxygen hain. Yeh bahut oxidised hai, isliye reduce karna mushkil.", "एथेनोइक एसिड में कार्बन पर दो ऑक्सीजन हैं। ये बहुत ऑक्सिडाइज़्ड है, इसलिए रिड्यूस करना मुश्किल।", acid, "CH₃COOH"),
    beat("Sirf strong reducing agent kaam karta hai: LiAlH₄. NaBH₄ yahan fail hai.", "सिर्फ स्ट्रॉन्ग रिड्यूसिंग एजेंट काम करता है: लिथियम एल्युमिनियम हाइड्राइड। सोडियम बोरोहाइड्राइड यहाँ फेल है।", acid, "(i) LiAlH₄  (ii) H₂O"),
    beat("C=O wala oxygen hat jata hai, carbon par do H aa jate hain. Mila ethanol, 1° alcohol, bahut achhi yield.", "कार्बन पर से एक ऑक्सीजन हट जाता है, और दो एच आ जाते हैं। मिला एथेनॉल, प्राइमरी अल्कोहल, बहुत अच्छी यील्ड।", product, "CH₃COOH + 4[H] → CH₃CH₂OH + H₂O"),
    beat("Par LiAlH₄ mehenga hai. Factory mein pehle acid ka ester banate hain.", "पर लिथियम एल्युमिनियम हाइड्राइड महँगा है। फैक्ट्री में पहले एसिड का एस्टर बनाते हैं।", ester, "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O"),
    beat("Phir catalyst par H₂ gas se ester ko todte hain. Do alcohol milte hain.", "फिर कैटेलिस्ट पर हाइड्रोजन गैस से एस्टर को तोड़ते हैं। दो अल्कोहल मिलते हैं।", two, "CH₃COOC₂H₅ + 2H₂ → 2C₂H₅OH")
  ] };
}

{ // 5. Grignard reagent
  const g = (left, right, hi = "") => mol(`g:CH₃@0,2.4 mg:MgBr@0,1.2 c:C@2,2 o:O@2,0.6 l:${left}@1.4,3.2 r:${right}@3.2,2.6 x:H⁺@4,0.6`, "g-mg c=o c-l c-r");
  const adduct = (left, right) => mol(`g:CH₃@0.8,2 mg:MgBr⁺@0,0.6 c:C@2,2 o:O⁻@2,0.6 l:${left}@1.4,3.2 r:${right}@3.2,2.6 x:H⁺@4,0.6`, "g-c c-o c-l c-r");
  const ol = (left, right) => mol(`g:CH₃@0.8,2 mg:Mg(OH)Br@0,0.4 c:C@2,2 o:O@2,0.6 l:${left}@1.4,3.2 r:${right}@3.2,2.6 x:H@3.4,0.6`, "g-c c-o c-l c-r o-x");
  LESSONS.grignard = { title: "Grignard reagent se alcohol", beats: [
    beat("Pehle ek symbol samjho. Bond mein do electron hote hain. Carbon, Mg se zyada electronegative hai, to electron carbon ki taraf khisakte hain.", "पहले एक सिंबल समझो। बॉन्ड में दो इलेक्ट्रॉन होते हैं। कार्बन, मैग्नीशियम से ज़्यादा इलेक्ट्रोनेगेटिव है, तो इलेक्ट्रॉन कार्बन की तरफ खिसकते हैं।", g("H", "H"), "C (2.5) vs Mg (1.3)", [["g-mg", "g"]]),
    beat("Isliye carbon par thoda negative charge, jise δ− (delta minus) likhte hain, aur Mg par thoda positive, δ+. Poora charge nahi, bas thoda.", "इसलिए कार्बन पर थोड़ा नेगेटिव चार्ज, जिसे डेल्टा माइनस लिखते हैं, और मैग्नीशियम पर थोड़ा पॉज़िटिव, डेल्टा प्लस। पूरा चार्ज नहीं, बस थोड़ा।", g("H", "H"), "δ− = thoda negative,  δ+ = thoda positive"),
    beat("Yeh Grignard reagent hai, CH₃MgBr. Carbon, Mg se zyada electronegative hai, isliye carbon par minus jaisa charge hai.", "ये ग्रीन्यार रिएजेंट है। कार्बन, मैग्नीशियम से ज़्यादा इलेक्ट्रोनेगेटिव है, इसलिए कार्बन पर माइनस जैसा चार्ज है।", g("H", "H"), "CH₃δ−–Mgδ+Br  (dry ether)"),
    beat("Saamne methanal hai, HCHO. Uska carbon δ+ hai. Minus aur plus mil jayenge.", "सामने मेथेनल है। उसका कार्बन डेल्टा प्लस है। माइनस और प्लस मिल जाएँगे।", g("H", "H"), "HCHO"),
    beat("CH₃ ke electron carbonyl carbon par jate hain, aur π electron oxygen par.", "मिथाइल के इलेक्ट्रॉन कार्बोनिल कार्बन पर जाते हैं, और पाई इलेक्ट्रॉन ऑक्सीजन पर।", g("H", "H"), "step (i): addition", [["g-mg", "c"], ["c-o", "o"]]),
    beat("Naya C–C bond ban gaya. Yahi Grignard ki taakat hai: carbon chain badhti hai.", "नया कार्बन कार्बन बॉन्ड बन गया। यही ग्रीन्यार की ताकत है: कार्बन चेन बढ़ती है।", adduct("H", "H"), "adduct: CH₃CH₂O⁻ MgBr⁺"),
    beat("Ab hi paani daalo. Pehle daalte to Grignard methane ban kar bekaar ho jata.", "अब ही पानी डालो। पहले डालते तो ग्रीन्यार मीथेन बन कर बेकार हो जाता।", adduct("H", "H"), "step (ii): H₂O", [["o", "x"]]),
    beat("Methanal se mila ethanol: 1° alcohol.", "मेथेनल से मिला एथेनॉल: प्राइमरी अल्कोहल।", ol("H", "H"), "HCHO → CH₃CH₂OH  (1°)"),
    beat("Ab methanal ki jagah ethanal lo. Carbon par ek CH₃ pehle se hai.", "अब मेथेनल की जगह एथेनल लो। कार्बन पर एक मिथाइल पहले से है।", g("CH₃", "H"), "CH₃CHO", [["g-mg", "c"], ["c-o", "o"]]),
    beat("Paani ke baad mila propan-2-ol: 2° alcohol.", "पानी के बाद मिला प्रोपेन टू ऑल: सेकेंडरी अल्कोहल।", ol("CH₃", "H"), "CH₃CHO → (CH₃)₂CHOH  (2°)"),
    beat("Aur ketone, propanone, lo. Carbon par do CH₃ pehle se hain.", "और कीटोन, प्रोपेनोन, लो। कार्बन पर दो मिथाइल पहले से हैं।", g("CH₃", "CH₃"), "CH₃COCH₃", [["g-mg", "c"], ["c-o", "o"]]),
    beat("Mila 2-methylpropan-2-ol: 3° alcohol. Trick yaad rakho: methanal se 1°, aldehyde se 2°, ketone se 3°.", "मिला टू मिथाइल प्रोपेन टू ऑल: टर्शियरी अल्कोहल। ट्रिक याद रखो: मेथेनल से प्राइमरी, एल्डिहाइड से सेकेंडरी, कीटोन से टर्शियरी।", ol("CH₃", "CH₃"), "HCHO → 1°  |  RCHO → 2°  |  R₂CO → 3°")
  ] };
}

// Unit 7 lessons other than preparation of alcohols.
// ask = [question, options, index of the right option, explanation]
const pred = (b, ...q) => ({ ...b, q });

{ // pehchaan
  const base = (a, b, c, extra = "") => mol(`c:C@1.5,1.4 o:OH@2.8,1.4 a:${a}@0.2,1.4 b:${b}@1.5,0.2 d:${c}@1.5,2.6 ${extra}`, "c-o c-a c-b c-d");
  const one = base("CH₃", "H", "H"), two = base("CH₃", "CH₃", "H"), three = base("CH₃", "CH₃", "CH₃");
  LESSONS.classify = { title: "1°, 2°, 3° alcohol kaise pehchaanein", beats: [
    beat("Alcohol mein OH group ek sp³ carbon par hota hai. Sirf us carbon ko dekho.", "अल्कोहल में ओ-एच ग्रुप एक एसपी थ्री कार्बन पर होता है। सिर्फ़ उस कार्बन को देखो।", one, "C–OH wala carbon"),
    beat("Is carbon se ek aur carbon juda hai. Yeh primary, yaani 1° alcohol: ethanol.", "इस कार्बन से एक और कार्बन जुड़ा है। ये प्राइमरी अल्कोहल है: एथेनॉल।", one, "1°: CH₃CH₂OH"),
    beat("Ab do carbon jude hain. Secondary, 2°: propan-2-ol.", "अब दो कार्बन जुड़े हैं। सेकेंडरी: प्रोपेन टू ऑल।", two, "2°: (CH₃)₂CHOH"),
    pred(beat("Ab teen carbon jude hain. Batao yeh kya hai?", "अब तीन कार्बन जुड़े हैं। बताओ ये क्या है?", three, "(CH₃)₃COH"), "Is alcohol ki degree kya hai?", ["1°", "2°", "3°"], 2, "OH wale carbon se teen carbon jude hain."),
    beat("Tertiary, 3°: 2-methylpropan-2-ol. Naam mein OH wale carbon ko sabse chhota number dete hain.", "टर्शियरी: टू मिथाइल प्रोपेन टू ऑल। नाम में ओ-एच वाले कार्बन को सबसे छोटा नंबर देते हैं।", three, "3°: 2-methylpropan-2-ol")
  ] };
  const ph = mol("r:ring@1,1.4 o:OH@2.5,1.4"), phb = mol("r:ring@1,1.4 o:OH@2.5,1.4", "r-o");
  const et = mol("a:C₂H₅@0.5,1.4 o:O@2,1.4 b:C₂H₅@3.5,1.4", "a-o o-b");
  LESSONS.families = { title: "Alcohol, phenol aur ether mein fark", beats: [
    beat("OH agar seedha benzene ring par ho, to woh alcohol nahi, phenol hai.", "ओ-एच अगर सीधा बेंज़ीन रिंग पर हो, तो वो अल्कोहल नहीं, फ़ीनॉल है।", phb, "C₆H₅OH = phenol"),
    beat("Phenol ka C–O bond methanol se chhota hai, 136 pm. Oxygen ke electron ring mein phailte hain, to bond thoda double jaisa hai.", "फ़ीनॉल का सी-ओ बॉन्ड मेथेनॉल से छोटा है। ऑक्सीजन के इलेक्ट्रॉन रिंग में फैलते हैं, तो बॉन्ड थोड़ा डबल जैसा है।", phb, "C–O: 136 pm (partial double bond)", [["o", "r-o"]]),
    beat("Ether mein oxygen ke dono taraf carbon hain. Koi O–H nahi.", "ईथर में ऑक्सीजन के दोनों तरफ़ कार्बन हैं। कोई ओ-एच नहीं।", et, "R–O–R′"),
    beat("Dono group same ho to symmetrical ether, alag ho to unsymmetrical. IUPAC naam: ethoxyethane.", "दोनों ग्रुप एक जैसे हों तो सिमेट्रिकल ईथर, अलग हों तो अनसिमेट्रिकल। आई यू पैक नाम: एथॉक्सी एथेन।", et, "C₂H₅OC₂H₅ = ethoxyethane")
  ] };
}

{ // commercial
  const glc = mol("g:C₆H₁₂O₆@1.8,1.4"), prod = mol("a:C₂H₅OH@0.6,1 b:C₂H₅OH@3,1 c:CO₂@0.9,2.4 d:CO₂@2.7,2.4");
  const co = mol("c:CO@1,1.4 h:2H₂@3,1.4"), meoh = mol("g:CH₃OH@1.8,1.4");
  LESSONS.industry = { title: "Methanol aur ethanol factory mein", beats: [
    beat("Methanol ko pehle lakdi se banate the, isliye naam wood spirit.", "मेथेनॉल को पहले लकड़ी से बनाते थे, इसलिए नाम वुड स्पिरिट।", co, "wood spirit"),
    beat("Aaj carbon monoxide aur hydrogen se, ZnO–Cr₂O₃ catalyst, zyada temperature aur pressure par.", "आज कार्बन मोनोऑक्साइड और हाइड्रोजन से, कैटेलिस्ट, ज़्यादा तापमान और दबाव पर।", meoh, "CO + 2H₂ → CH₃OH"),
    beat("Methanol zehrila hai. Thoda bhi piya to andhapan ho sakta hai.", "मेथेनॉल ज़हरीला है। थोड़ा भी पिया तो अंधापन हो सकता है।", meoh, "Khatra: methanol"),
    beat("Ethanol sugar se banta hai. Yeast ka zymase enzyme glucose ko todta hai.", "एथेनॉल शुगर से बनता है। यीस्ट का ज़ाइमेज़ एंज़ाइम ग्लूकोज़ को तोड़ता है।", glc, "yeast, bina hawa"),
    beat("Do ethanol aur do carbon dioxide milte hain. 14 percent se zyada alcohol hone par enzyme ruk jata hai.", "दो एथेनॉल और दो कार्बन डाइऑक्साइड मिलते हैं। चौदह प्रतिशत से ज़्यादा होने पर एंज़ाइम रुक जाता है।", prod, "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂")
  ] };
}

{ // acidity
  const et = mol("r:C₂H₅@0.3,1.4 o:O@1.7,1.4 h:H@2.9,1.4 n:Na@4,0.4", "r-o o-h");
  const ox = mol("r:C₂H₅@0.3,1.4 o:O⁻@1.7,1.4 h:H@2.9,2.6 n:Na⁺@3,1.4", "r-o");
  LESSONS.sodium = { title: "Alcohol + sodium: acid jaisa behaviour", beats: [
    beat("Ethanol mein O–H bond polar hai. Oxygen electron apne paas rakhta hai.", "एथेनॉल में ओ-एच बॉन्ड पोलर है। ऑक्सीजन इलेक्ट्रॉन अपने पास रखता है।", et, "C₂H₅–Oδ−–Hδ+"),
    pred(beat("Sodium ka tukda daalte hain. Kya hoga?", "सोडियम का टुकड़ा डालते हैं। क्या होगा?", et, "C₂H₅OH + Na"), "Kaunsa bond tootega?", ["C–O", "O–H", "C–C"], 1, "Na active metal hai, woh acidic H ko hatata hai."),
    beat("O–H bond ke electron oxygen par rah jate hain. H alag hota hai.", "ओ-एच बॉन्ड के इलेक्ट्रॉन ऑक्सीजन पर रह जाते हैं। एच अलग होता है।", et, "O–H tootta hai", [["o-h", "o"]]),
    beat("Sodium ethoxide bana, aur do H mil kar H₂ gas ke bubbles.", "सोडियम एथॉक्साइड बना, और दो एच मिलकर हाइड्रोजन गैस के बुलबुले।", ox, "2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂")
  ] };
  const p = mol("a:CH₃@0.3,1.4 o:O⁻@1.8,1.4", "a-o");
  const t = mol("a:CH₃@0.3,1.4 c:C@1.8,1.4 b:CH₃@1.8,0.2 d:CH₃@1.8,2.6 o:O⁻@3.2,1.4", "a-c c-b c-d c-o");
  LESSONS.alkylacid = { title: "1°, 2°, 3° mein kaun zyada acidic", beats: [
    beat("Acid utna strong jitna uska anion stable. Yahan anion alkoxide hai, O⁻.", "एसिड उतना स्ट्रॉन्ग जितना उसका एनायन स्टेबल। यहाँ एनायन एल्कॉक्साइड है।", p, "stable anion = strong acid"),
    beat("Alkyl group electron dhakelta hai (+I effect). Teer dekho: charge pehle se bhare oxygen par aur electron aa rahe hain.", "एल्काइल ग्रुप इलेक्ट्रॉन धकेलता है, प्लस आई इफ़ेक्ट। चार्ज से भरे ऑक्सीजन पर और इलेक्ट्रॉन आ रहे हैं।", p, "+I effect", [["a", "o"]]),
    beat("3° mein teen alkyl group dhakelte hain. O⁻ aur bhi unstable.", "टर्शियरी में तीन एल्काइल ग्रुप धकेलते हैं। ओ माइनस और भी अनस्टेबल।", t, "teen +I groups"),
    beat("Isliye acidity: 1° > 2° > 3°. Aur alcohol paani se bhi kamzor acid hai.", "इसलिए एसिडिटी: प्राइमरी, फिर सेकेंडरी, फिर टर्शियरी। और अल्कोहल पानी से भी कमज़ोर एसिड है।", t, "H₂O > 1° > 2° > 3°")
  ] };
  const ring = (o, extra = "", bonds = "") => mol(`r:ring@1.5,1.5 o:${o}@3,1.5 ${extra}`, "r-o " + bonds);
  const pho = ring("O⁻"), spread = ring("O", "q:−@0,1.5"), nitro = ring("O⁻", "n:NO₂@0,1.5", "r-n");
  LESSONS.phenolacid = { title: "Phenol, ethanol se das lakh guna zyada acidic kyun", beats: [
    beat("Phenol H⁺ chhodta hai to phenoxide ion banta hai.", "फ़ीनॉल एच प्लस छोड़ता है तो फ़ीनॉक्साइड आयन बनता है।", pho, "C₆H₅OH ⇌ C₆H₅O⁻ + H⁺"),
    beat("Oxygen ka negative charge ring ke andar ghoomne jata hai. Yahi resonance hai.", "ऑक्सीजन का नेगेटिव चार्ज रिंग के अंदर घूमने जाता है। यही रेज़ोनेंस है।", pho, "charge delocalise", [["o", "r-o"]]),
    beat("Charge phail gaya, to ion stable. Ethoxide mein charge sirf ek oxygen par atka rehta hai.", "चार्ज फैल गया, तो आयन स्टेबल। एथॉक्साइड में चार्ज सिर्फ़ ऑक्सीजन पर अटका रहता है।", spread, "pKa: phenol 10.0, ethanol 15.9"),
    pred(beat("Ab para jagah par NO₂ lagao. Socho acidity ka kya hoga.", "अब पैरा जगह पर एन ओ टू लगाओ। सोचो एसिडिटी का क्या होगा।", nitro, "p-nitrophenol"), "NO₂ lagane se acidity?", ["Badhegi", "Ghategi", "Same"], 0, "NO₂ electron kheench kar charge aur phailata hai."),
    beat("Badh gayi: pKa 10 se 7.1. Aur CH₃ jaisa electron dene wala group acidity ghatata hai.", "बढ़ गई। और मिथाइल जैसा इलेक्ट्रॉन देने वाला ग्रुप एसिडिटी घटाता है।", nitro, "pKa: p-nitrophenol 7.1 < phenol 10.0 < p-cresol 10.2")
  ] };
  const two = mol("a:C₂H₅@0,0.8 o:O@1.2,0.8 h:H@2.2,1.4 p:O@3.2,2 b:C₂H₅@4.4,2 k:H@3.2,3", "a-o o-h p-b p-k");
  const bonded = mol("a:C₂H₅@0,0.8 o:Oδ−@1.2,0.8 h:Hδ+@2.2,1.4 p:Oδ−@3.2,2 b:C₂H₅@4.4,2 k:Hδ+@3.2,3", "a-o o-h p-b p-k");
  LESSONS.hbond = { title: "Alcohol ka boiling point itna zyada kyun", beats: [
    beat("Do ethanol molecule paas aate hain.", "दो एथेनॉल मॉलिक्यूल पास आते हैं।", two, "do molecules"),
    beat("O–H mein H par δ+ hai. Woh padosi ke oxygen ke lone pair ki taraf khinchta hai. Yeh hydrogen bond hai.", "ओ-एच में एच पर डेल्टा प्लस है। वो पड़ोसी के ऑक्सीजन की तरफ़ खिंचता है। ये हाइड्रोजन बॉन्ड है।", bonded, "hydrogen bond", [["p", "h"]]),
    beat("Ubalne ke liye yeh bonds todne padte hain, isliye zyada garmi chahiye. Ether mein O–H nahi, isliye yeh jod nahi.", "उबालने के लिए ये बॉन्ड तोड़ने पड़ते हैं, इसलिए ज़्यादा गर्मी चाहिए। ईथर में ओ-एच नहीं, इसलिए ये जोड़ नहीं।", bonded, "b.p.: propane < methoxymethane < ethanol")
  ] };
  const ester = mol("a:CH₃@0,1.4 c:C@1.3,1.4 k:O@1.3,0.1 x:OH@2.6,0.8 o:O@2.4,2.2 h:H@2.4,3.3 e:C₂H₅@3.8,2.2", "a-c c=k c-x o-h o-e");
  const done = mol("a:CH₃@0,1.4 c:C@1.3,1.4 k:O@1.3,0.1 x:OH@3.4,0.4 o:O@2.4,2.2 h:H@4.4,0.4 e:C₂H₅@3.8,2.2", "a-c c=k c-o o-e x-h");
  LESSONS.ester = { title: "Esterification: meethi gandh wala ester", beats: [
    beat("Acid aur alcohol ko conc. H₂SO₄ ke saath garam karte hain.", "एसिड और अल्कोहल को कॉन्सन्ट्रेटेड सल्फ्यूरिक एसिड के साथ गर्म करते हैं।", ester, "CH₃COOH + C₂H₅OH"),
    beat("Alcohol ka oxygen acid ke carbon par attack karta hai.", "अल्कोहल का ऑक्सीजन एसिड के कार्बन पर अटैक करता है।", ester, "nucleophilic acyl substitution", [["o", "c"]]),
    beat("Acid ka OH aur alcohol ka H milkar paani bante hain. Bacha hua hai ester.", "एसिड का ओ-एच और अल्कोहल का एच मिलकर पानी बनते हैं। बचा हुआ है एस्टर।", done, "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O"),
    beat("Reaction ulti bhi chalti hai, isliye paani hataate rehte hain taaki ester zyada bane.", "रिएक्शन उल्टी भी चलती है, इसलिए पानी हटाते रहते हैं ताकि एस्टर ज़्यादा बने।", done, "Le Chatelier: paani hatao")
  ] };
}

{ // C–O cleavage, dehydration, oxidation
  const mk = (c, x, bonds) => mol(`c:${c}@1.8,1.4 a:CH₃@0.5,1.4 b:CH₃@1.8,0.1 d:CH₃@1.8,2.7 ${x}`, "c-a c-b c-d " + bonds);
  const start = mk("C", "o:OH@3.1,1.4 x:H⁺@4.3,0.4 cl:Cl⁻@4.3,2.6", "c-o");
  const prot = mk("C", "o:OH₂⁺@3.1,1.4 cl:Cl⁻@4.3,2.6", "c-o");
  const cat = mk("C⁺", "o:H₂O@4.3,1 cl:Cl⁻@3.2,2.4", "");
  const rcl = mk("C", "o:H₂O@4.3,1 cl:Cl@3.1,1.4", "c-cl");
  LESSONS.lucas = { title: "Lucas test: 3° turant dhundhla kyun", beats: [
    beat("3° alcohol mein Lucas reagent daalte hain: conc. HCl aur ZnCl₂.", "टर्शियरी अल्कोहल में ल्यूकस रिएजेंट डालते हैं।", start, "(CH₃)₃COH + HCl / ZnCl₂"),
    beat("Pehle oxygen H⁺ pakadta hai. OH achha leaving group nahi, par paani hai.", "पहले ऑक्सीजन एच प्लस पकड़ता है। ओ-एच अच्छा लीविंग ग्रुप नहीं, पर पानी है।", start, "protonation", [["o", "x"]]),
    beat("Ab C–O bond tootta hai, paani nikal jata hai.", "अब सी-ओ बॉन्ड टूटता है, पानी निकल जाता है।", prot, "– H₂O", [["c-o", "o"]]),
    beat("3° carbocation bana, jo teen CH₃ ki wajah se stable hai, isliye jaldi banta hai.", "टर्शियरी कार्बोकैटायन बना, जो तीन मिथाइल की वजह से स्टेबल है, इसलिए जल्दी बनता है।", cat, "(CH₃)₃C⁺", [["cl", "c"]]),
    beat("Cl⁻ jud gaya. Alkyl chloride paani mein nahi ghulta, isliye turant dhundhlapan.", "सी एल माइनस जुड़ गया। एल्काइल क्लोराइड पानी में नहीं घुलता, इसलिए तुरंत धुंधलापन।", rcl, "(CH₃)₃CCl ↓ turbidity"),
    pred(beat("Ab ethanol, yaani 1° alcohol, socho.", "अब एथेनॉल, यानी प्राइमरी अल्कोहल, सोचो।", rcl, "1° alcohol + Lucas"), "Room temperature par 1° alcohol?", ["Turant turbidity", "5 minute mein", "Turbidity nahi"], 2, "1° carbocation unstable hai; heat chahiye."),
    beat("Isi fark se teeno pehchaante hain: 3° turant, 2° kuch minute mein, 1° room temperature par nahi.", "इसी फ़र्क से तीनों पहचानते हैं।", rcl, "3° turant | 2° ~5 min | 1° nahi")
  ] };
  const al = mol("a:CH₃@0.3,1.4 b:C@1.8,1.4 h:H@1.8,0.2 k:H@1.8,2.6 o:O@3.1,1.4 q:H@4.2,1.4 x:[O]@3.1,0.1", "a-b b-h b-k b-o o-q");
  const ald = mol("a:CH₃@0.3,1.4 b:C@1.8,1.4 h:H@3,0.1 k:H@1.8,2.6 o:O@3.1,1.4 q:H@5,0.1 x:O@4,0.1", "a-b b-k b=o h-x x-q");
  const acid = mol("a:CH₃@0.3,1.4 b:C@1.8,1.4 h:H@3,0.1 k:OH@1.8,2.6 o:O@3.1,1.4 q:H@5,0.1 x:O@4,0.1", "a-b b-k b=o h-x x-q");
  LESSONS.oxidation = { title: "Oxidation: aldehyde par rukein ya acid tak jayein", beats: [
    beat("Oxidation mein alcohol se do H nikalte hain: ek O wala, ek usi carbon wala (α H).", "ऑक्सीडेशन में अल्कोहल से दो एच निकलते हैं: एक ऑक्सीजन वाला, एक उसी कार्बन वाला अल्फ़ा एच।", al, "O–H aur α C–H"),
    beat("Dono bond toot-te hain, aur C aur O ke beech double bond ban jata hai: aldehyde.", "दोनों बॉन्ड टूटते हैं, और कार्बन ऑक्सीजन के बीच डबल बॉन्ड बन जाता है: एल्डिहाइड।", ald, "CH₃CH₂OH + [O] → CH₃CHO + H₂O"),
    beat("PCC halka oxidiser hai aur bina paani ke kaam karta hai. Woh yahin ruk jata hai.", "पी सी सी हल्का ऑक्सिडाइज़र है और बिना पानी के काम करता है। वो यहीं रुक जाता है।", ald, "PCC → aldehyde"),
    beat("Acidic KMnO₄ ya K₂Cr₂O₇ aldehyde ko aur oxidise karke acid bana dete hain.", "एसिडिक परमैंगनेट या डाइक्रोमेट एल्डिहाइड को और ऑक्सिडाइज़ करके एसिड बना देते हैं।", acid, "KMnO₄/H⁺ → CH₃COOH"),
    pred(beat("Ab 3° alcohol socho. Uske OH wale carbon par kitne H hain?", "अब टर्शियरी अल्कोहल सोचो। उसके ओ-एच वाले कार्बन पर कितने एच हैं?", acid, "(CH₃)₃COH"), "3° alcohol oxidise hoga (normal condition)?", ["Haan, ketone banega", "Nahi"], 1, "α H hai hi nahi, C=O banane ko C–C todna padega."),
    beat("Isliye 3° alcohol normal condition mein oxidise nahi hota. 2° alcohol ketone par rukta hai.", "इसलिए टर्शियरी अल्कोहल ऑक्सिडाइज़ नहीं होता। सेकेंडरी अल्कोहल कीटोन पर रुकता है।", acid, "1° → aldehyde → acid | 2° → ketone | 3° → ✗")
  ] };
  const cu1 = mol("a:CH₃@0.5,1.4 b:C@2,1.4 m:CH₃@2,0.1 h:H@2,2.7 o:O@3.3,1.4 q:H@4.4,1.4", "a-b b-m b-h b-o o-q");
  const cu2 = mol("a:CH₃@0.5,1.4 b:C@2,1.4 m:CH₃@2,0.1 h:H@3.6,2.7 o:O@3.3,1.4 q:H@4.4,2.7", "a-b b-m b=o h-q");
  const t1 = mol("a:CH₃@0.5,1.4 b:C@2,1.4 m:CH₃@2,0.1 h:CH₃@2,2.7 o:OH@3.4,1.4 q:H@0.5,2.7", "a-b b-m b-h b-o a-q");
  const t2 = mol("a:CH₂@0.5,1.4 b:C@2,1.4 m:CH₃@2,0.1 h:CH₃@2,2.7 o:OH@4,0.4 q:H@4.9,0.4", "a=b b-m b-h o-q");
  LESSONS.copper = { title: "Garam copper, 573 K: JEE ka favourite", beats: [
    beat("2° alcohol ki bhaap ko 573 K par copper se guzaarte hain.", "सेकेंडरी अल्कोहल की भाप को गर्म कॉपर से गुज़ारते हैं।", cu1, "(CH₃)₂CHOH, Cu, 573 K"),
    beat("Do H nikal kar H₂ gas bante hain, aur ketone banta hai. Isko dehydrogenation kehte hain.", "दो एच निकलकर हाइड्रोजन गैस बनते हैं, और कीटोन बनता है।", cu2, "→ CH₃COCH₃ + H₂"),
    pred(beat("Ab 3° alcohol bhejo. OH wale carbon par H nahi hai.", "अब टर्शियरी अल्कोहल भेजो। ओ-एच वाले कार्बन पर एच नहीं है।", t1, "(CH₃)₃COH, Cu, 573 K"), "3° alcohol se kya banega?", ["Ketone", "Alkene", "Kuch nahi"], 1, "α H nahi, isliye dehydrogenation ki jagah dehydration."),
    beat("Padosi carbon ka H aur OH nikal kar paani bante hain: alkene milta hai.", "पड़ोसी कार्बन का एच और ओ-एच निकलकर पानी बनते हैं: एल्कीन मिलता है।", t2, "→ (CH₃)₂C=CH₂ + H₂O")
  ] };
  const e0 = mol("a:CH₃@0.3,1.4 b:CH₂@1.6,1.4 o:OH@3,1.4 h:H⁺@4.3,1.4", "a-b b-o");
  const e1 = mol("a:CH₃@0.3,1.4 b:CH₂@1.6,1.4 o:OH₂⁺@3,1.4", "a-b b-o");
  const e2 = mol("a:CH₂@0.3,1.4 k:H@0.3,0.1 b:CH₂⁺@1.6,1.4 o:H₂O@4,1.4", "a-b a-k");
  const e3 = mol("a:CH₂@0.3,1.4 k:H⁺@0.3,0.1 b:CH₂@1.6,1.4 o:H₂O@4,1.4", "a=b");
  const ether = mol("a:C₂H₅@0.8,1.4 b:O@2.2,1.4 o:C₂H₅@3.6,1.4", "a-b b-o");
  LESSONS.dehydration = { title: "Conc. H₂SO₄: 443 K par alkene, 413 K par ether", beats: [
    beat("Ethanol aur acid. Pehle oxygen H⁺ pakadta hai.", "एथेनॉल और एसिड। पहले ऑक्सीजन एच प्लस पकड़ता है।", e0, "step 1: protonation", [["o", "h"]]),
    beat("Phir paani nikalta hai. Yeh sabse dheema step hai.", "फिर पानी निकलता है। ये सबसे धीमा स्टेप है।", e1, "step 2: slow", [["b-o", "o"]]),
    beat("Padosi carbon se H⁺ nikalta hai, uske electron double bond banate hain.", "पड़ोसी कार्बन से एच प्लस निकलता है, उसके इलेक्ट्रॉन डबल बॉन्ड बनाते हैं।", e2, "step 3", [["a-k", "a-b"]]),
    beat("443 K par ethene gas. Acid wapas mil gaya.", "चार सौ तैंतालीस केल्विन पर एथीन गैस। एसिड वापस मिल गया।", e3, "443 K: CH₂=CH₂ + H₂O"),
    pred(beat("Temperature ghata kar 413 K karo aur alcohol zyada rakho.", "तापमान घटाकर चार सौ तेरह केल्विन करो और अल्कोहल ज़्यादा रखो।", e0, "413 K, excess alcohol"), "Ab mukhya product?", ["Ethene", "Ethoxyethane", "Ethanal"], 1, "Doosra alcohol molecule attack karta hai (SN2)."),
    beat("Do alcohol jud kar ether banate hain. Dehydration ki aasani: 3° sabse zyada, phir 2°, phir 1°.", "दो अल्कोहल जुड़कर ईथर बनाते हैं।", ether, "413 K: C₂H₅OC₂H₅  |  aasani 3° > 2° > 1°")
  ] };
}

{ // phenol
  const ph = (extra = "", bonds = "") => mol("r:ring@1.8,1.5 o:OH@3.3,1.5 " + extra, "r-o " + bonds);
  const cum = mol("r:ring@1,1.5 c:CH(CH₃)₂@2.8,1.5 x:O₂@4.2,0.3", "r-c");
  const hp = mol("r:ring@1,1.5 c:C(CH₃)₂@2.8,1.5 x:OOH@2.8,0.2", "r-c c-x");
  const out = mol("r:ring@0.8,1.5 x:OH@2.2,1.5 c:(CH₃)₂CO@3.9,1.5", "r-x");
  const clb = mol("r:ring@1.8,1.5 o:Cl@3.3,1.5", "r-o"), na = mol("r:ring@1.8,1.5 o:ONa@3.3,1.5", "r-o");
  LESSONS.phenolprep = { title: "Phenol banane ke raaste", beats: [
    beat("Chlorobenzene ka C–Cl bahut mazboot hai.", "क्लोरोबेंज़ीन का सी-सी एल बहुत मज़बूत है।", clb, "C₆H₅Cl"),
    beat("NaOH ke saath 623 K aur 320 atm lagta hai, tab sodium phenoxide banta hai. Phir acid se phenol.", "बहुत ज़्यादा तापमान और दबाव लगता है, तब सोडियम फ़ीनॉक्साइड बनता है। फिर एसिड से फ़ीनॉल।", na, "NaOH, 623 K, 320 atm, phir H⁺"),
    beat("Duniya ka zyada phenol cumene se banta hai. Hawa ka O₂ isko oxidise karta hai.", "दुनिया का ज़्यादा फ़ीनॉल क्यूमीन से बनता है। हवा का ऑक्सीजन इसे ऑक्सिडाइज़ करता है।", cum, "cumene + O₂"),
    beat("Cumene hydroperoxide bana.", "क्यूमीन हाइड्रोपरॉक्साइड बना।", hp, "cumene hydroperoxide"),
    beat("Dilute acid se phenol aur acetone, dono kaam ke.", "डाइल्यूट एसिड से फ़ीनॉल और एसीटोन, दोनों काम के।", out, "→ C₆H₅OH + CH₃COCH₃"),
    beat("Lab mein diazonium salt ko garam paani mein daal kar bhi phenol milta hai, aur benzenesulphonic acid se bhi.", "लैब में डायज़ोनियम सॉल्ट को गर्म पानी में डालकर भी फ़ीनॉल मिलता है।", ph(), "C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl")
  ] };
  const rich = ph(), tri = ph("a:Br@1.8,0 b:Br@1.8,3 p:Br@0.2,1.5", "r-a r-b r-p");
  const mono = ph("p:NO₂@0.2,1.5", "r-p"), picric = ph("a:NO₂@1.8,0 b:NO₂@1.8,3 p:NO₂@0.2,1.5", "r-a r-b r-p");
  LESSONS.phenolring = { title: "Phenol ki ring itni reactive kyun", beats: [
    beat("OH ke oxygen ka lone pair ring mein electron bhejta hai.", "ओ-एच के ऑक्सीजन का लोन पेयर रिंग में इलेक्ट्रॉन भेजता है।", rich, "+R effect", [["o", "r-o"]]),
    beat("Ortho aur para jagah electron se bhar jati hain. Electrophile wahin aata hai.", "ऑर्थो और पैरा जगह इलेक्ट्रॉन से भर जाती हैं। इलेक्ट्रोफ़ाइल वहीं आता है।", rich, "o/p directing, activating"),
    pred(beat("Ab bromine water daalo.", "अब ब्रोमीन वॉटर डालो।", rich, "phenol + Br₂/H₂O"), "Kitne Br lagenge?", ["Ek", "Do", "Teen"], 2, "Paani mein phenoxide banta hai jo bahut reactive hai."),
    beat("Teeno jagah Br: 2,4,6-tribromophenol, safed precipitate. CS₂ mein, thande par, sirf ek Br lagta.", "तीनों जगह ब्रोमीन: सफ़ेद प्रेसिपिटेट। सी एस टू में सिर्फ़ एक ब्रोमीन लगता।", tri, "safed ppt ↓"),
    beat("Dilute HNO₃ se ortho aur para nitrophenol. Ortho steam mein ud jata hai, kyunki uska H-bond apne andar hai.", "डाइल्यूट नाइट्रिक एसिड से ऑर्थो और पैरा नाइट्रोफ़ीनॉल। ऑर्थो भाप में उड़ जाता है।", mono, "o- + p-nitrophenol"),
    beat("Conc. HNO₃ se teen nitro group: picric acid.", "कॉन्सन्ट्रेटेड नाइट्रिक एसिड से तीन नाइट्रो ग्रुप: पिक्रिक एसिड।", picric, "2,4,6-trinitrophenol")
  ] };
  const pox = mol("r:ring@1.8,1.5 o:O⁻@3.3,1.5 e:CO₂@2.6,0", "r-o");
  const sal = mol("r:ring@1.8,1.5 o:OH@3.3,1.5 e:COOH@2.6,0", "r-o r-e");
  const carb = mol("r:ring@1.8,1.5 o:O⁻@3.3,1.5 e::CCl₂@2.6,0", "r-o");
  const ald = mol("r:ring@1.8,1.5 o:OH@3.3,1.5 e:CHO@2.6,0", "r-o r-e");
  LESSONS.named = { title: "Kolbe aur Reimer-Tiemann: dono ortho par", beats: [
    beat("Pehle NaOH se phenoxide banate hain. Woh phenol se bhi zyada reactive hai.", "पहले सोडियम हाइड्रॉक्साइड से फ़ीनॉक्साइड बनाते हैं।", pox, "C₆H₅O⁻"),
    beat("Isliye kamzor electrophile CO₂ bhi ring par attack kar leta hai.", "इसलिए कमज़ोर इलेक्ट्रोफ़ाइल कार्बन डाइऑक्साइड भी रिंग पर अटैक कर लेता है।", pox, "Kolbe", [["r", "e"]]),
    beat("Acid daalne par salicylic acid. Isi se aspirin banti hai.", "एसिड डालने पर सैलिसिलिक एसिड। इसी से एस्पिरिन बनती है।", sal, "salicylic acid"),
    pred(beat("Ab CO₂ ki jagah chloroform aur NaOH lo.", "अब क्लोरोफ़ॉर्म और सोडियम हाइड्रॉक्साइड लो।", carb, "CHCl₃ + NaOH"), "Attack karne wala electrophile?", ["Cl⁺", ":CCl₂", "CHO⁺"], 1, "Base CHCl₃ se HCl nikaal kar dichlorocarbene banata hai."),
    beat("Dichlorocarbene ortho par judta hai, hydrolysis ke baad CHO group.", "डाइक्लोरोकार्बीन ऑर्थो पर जुड़ता है, हाइड्रोलिसिस के बाद सी एच ओ ग्रुप।", ald, "Reimer-Tiemann → salicylaldehyde")
  ] };
}

{ // ethers
  const w0 = mol("a:C₂H₅@0,1.4 o:O⁻@1.2,1.4 c:CH₃@2.9,1.4 x:Br@4.2,1.4", "a-o c-x");
  const w1 = mol("a:C₂H₅@0,1.4 o:O@1.4,1.4 c:CH₃@2.7,1.4 x:Br⁻@4.5,1.4", "a-o o-c");
  const t0 = mol("o:CH₃O⁻@0,0.4 h:H@0.9,2 a:CH₂@1.8,2.6 c:C@3,1.6 m:CH₃@3,0.3 n:CH₃@4.4,1.6 x:Br@4.2,2.9", "h-a a-c c-m c-n c-x");
  const t1 = mol("o:CH₃OH@0,0.4 a:CH₂@1.8,2.6 c:C@3,1.6 m:CH₃@3,0.3 n:CH₃@4.4,1.6 x:Br⁻@4.8,3", "a=c c-m c-n");
  LESSONS.williamson = { title: "Williamson synthesis aur uska trap", beats: [
    beat("Alkoxide ion achha nucleophile hai. Saamne 1° alkyl halide.", "एल्कॉक्साइड आयन अच्छा न्यूक्लियोफ़ाइल है। सामने प्राइमरी एल्काइल हेलाइड।", w0, "C₂H₅ONa + CH₃Br"),
    beat("O⁻ carbon par peeche se attack karta hai, Br nikalta hai. Yeh SN2 hai.", "ओ माइनस कार्बन पर पीछे से अटैक करता है, ब्रोमीन निकलता है।", w0, "SN2", [["o", "c"], ["c-x", "x"]]),
    beat("Unsymmetrical ether ban gaya.", "अनसिमेट्रिकल ईथर बन गया।", w1, "C₂H₅–O–CH₃ + NaBr"),
    pred(beat("Ab ulta karo: CH₃ONa aur tert-butyl bromide.", "अब उल्टा करो।", t0, "CH₃ONa + (CH₃)₃CBr"), "Mukhya product?", ["Ether", "Alkene", "Alcohol"], 1, "3° carbon tak pahunchna mushkil; alkoxide base ban jata hai."),
    beat("Alkoxide beta H kheench leta hai, aur 2-methylpropene banta hai. Ether nahi.", "एल्कॉक्साइड बीटा एच खींच लेता है, और एल्कीन बनता है।", t0, "elimination", [["o", "h"], ["h-a", "a-c"], ["c-x", "x"]]),
    beat("Rule: Williamson mein halide hamesha 1° lo, bhaari group alkoxide mein rakho.", "नियम: हेलाइड हमेशा प्राइमरी लो।", t1, "1° halide + (koi bhi) alkoxide")
  ] };
  const an = mol("r:ring@0.5,1.4 o:O@1.9,1.4 c:CH₃@3.1,1.4 h:H⁺@1.9,0.1 i:I⁻@4.5,1.4", "r-o o-c");
  const anp = mol("r:ring@0.5,1.4 o:O⁺@1.9,1.4 c:CH₃@3.1,1.4 h:H@1.9,0.1 i:I⁻@4.5,1.4", "r-o o-c o-h");
  const end = mol("r:ring@0.5,1.4 o:O@1.9,1.4 c:CH₃@3.3,2.2 h:H@1.9,0.1 i:I@4.5,2.2", "r-o c-i o-h");
  LESSONS.cleave = { title: "Anisole + HI: kaunsa bond tootega", beats: [
    beat("Ether bahut kam reactive hai. Garam conc. HI chahiye.", "ईथर बहुत कम रिएक्टिव है। गर्म कॉन्सन्ट्रेटेड एच आई चाहिए।", an, "C₆H₅OCH₃ + HI"),
    beat("Pehle oxygen H⁺ pakadta hai.", "पहले ऑक्सीजन एच प्लस पकड़ता है।", an, "step 1", [["o", "h"]]),
    pred(beat("Ab I⁻ attack karega. Do raaste hain.", "अब आई माइनस अटैक करेगा।", anp, "oxonium ion"), "I⁻ kaunse carbon par jayega?", ["Ring wale", "CH₃ wale"], 1, "Ring–O bond mein double bond jaisa character hai; woh nahi tootta."),
    beat("I⁻ CH₃ par SN2 attack karta hai, O–CH₃ bond tootta hai.", "आई माइनस मिथाइल पर अटैक करता है, ओ-मिथाइल बॉन्ड टूटता है।", anp, "SN2", [["i", "c"], ["o-c", "o"]]),
    beat("Phenol aur iodomethane. Iodobenzene kabhi nahi banta.", "फ़ीनॉल और आयोडोमेथेन। आयोडोबेंज़ीन कभी नहीं बनता।", end, "C₆H₅OH + CH₃I"),
    beat("Agar ek group 3° ho, to 3° halide banta hai, kyunki raasta SN1 ban jata hai.", "अगर एक ग्रुप टर्शियरी हो, तो टर्शियरी हेलाइड बनता है।", end, "3° group → (CH₃)₃CI")
  ] };
}

// Unit 7 topics. quiz = [question, options, right index, explanation, lesson to replay, line number (from 0)]
const U7 = { ncert: "Class 12, Unit 7", read: "read-alcohols.html" };
const TOPICS = {
  pehchaan: { ...U7, title: "Alcohol, Phenol, Ether: pehchaan",
    hook: ["Sanitizer, aspirin banane wala phenol, aur purana anaesthetic ether. Teeno mein oxygen hai, phir fark kya?", "Fark yeh hai ki oxygen kisse juda hai: sp³ carbon aur H (alcohol), ring aur H (phenol), ya dono taraf carbon (ether)."],
    lessons: ["families", "classify"],
    quiz: [
      ["(CH₃)₂CHCH₂OH kaunsa alcohol hai?", ["1°", "2°", "3°"], 0, "OH wale carbon (CH₂) se sirf ek carbon juda hai.", "classify", 1],
      ["C₆H₅CH₂OH kya hai?", ["Phenol", "Alcohol", "Ether"], 1, "OH ring par seedha nahi, CH₂ par hai: benzyl alcohol.", "families", 0],
      ["Sabse chhota C–O bond kisme?", ["Methanol", "Phenol", "Methoxymethane"], 1, "Resonance se partial double bond.", "families", 1],
      ["CH₃OCH₂CH₂CH₃ ka IUPAC naam?", ["1-Methoxypropane", "Propoxymethane", "Methyl propanol"], 0, "Bada group parent, chhota alkoxy.", "families", 3]],
    card: [["Alcohol", "–OH sp³ carbon par. 1°/2°/3° us carbon se jude carbons se"], ["Phenol", "–OH seedha ring par; C–O 136 pm"], ["Ether", "R–O–R′; symmetrical ya unsymmetrical"], ["Naam", "-ol suffix; ether mein alkoxy prefix"]] },

  banana: { ...U7, title: "Alcohol banana",
    hook: ["Ek hi alkene, propene, se do alag alcohol kaise banayein: propan-1-ol aur propan-2-ol?", "Acid + paani se propan-2-ol (Markovnikov). Hydroboration–oxidation se propan-1-ol."],
    lessons: ["hydration", "hydroboration", "reduction", "acidred", "grignard", "industry"],
    lab: { chapter: "carbonyl", full: "ch-carbonyl.html", compounds: ["hcho", "etal", "prone", "meacid"], reagents: ["nabh4", "lah", "h2", "grig"] },
    quiz: [
      ["Propene + (BH₃)₂, phir H₂O₂/NaOH se?", ["Propan-1-ol", "Propan-2-ol", "Propane"], 0, "Boron kinare wale carbon par jata hai, wahin OH aata hai.", "hydroboration", 3],
      ["2-Methylpropan-2-ol banane ke liye CH₃MgBr kisse milayein?", ["HCHO", "CH₃CHO", "CH₃COCH₃"], 2, "Ketone se 3° alcohol.", "grignard", 11],
      ["Kaunsa reagent –COOH ko reduce nahi karta?", ["LiAlH₄", "NaBH₄", "B₂H₆"], 1, "NaBH₄ mild hai.", "acidred", 1],
      ["Acid catalysed hydration ka intermediate?", ["Carbanion", "Carbocation", "Free radical"], 1, "π bond H⁺ leta hai, carbocation banta hai.", "hydration", 3],
      ["Butan-2-ol kis carbonyl ke reduction se milega?", ["Butanal", "Butanone", "Propanone"], 1, "2° alcohol ketone se.", "reduction", 7]],
    card: [["Alkene + H₂O/H⁺", "Markovnikov alcohol, carbocation se"], ["(BH₃)₂ phir H₂O₂/OH⁻", "Anti-Markovnikov alcohol"], ["Aldehyde / ketone + [H]", "1° / 2° (NaBH₄, LiAlH₄, H₂/Ni)"], ["Acid / ester", "1° (LiAlH₄; industry mein ester + H₂)"], ["RMgX", "HCHO → 1°, RCHO → 2°, R₂CO → 3°"], ["Industry", "CO + 2H₂ → CH₃OH; glucose → ethanol (zymase)"]] },

  acidity: { ...U7, title: "Acidity, H-bonding aur O–H wali reactions",
    hook: ["Phenol NaOH mein ghul jata hai, ethanol ke saath NaOH kuch nahi karta. Dono mein –OH hai, phir kyun?", "Phenoxide ion ka charge ring mein phail jata hai, isliye woh stable hai aur phenol zyada acidic."],
    lessons: ["sodium", "alkylacid", "phenolacid", "hbond", "ester"],
    lab: { chapter: "alcohols", full: "ch-alcohols.html", compounds: ["etoh", "ipa", "tbu", "phenol"], reagents: ["na", "naoh", "nahco3", "acoh", "ac2o"] },
    quiz: [
      ["Sabse zyada acidic?", ["Ethanol", "Phenol", "p-Nitrophenol"], 2, "NO₂ charge ko aur phailata hai.", "phenolacid", 4],
      ["Sabse kam acidic?", ["1° alcohol", "2° alcohol", "3° alcohol"], 2, "Teen +I group alkoxide ko unstable karte hain.", "alkylacid", 2],
      ["Ethanol ka b.p. methoxymethane se zyada kyun?", ["Zyada mass", "Hydrogen bonding", "Zyada branching"], 1, "Dono ka mass same hai; sirf ethanol mein O–H.", "hbond", 2],
      ["Na ke saath alcohol mein kaunsa bond tootta hai?", ["O–H", "C–O", "C–C"], 0, "Alkoxide aur H₂.", "sodium", 2],
      ["Esterification mein paani hataane se?", ["Ester ghatta hai", "Ester badhta hai", "Koi asar nahi"], 1, "Equilibrium aage khisakta hai.", "ester", 3]],
    card: [["Acidity", "p-nitrophenol > phenol > p-cresol > H₂O > 1° > 2° > 3°"], ["pKa", "p-nitrophenol 7.1, phenol 10.0, ethanol 15.9"], ["Na", "Alkoxide + H₂"], ["NaOH", "Phenol haan, alcohol nahi"], ["Ester", "Acid/anhydride (H⁺), acid chloride (pyridine)"], ["B.p.", "H-bonding se alcohol > ether, alkane"]] },

  co: { ...U7, title: "C–O todna, dehydration, oxidation",
    hook: ["Teen bottle mein 1°, 2° aur 3° alcohol hain, label gayab. Pehchaanoge kaise?", "Lucas test: 3° turant dhundhla, 2° kuch minute mein, 1° room temperature par nahi."],
    lessons: ["lucas", "dehydration", "oxidation", "copper"],
    lab: { chapter: "alcohols", full: "ch-alcohols.html", compounds: ["etoh", "ipa", "tbu"], reagents: ["lucas", "s413", "s443", "pcc", "kmno4", "cu", "socl2"] },
    quiz: [
      ["Ethanol se sirf ethanal chahiye. Reagent?", ["KMnO₄/H⁺", "PCC", "LiAlH₄"], 1, "PCC aldehyde par rukta hai.", "oxidation", 2],
      ["(CH₃)₃COH, Cu, 573 K se?", ["Ketone", "2-Methylpropene", "Aldehyde"], 1, "α H nahi, dehydration.", "copper", 3],
      ["Dehydration sabse aasan?", ["1°", "2°", "3°"], 2, "Sabse stable carbocation.", "dehydration", 5],
      ["Lucas test mein turbidity kiski?", ["Alkyl chloride", "Alkene", "ZnCl₂"], 0, "R–Cl paani mein nahi ghulta.", "lucas", 4],
      ["Ethanol + conc. H₂SO₄, 413 K se?", ["Ethene", "Ethoxyethane", "Ethyl hydrogensulphate"], 1, "SN2 se ether.", "dehydration", 5]],
    card: [["Lucas", "3° turant, 2° ~5 min, 1° nahi"], ["443 K", "Alkene (carbocation)"], ["413 K", "Ether (SN2)"], ["PCC", "1° → aldehyde"], ["KMnO₄/H⁺", "1° → acid, 2° → ketone"], ["Cu 573 K", "1° → aldehyde, 2° → ketone, 3° → alkene"], ["SOCl₂", "Sabse saaf R–Cl (SO₂, HCl gas)"]] },

  phenol: { ...U7, title: "Phenol: banana aur reactions",
    hook: ["Benzene par bromine lagane ko FeBr₃ chahiye, par phenol par bromine water bina catalyst teen Br laga deta hai. Kyun?", "OH ka lone pair ring ko electron se bhar deta hai, isliye ring bahut reactive hai."],
    lessons: ["phenolprep", "phenolring", "named"],
    lab: { chapter: "alcohols", full: "ch-alcohols.html", compounds: ["phenol"], reagents: ["br2", "br2cs2", "hno3d", "hno3c", "kolbe", "rt", "zn", "dichro", "fecl3"] },
    quiz: [
      ["Phenol + Br₂ water se?", ["o-Bromophenol", "2,4,6-Tribromophenol", "Bromobenzene"], 1, "Safed precipitate.", "phenolring", 3],
      ["Reimer-Tiemann ka electrophile?", [":CCl₂", "CO₂", "NO₂⁺"], 0, "Dichlorocarbene.", "named", 4],
      ["Kolbe reaction ka product?", ["Salicylaldehyde", "Salicylic acid", "Picric acid"], 1, "CO₂ judta hai, –COOH.", "named", 2],
      ["Cumene process mein phenol ke saath?", ["Acetone", "Acetaldehyde", "Ethanol"], 0, "Dono bechne layak.", "phenolprep", 4],
      ["Kaunsa isomer steam volatile?", ["o-Nitrophenol", "p-Nitrophenol"], 0, "Intramolecular H-bond.", "phenolring", 4]],
    card: [["Banana", "C₆H₅Cl/NaOH; sulphonic acid; diazonium; cumene"], ["Br₂ water", "Tribromophenol, safed ppt"], ["Br₂/CS₂", "Monobromo"], ["HNO₃", "dil: o+p; conc: picric acid"], ["Kolbe", "Salicylic acid"], ["Reimer-Tiemann", "Salicylaldehyde, :CCl₂"], ["Zn dust", "Benzene"], ["Chromic acid", "Benzoquinone"]] },

  ether: { ...U7, title: "Ethers",
    hook: ["tert-Butyl methyl ether banana hai. CH₃ONa + tert-butyl bromide lo to ether banta hi nahi. Kyun?", "3° halide par SN2 nahi hota; alkoxide base ban kar alkene bana deta hai. Ulta jodo: (CH₃)₃CONa + CH₃Br."],
    lessons: ["williamson", "cleave"],
    lab: { chapter: "alcohols", full: "ch-alcohols.html", compounds: ["ether", "anisole"], reagents: ["na", "hi", "hbr", "hno3c", "br2cs2", "mecl", "accl_al", "o2"] },
    quiz: [
      ["Anisole + HI se?", ["C₆H₅I + CH₃OH", "C₆H₅OH + CH₃I", "C₆H₆ + CH₃I"], 1, "Aryl–O bond nahi tootta.", "cleave", 4],
      ["Williamson ke liye halide kaisa ho?", ["1°", "2°", "3°"], 0, "SN2 ke liye khula carbon.", "williamson", 5],
      ["Ether Na se react kyun nahi karta?", ["O–H nahi hai", "Na reactive nahi", "Ether solid hai"], 0, "Dene layak acidic H nahi.", "cleave", 0],
      ["(CH₃)₃C–O–CH₃ + HI se iodide kaunsa?", ["CH₃I", "(CH₃)₃CI"], 1, "SN1: stable 3° carbocation.", "cleave", 5]],
    card: [["Banana", "Alcohol dehydration (413 K, 1°); Williamson (SN2)"], ["Trap", "3° halide + alkoxide → alkene"], ["HI/HBr", "HI > HBr > HCl; chhote group par X (SN2)"], ["3° group", "3° halide (SN1)"], ["Aryl ether", "Phenol + alkyl halide"], ["Ring", "–OR o/p director"]] }
};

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

// Class 11, Unit 8: Organic Chemistry: Basic Principles and Techniques
{
const U = "Class 11, Unit 8", R = "read-basics.html";
const ch4 = mol("c:C@2,1.5 a:H@2,0.2 b:H@0.7,1.8 d:H@2.9,2.6 e:H@3.3,1", "c-a c-b c-d c-e");
const ethene = mol("c:C@1.5,1.5 d:C@2.9,1.5 a:H@0.5,0.6 b:H@0.5,2.4 e:H@3.9,0.6 f:H@3.9,2.4", "c=d c-a c-b d-e d-f");
const ethyne = row("H C C H", "-#-", 1.5);

addLesson("hybrid", "sp³, sp², sp: shape kaise banti hai", [
  ["Carbon char bond banata hai. Methane mein char H char konon mein jate hain: tetrahedral shape, 109.5 degree.", "कार्बन चार बॉन्ड बनाता है। मीथेन में चार हाइड्रोजन चार कोनों में जाते हैं: टेट्राहेड्रल आकार।", ch4, "sp³, tetrahedral, 109.5°"],
  ["Ethene mein har carbon sirf teen atom se juda hai. Teeno ek plane mein, 120 degree.", "एथीन में हर कार्बन सिर्फ़ तीन एटम से जुड़ा है। तीनों एक प्लेन में।", ethene, "sp², planar, 120°"],
  ["Ethyne mein har carbon do atom se juda hai. Seedhi line, 180 degree.", "एथाइन में हर कार्बन दो एटम से जुड़ा है। सीधी लाइन।", ethyne, "sp, linear, 180°"],
  ["Sawaal: in mein se kiska C–H hydrogen sabse aasani se H⁺ banega?", "सवाल: किसका हाइड्रोजन सबसे आसानी से निकलेगा?", ethyne, "s-character: 25%, 33%, 50%", null, ["Sabse acidic H kiska?", ["Methane", "Ethene", "Ethyne"], 2, "sp carbon mein 50% s-character, woh sabse electronegative."]],
  ["Zyada s-character matlab electron nucleus ke paas: bond chhota, mazboot, aur carbon zyada electronegative.", "ज़्यादा एस कैरेक्टर मतलब इलेक्ट्रॉन न्यूक्लियस के पास: बॉन्ड छोटा और मज़बूत।", ethyne, "sp > sp² > sp³ (electronegativity)"]
]);
addLesson("draw", "Ek molecule, teen tarah likhna", [
  ["Complete formula mein har bond dikhta hai. Yeh ethanol hai.", "कम्प्लीट फ़ॉर्मूला में हर बॉन्ड दिखता है। ये एथेनॉल है।", mol("c:C@1,1.5 d:C@2.3,1.5 o:O@3.6,1.5 h:H@4.7,1.5 a:H@0,1.5 b:H@1,0.2 e:H@1,2.8 f:H@2.3,0.2 g:H@2.3,2.8", "c-d d-o o-h c-a c-b c-e d-f d-g"), "complete structure"],
  ["Condensed formula mein H ko carbon ke saath chipka dete hain.", "कन्डेन्स्ड फ़ॉर्मूला में हाइड्रोजन को कार्बन के साथ लिखते हैं।", row("CH₃ CH₂ OH"), "CH₃CH₂OH"],
  ["Bond-line mein C aur uske H likhte hi nahi. Har kona aur sira ek carbon hai.", "बॉन्ड लाइन में कार्बन और उसके हाइड्रोजन लिखते ही नहीं। हर कोना एक कार्बन है।", mol("a:•@1,2 b:•@2.2,1.2 o:OH@3.4,2", "a-b b-o"), "zig-zag line + OH"]
]);

const mp = mol("a:CH₃@0,1.2 b:CH@1.2,1.2 c:CH₂@2.4,1.2 d:CH₂@3.6,1.2 e:CH₃@4.8,1.2 m:CH₃@1.2,2.6", "a-b b-c c-d d-e b-m");
addLesson("iupac", "IUPAC naam, chaar kadam mein", [
  ["Pehla kadam: sabse lambi carbon chain dhoondo. Yahan paanch carbon: pentane.", "पहला कदम: सबसे लंबी कार्बन चेन ढूँढो। यहाँ पाँच कार्बन: पेन्टेन।", mp, "chain = 5 C → pentane"],
  ["Doosra kadam: us sire se number do jahan se branch ko chhota number mile.", "दूसरा कदम: उस सिरे से नंबर दो जहाँ से ब्रांच को छोटा नंबर मिले।", mp, "left se: branch C-2 | right se: C-4", null, ["Naam kya hoga?", ["4-Methylpentane", "2-Methylpentane", "Isohexane"], 1, "Lowest locant: 2."]],
  ["Teesra: branch ka naam aur number aage lagao.", "तीसरा: ब्रांच का नाम और नंबर आगे लगाओ।", mp, "2-methylpentane"],
  ["Chautha: functional group ho to wahi suffix banta hai, aur numbering use chhota number deti hai.", "चौथा: फ़ंक्शनल ग्रुप हो तो वही सफ़िक्स बनता है।", mol("a:CH₃@0,1.2 b:CO@1.2,1.2 c:CH₂@2.4,1.2 d:CH₂@3.6,1.2 e:CH₂@4.8,1.2 f:OH@6,1.2", "a-b b-c c-d d-e e-f"), "HOCH₂CH₂CH₂COCH₃ = 5-hydroxypentan-2-one"],
  ["Priority yaad rakho: acid sabse upar, phir ester, amide, nitrile, aldehyde, ketone, alcohol, amine.", "प्रायोरिटी याद रखो: एसिड सबसे ऊपर।", apart("COOH CHO CO OH NH₂"), "–COOH > –COOR > –CONH₂ > –CN > –CHO > C=O > –OH > –NH₂"]
]);

const cis = mol("c:C@1.5,1.5 d:C@2.9,1.5 a:CH₃@0.4,0.4 b:H@0.4,2.6 e:CH₃@4,0.4 f:H@4,2.6", "c=d c-a c-b d-e d-f");
const trans = mol("c:C@1.5,1.5 d:C@2.9,1.5 a:CH₃@0.4,0.4 b:H@0.4,2.6 f:H@4,0.4 e:CH₃@4,2.6", "c=d c-a c-b d-e d-f");
addLesson("structiso", "Structural isomerism ke chaar roop", [
  ["Butan-1-ol, formula C₄H₁₀O.", "ब्यूटेन वन ऑल।", row("CH₃ CH₂ CH₂ CH₂ OH"), "butan-1-ol"],
  ["OH ki jagah badlo: position isomer.", "ओ-एच की जगह बदलो: पोज़ीशन आइसोमर।", mol("a0:CH₃@0,1.4 a1:CH₂@1.2,1.4 a2:CH@2.4,1.4 a3:CH₃@3.6,1.4 a4:OH@2.4,2.7", "a0-a1 a1-a2 a2-a3 a2-a4"), "butan-2-ol (position)"],
  ["Carbon chain ki shaakha badlo: chain isomer.", "कार्बन चेन की शाखा बदलो: चेन आइसोमर।", mol("a0:CH₃@0,1.4 a2:CH@1.2,1.4 a1:CH₃@1.2,2.7 a3:CH₂@2.4,1.4 a4:OH@3.6,1.4", "a0-a2 a2-a1 a2-a3 a3-a4"), "2-methylpropan-1-ol (chain)"],
  ["Oxygen ko chain ke beech daalo: ether. Alag functional group, to functional isomer.", "ऑक्सीजन को चेन के बीच डालो: ईथर।", row("CH₃ CH₂ O CH₂ CH₃"), "ethoxyethane (functional)"],
  ["Oxygen ke dono taraf alkyl badlo: methoxypropane. Yeh metamerism hai.", "ऑक्सीजन के दोनों तरफ़ एल्काइल बदलो: मेटामेरिज़्म।", row("CH₃ O CH₂ CH₂ CH₃"), "metamers"]
]);
addLesson("stereo", "Cis, trans aur chirality", [
  ["But-2-ene. Double bond ghoom nahi sakta. Dono CH₃ ek taraf: cis.", "ब्यूट टू ईन। डबल बॉन्ड घूम नहीं सकता। दोनों मिथाइल एक तरफ़: सिस।", cis, "cis-but-2-ene, μ = 0.33 D"],
  ["Ulti taraf: trans. Dipole aapas mein cancel, μ lagbhag zero.", "उल्टी तरफ़: ट्रांस। डाइपोल आपस में कैंसल।", trans, "trans-but-2-ene, μ ≈ 0"],
  ["Ab ek carbon par chaar alag group lagao. Yeh chiral carbon hai.", "अब एक कार्बन पर चार अलग ग्रुप लगाओ। ये काइरल कार्बन है।", mol("c:C@2,1.5 a:CH₃@2,0.2 b:C₂H₅@0.6,1.8 d:OH@3.4,1.2 e:H@2.6,2.8", "c-a c-b c-d c-e"), "chiral: butan-2-ol"],
  ["Iski mirror image upar rakhne par mel nahi khati, jaise aapke do haath. Dono enantiomer hain.", "इसकी मिरर इमेज ऊपर रखने पर मेल नहीं खाती। दोनों एनैन्शियोमर हैं।", mol("c:C@2,1.5 a:CH₃@2,0.2 b:C₂H₅@3.4,1.8 d:OH@0.6,1.2 e:H@1.4,2.8", "c-a c-b c-d c-e"), "mirror image"]
]);

addLesson("fission", "Bond do tarah se tootta hai", [
  ["Bond mein do electron hain.", "बॉन्ड में दो इलेक्ट्रॉन हैं।", row("CH₃ Br"), "CH₃–Br"],
  ["Heterolysis: dono electron Br le jata hai.", "हेटेरोलिसिस: दोनों इलेक्ट्रॉन ब्रोमीन ले जाता है।", row("CH₃ Br"), "heterolysis", [["a0-a1", "a1"]]],
  ["Carbocation aur bromide ion bane.", "कार्बोकैटायन और ब्रोमाइड आयन बने।", apart("CH₃⁺ Br⁻", 2.4), "CH₃⁺ + Br⁻"],
  ["Homolysis mein har atom ek electron leta hai: free radical.", "होमोलिसिस में हर एटम एक इलेक्ट्रॉन लेता है: फ्री रेडिकल।", apart("CH₃• Br•", 2.4), "CH₃• + Br•", null, ["Aadha (fishhook) teer kya dikhata hai?", ["Ek electron", "Do electron", "Proton"], 0, "Single electron movement."]]
]);
addLesson("nuel", "Nucleophile aur electrophile", [
  ["Nucleophile ke paas dene ke liye electron pair hai: OH⁻, CN⁻, NH₃, H₂O.", "न्यूक्लियोफ़ाइल के पास देने के लिए इलेक्ट्रॉन पेयर है।", apart("OH⁻ CN⁻ NH₃ H₂O"), "nucleophile = electron pair deta hai"],
  ["Electrophile electron ka bhookha hai: carbocation, NO₂⁺, BF₃, AlCl₃.", "इलेक्ट्रोफ़ाइल इलेक्ट्रॉन का भूखा है।", apart("CH₃⁺ NO₂⁺ BF₃ AlCl₃"), "electrophile = electron pair leta hai"],
  ["Teer hamesha electron wale se electron ke bhookhe ki taraf jata hai.", "तीर हमेशा इलेक्ट्रॉन वाले से भूखे की तरफ़ जाता है।", apart("OH⁻ CH₃⁺", 2.6), "Nu → E⁺", [["p0", "p1"]]],
  ["Ab BF₃ socho: boron ke paas sirf chhe electron.", "अब बी एफ़ थ्री सोचो।", apart("BF₃", 2), "BF₃", null, ["BF₃ kya hai?", ["Nucleophile", "Electrophile"], 1, "Incomplete octet, electron leta hai."]]
]);

addLesson("effects", "Inductive, resonance, hyperconjugation", [
  ["Cl electron kheenchta hai. Yeh khinchav σ bonds se aage jata hai: −I effect.", "क्लोरीन इलेक्ट्रॉन खींचता है। ये खिंचाव सिग्मा बॉन्ड से आगे जाता है।", row("CH₃ CH₂ CH₂ Cl"), "−I effect", [["a2", "a3"]]],
  ["Door jaate hi asar tezi se ghatta hai: δ+, phir δδ+, phir lagbhag zero.", "दूर जाते ही असर घटता है।", row("CH₃δδδ+ CH₂δδ+ CH₂δ+ Clδ−", "", 1.4, "a", 0, 1.5), "teen bond ke baad ≈ 0"],
  ["Resonance mein π electron ya lone pair ek se zyada jagah phail jate hain. Carboxylate ke dono O barabar.", "रेज़ोनेंस में इलेक्ट्रॉन एक से ज़्यादा जगह फैलते हैं।", mol("r:CH₃@0,1.4 c:C@1.4,1.4 a:O@2.6,0.3 b:O⁻@2.6,2.5", "r-c c=a c-b"), "resonance", [["b", "c-b"], ["c-a", "a"]]],
  ["Hyperconjugation: paas ke C–H bond ke electron khali p-orbital mein jhukte hain.", "हाइपरकॉन्जुगेशन: पास के सी-एच बॉन्ड के इलेक्ट्रॉन खाली ऑर्बिटल में झुकते हैं।", mol("h:H@0,0.2 a:CH₂@0.8,1.5 b:CH₂⁺@2.4,1.5", "h-a a-b"), "no-bond resonance", [["h-a", "b"]]],
  ["Jitne zyada α C–H, utni stability.", "जितने ज़्यादा अल्फ़ा सी-एच, उतनी स्टेबिलिटी।", apart("(CH₃)₃C⁺ (CH₃)₂CH⁺ C₂H₅⁺ CH₃⁺", 2), "9 > 6 > 3 > 0", null, ["Sabse stable carbocation?", ["Methyl", "Ethyl", "tert-Butyl"], 2, "9 hyperconjugative C–H aur teen +I group."]]
]);
addLesson("rxntypes", "Reaction ke chaar type", [
  ["Substitution: ek group gaya, doosra aaya.", "सब्स्टीट्यूशन: एक ग्रुप गया, दूसरा आया।", row("C₂H₅ OH"), "C₂H₅Br + OH⁻ → C₂H₅OH + Br⁻"],
  ["Addition: do molecule ek ban gaye.", "एडिशन: दो मॉलिक्यूल एक बन गए।", row("Br CH₂ CH₂ Br"), "CH₂=CH₂ + Br₂ → BrCH₂CH₂Br"],
  ["Elimination: chhota molecule nikla, double bond bana.", "एलिमिनेशन: छोटा मॉलिक्यूल निकला, डबल बॉन्ड बना।", row("CH₂ CH₂", "="), "C₂H₅Br → CH₂=CH₂ + HBr"],
  ["Rearrangement: atom apni jagah badalte hain, taaki zyada stable carbocation bane.", "रीअरेंजमेंट: एटम अपनी जगह बदलते हैं।", apart("1°C⁺ 2°C⁺", 2.6), "1° → 2° (H shift)", [["p0", "p1"]]]
]);

addLesson("purify", "Kaunsa method kab", [
  ["Camphor jaisa solid garam karne par seedha bhaap banta hai: sublimation.", "कपूर गर्म करने पर सीधा भाप बनता है: सब्लिमेशन।", apart("solid → vapour", 2), "sublimation"],
  ["Crystallisation: garam solvent mein ghulao, thanda karo, shuddh crystal nikle, gandagi solution mein rahi.", "क्रिस्टलाइज़ेशन: गर्म में घोलो, ठंडा करो।", apart("crystals impurity", 2.4), "solubility ka fark"],
  ["Distillation: boiling point door ho to simple, paas-paas ho to fractional.", "डिस्टिलेशन: उबाल बिंदु दूर हों तो सिंपल, पास हों तो फ्रैक्शनल।", apart("CHCl₃ aniline", 2.4), "334 K vs 457 K: simple"],
  ["Aniline steam ke saath udta hai aur paani mein nahi ghulta.", "एनिलीन भाप के साथ उड़ता है।", apart("aniline steam", 2.4), "steam distillation", null, ["Zyada garmi se tootne wale liquid ke liye?", ["Simple", "Reduced pressure", "Sublimation"], 1, "Pressure ghatao to kam temperature par ubalega."]],
  ["Chromatography mein components alag speed se chalte hain. Rf = substance ki doori bata solvent ki doori.", "क्रोमैटोग्राफी में हिस्से अलग स्पीड से चलते हैं।", apart("spot1 spot2 solvent", 2), "Rf = x / y"]
]);
addLesson("lassaigne", "Lassaigne test: kaunsa element chhupa hai", [
  ["Compound ko sodium ke saath fuse karte hain, taaki element ion ban jayein.", "कंपाउंड को सोडियम के साथ फ्यूज़ करते हैं।", apart("NaCN Na₂S NaX", 1.8), "sodium fusion extract"],
  ["Nitrogen: FeSO₄ aur acid ke baad Prussian blue rang.", "नाइट्रोजन: प्रशियन ब्लू रंग।", apart("CN⁻ Fe²⁺ blue", 1.8), "Fe₄[Fe(CN)₆]₃"],
  ["Sulphur: lead acetate se kaala PbS.", "सल्फ़र: काला लेड सल्फ़ाइड।", apart("S²⁻ Pb²⁺ PbS", 1.8), "kaala precipitate"],
  ["Halogen: pehle HNO₃, phir AgNO₃. Cl safed, Br halka peela, I peela.", "हैलोजन: पहले नाइट्रिक एसिड, फिर सिल्वर नाइट्रेट।", apart("AgCl AgBr AgI", 1.8), "safed | halka peela | peela", null, ["HNO₃ pehle kyun?", ["Rang ke liye", "CN⁻ aur S²⁻ hatane ke liye", "Garmi ke liye"], 1, "Yeh ions AgNO₃ test bigaad dete hain."]],
  ["N aur S dono ho to blood red rang, Prussian blue nahi.", "नाइट्रोजन और सल्फ़र दोनों हों तो खून जैसा लाल रंग।", apart("SCN⁻ Fe³⁺ red", 1.8), "[Fe(SCN)]²⁺"]
]);
addLesson("quant", "Kitna percent: combustion se Carius tak", [
  ["Compound ko jalao. Paani CaCl₂ pakadta hai, CO₂ KOH.", "कंपाउंड को जलाओ। पानी और कार्बन डाइऑक्साइड को अलग पकड़ो।", apart("CO₂ H₂O", 2.4), "%C = 12·m(CO₂)·100 / (44·m)"],
  ["Nitrogen ke liye Dumas: N₂ gas ka volume naapte hain.", "नाइट्रोजन के लिए ड्यूमा विधि: गैस का आयतन।", apart("N₂", 2), "%N = 28·V·100 / (22400·m)"],
  ["Kjeldahl: N ko NH₃ banakar acid mein sokhte hain. Nitro, azo, pyridine par kaam nahi karta.", "जेल्डाल: नाइट्रोजन को अमोनिया बनाकर एसिड में सोखते हैं।", apart("NH₃ H₂SO₄", 2.4), "%N = 1.4·M·2(V − V₁/2) / m", null, ["Kjeldahl kis par fail?", ["Aniline", "Nitrobenzene", "Urea"], 1, "Nitro group ka N ammonium sulphate nahi banta."]],
  ["Halogen: Carius tube mein AgX banao aur tolo.", "हैलोजन: कैरियस ट्यूब में सिल्वर हेलाइड बनाकर तोलो।", apart("AgX BaSO₄", 2.4), "%X = at.mass·m(AgX)·100 / (M(AgX)·m)"]
]);

addTopic("b-structure", U, R, "Carbon, shape aur structure likhna",
  ["Carbon se hi lakhon compound kyun bante hain?", "Catenation (carbon carbon se judta hai) aur char bond."], ["hybrid", "draw"],
  [["CH₂=C=CH₂ ke beech wale carbon ka hybridisation?", ["sp", "sp²", "sp³"], 0, "Do double bond, do hi partner.", "hybrid", 2],
   ["Sabse chhota C–H bond?", ["Ethane", "Ethene", "Ethyne"], 2, "Zyada s-character.", "hybrid", 4],
   ["Bond-line mein har kona kya hai?", ["H", "Carbon", "Oxygen"], 1, "Likha nahi, par carbon hai.", "draw", 2],
   ["Methane ka bond angle?", ["90°", "109.5°", "120°"], 1, "Tetrahedral.", "hybrid", 0]],
  [["sp³", "tetrahedral, 109.5°"], ["sp²", "planar, 120°"], ["sp", "linear, 180°"], ["Electronegativity", "sp > sp² > sp³"], ["Likhne ke tareeke", "complete, condensed, bond-line"], ["Classification", "acyclic, alicyclic, aromatic, heterocyclic; homologous series mein –CH₂ ka fark"]]);
addTopic("b-naming", U, R, "IUPAC nomenclature", ["Duniya mein crore compounds hain. Har ek ka alag naam kaise banta hai?", "IUPAC ke rules se: naam padh kar structure ban jata hai."], ["iupac"],
  [["CH₃CH(CH₃)CH₂CH₃?", ["2-Methylbutane", "3-Methylbutane", "Pentane"], 0, "Chhota number.", "iupac", 1],
   ["CH₃CH(OH)CH₂CHO ka naam?", ["3-Hydroxybutanal", "2-Hydroxybutanal", "4-Oxobutan-2-ol"], 0, "CHO ki priority zyada, woh C-1.", "iupac", 4],
   ["Sabse zyada priority?", ["–OH", "–CHO", "–COOH"], 2, "Acid sabse upar.", "iupac", 4],
   ["Parent chain kaise chunte hain?", ["Sabse lambi", "Sabse chhoti", "Seedhi dikhne wali"], 0, "Lambi chain, functional group ke saath.", "iupac", 0]],
  [["Chain", "meth, eth, prop, but, pent, hex, hept, oct, non, dec"], ["Number", "lowest locant"], ["Order", "alphabetical; di/tri nahi gine"], ["Priority", "COOH > SO₃H > COOR > COCl > CONH₂ > CN > CHO > C=O > OH > NH₂"], ["Hamesha prefix", "halo, nitro, alkoxy, alkyl"]]);
addTopic("b-isomer", U, R, "Isomerism", ["Ek hi formula C₂H₆O: ek peene wali sharab, doosra gas. Kaise?", "Ethanol aur methoxymethane: atoms ke judne ka kram alag."], ["structiso", "stereo"],
  [["Propanal aur propanone?", ["Chain", "Functional group", "Position"], 1, "Aldehyde vs ketone.", "structiso", 3],
   ["Kaunsa cis-trans dikhayega?", ["Propene", "But-1-ene", "But-2-ene"], 2, "Dono carbon par alag-alag group.", "stereo", 0],
   ["Chiral compound?", ["Propan-2-ol", "Butan-2-ol", "Ethanol"], 1, "Char alag group.", "stereo", 2],
   ["Methoxypropane aur ethoxyethane?", ["Metamers", "Chain isomers", "Enantiomers"], 0, "O ke dono taraf alkyl alag.", "structiso", 4]],
  [["Structural", "chain, position, functional, metamerism"], ["Geometrical", "C=C ya ring; dono carbon par do alag group"], ["Optical", "chiral carbon; enantiomers; racemic mixture"]]);
addTopic("b-intermediates", U, R, "Bond tootna, intermediates, reagents", ["Reaction mein asal mein hota kya hai?", "Purane bond tootte hain, beech mein intermediate banta hai, naye bond bante hain."], ["fission", "nuel"],
  [["Light se Cl₂ ka tootna?", ["Homolysis", "Heterolysis"], 0, "Radical bante hain.", "fission", 3],
   ["Carbocation ka hybridisation?", ["sp³", "sp²", "sp"], 1, "Trigonal planar.", "fission", 2],
   ["Electrophile?", ["NH₃", "CN⁻", "AlCl₃"], 2, "Electron pair leta hai.", "nuel", 1],
   ["Nucleophile?", ["H₂O", "NO₂⁺", "BF₃"], 0, "Lone pair deta hai.", "nuel", 0]],
  [["Heterolysis", "carbocation (sp²) / carbanion"], ["Homolysis", "free radical"], ["Stability", "3° > 2° > 1° (C⁺ aur radical)"], ["Nucleophile", "electron pair deta"], ["Electrophile", "electron pair leta"]]);
addTopic("b-effects", U, R, "Electronic effects aur reaction types", ["Trichloroacetic acid, acetic acid se itna zyada strong kyun?", "Teen Cl electron kheench kar anion ko stable karte hain."], ["effects", "rxntypes"],
  [["−I group?", ["–CH₃", "–NO₂", "–C₂H₅"], 1, "Electron kheenchta hai.", "effects", 0],
   ["Temporary effect?", ["Inductive", "Resonance", "Electromeric"], 2, "Reagent aane par hi.", "effects", 2],
   ["Alkene + Br₂ kis type ka?", ["Substitution", "Addition", "Elimination"], 1, "Do molecule ek.", "rxntypes", 1],
   ["(CH₃)₃C⁺ ke hyperconjugative H?", ["3", "6", "9"], 2, "Teen CH₃.", "effects", 4]],
  [["Inductive", "σ se, permanent, doori se ghatta"], ["Resonance", "+R: OH, OR, NH₂, X; −R: NO₂, CHO, COOH, CN"], ["Hyperconjugation", "α C–H"], ["Electromeric", "temporary, π electron pair"], ["Types", "substitution, addition, elimination, rearrangement"]]);
addTopic("b-purify", U, R, "Purification ke methods", ["Chai se caffeine aur phoolon se rang alag kaise karte hain?", "Extraction aur chromatography se."], ["purify"],
  [["Chloroform aur aniline?", ["Distillation", "Sublimation", "Crystallisation"], 0, "B.p. mein bada fark.", "purify", 2],
   ["Spent lye se glycerol?", ["Steam", "Reduced pressure", "Simple"], 1, "Oonchi b.p., toot jata.", "purify", 3],
   ["Rf ki unit?", ["cm", "Koi unit nahi", "g"], 1, "Do dooriyon ka ratio.", "purify", 4],
   ["Camphor aur namak?", ["Sublimation", "Distillation"], 0, "Camphor sublime hota hai.", "purify", 0]],
  [["Sublimation", "solid → vapour"], ["Crystallisation", "solubility ka fark"], ["Fractional", "paas b.p. (crude oil)"], ["Reduced pressure", "glycerol"], ["Steam", "aniline"], ["Chromatography", "adsorption (column, TLC), partition (paper)"]]);
addTopic("b-qual", U, R, "Qualitative analysis", ["Anjaan powder mein nitrogen hai ya nahi, kaise pata karein?", "Lassaigne test: sodium fusion, phir Prussian blue."], ["lassaigne"],
  [["Prussian blue kiska test?", ["S", "N", "Cl"], 1, "Nitrogen.", "lassaigne", 1],
   ["Peela, NH₄OH mein na ghulne wala AgX?", ["AgCl", "AgBr", "AgI"], 2, "Iodine.", "lassaigne", 3],
   ["Blood red rang?", ["N aur S dono", "Sirf N", "P"], 0, "Thiocyanate.", "lassaigne", 4],
   ["Na ke saath fusion kyun?", ["Covalent ko ionic banane", "Sukhane", "Jalane"], 0, "Ion banega tabhi test.", "lassaigne", 0]],
  [["C, H", "CuO: CO₂ (chuna paani), H₂O (CuSO₄ neela)"], ["N", "Prussian blue"], ["S", "PbS kaala; nitroprusside violet"], ["N+S", "blood red"], ["X", "AgNO₃: safed / halka peela / peela"], ["P", "ammonium molybdate peela"]]);
addTopic("b-quant", U, R, "Quantitative analysis", ["Dawai mein kitna percent nitrogen hai, kaise naapein?", "Dumas ya Kjeldahl method."], ["quant"],
  [["CO₂ kisme sokhte hain?", ["CaCl₂", "KOH", "CuSO₄"], 1, "Conc. KOH.", "quant", 0],
   ["Dumas mein kya naapte hain?", ["N₂ ka volume", "NH₃ ka mass", "AgX"], 0, "N₂ gas.", "quant", 1],
   ["Pyridine ka N kis method se nahi?", ["Dumas", "Kjeldahl"], 1, "Ring N.", "quant", 2],
   ["Halogen ka method?", ["Carius", "Kjeldahl"], 0, "AgX tolte hain.", "quant", 3]],
  [["%C", "12·m(CO₂)·100/(44m)"], ["%H", "2·m(H₂O)·100/(18m)"], ["%N Dumas", "28·V·100/(22400m)"], ["%N Kjeldahl", "1.4·M·2(V−V₁/2)/m"], ["%S", "32·m(BaSO₄)·100/(233m)"], ["%O", "100 − baaki"]]);
}

// Class 11, Unit 9: Hydrocarbons
{
const U = "Class 11, Unit 9", R = "read-hydrocarbons.html";
const lab = (compounds, reagents) => ({ chapter: "hydrocarbons", full: "ch-hydrocarbons.html", compounds, reagents });

addLesson("alkprep", "Alkane banane ke raaste", [
  ["Alkene par H₂ jodo, Ni, Pt ya Pd par: alkane.", "एल्कीन पर हाइड्रोजन जोड़ो: एल्केन।", row("CH₂ CH₂", "="), "CH₂=CH₂ + H₂ → CH₃CH₃"],
  ["Wurtz: do methyl bromide aur sodium, dry ether mein. Dono methyl jud jate hain.", "वुर्ट्ज़: दो मिथाइल ब्रोमाइड और सोडियम। दोनों मिथाइल जुड़ जाते हैं।", row("CH₃ CH₃"), "2CH₃Br + 2Na → C₂H₆ + 2NaBr"],
  ["Sodium ethanoate ko sodalime ke saath garam karo. CO₂ nikal jata hai, ek carbon kam.", "सोडियम एथेनोएट को सोडालाइम के साथ गर्म करो। एक कार्बन कम।", apart("CH₄ Na₂CO₃", 2.4), "CH₃COONa + NaOH → CH₄ + Na₂CO₃", null, ["Propane chahiye to kaunsa salt?", ["Sodium propanoate", "Sodium butanoate", "Sodium ethanoate"], 1, "Decarboxylation mein ek carbon ghatta hai."]],
  ["Kolbe electrolysis: anode par do alkyl radical banke jud jate hain.", "कोल्बे इलेक्ट्रोलिसिस: एनोड पर दो रेडिकल जुड़ते हैं।", apart("CH₃• CH₃•", 2.4), "2CH₃COONa + 2H₂O → C₂H₆ + 2CO₂ + H₂ + 2NaOH"]
]);
const newman = (off) => {
  const at = (deg, r) => `${(2 + r * Math.sin(deg * Math.PI / 180)).toFixed(2)},${(1.6 - r * Math.cos(deg * Math.PI / 180)).toFixed(2)}`;
  return mol(`c:C@2,1.6 a:H@${at(0, 1.3)} b:H@${at(120, 1.3)} d:H@${at(240, 1.3)} e:H@${at(off, 1.9)} f:H@${at(off + 120, 1.9)} g:H@${at(off + 240, 1.9)}`, "c-a c-b c-d c-e c-f c-g");
};
addLesson("conform", "Ethane ghoomta hai: staggered aur eclipsed", [
  ["Ethane ko C–C bond ke saamne se dekho (Newman projection). Aage ke teen H aur peeche ke teen H.", "एथेन को सी-सी बॉन्ड के सामने से देखो। आगे के तीन हाइड्रोजन और पीछे के तीन।", newman(60), "Newman: staggered"],
  ["Staggered mein H ek doosre se sabse door. Repulsion kam, sabse stable.", "स्टैगर्ड में हाइड्रोजन सबसे दूर। सबसे स्टेबल।", newman(60), "torsional strain: minimum"],
  ["Ab peeche wale carbon ko ghumao. H paas aate ja rahe hain.", "अब पीछे वाले कार्बन को घुमाओ।", newman(30), "skew"],
  ["Lagbhag ek ke peeche ek: eclipsed. Repulsion zyada.", "लगभग एक के पीछे एक: इक्लिप्स्ड।", newman(12), "eclipsed: maximum strain", null, ["Kaunsa zyada stable?", ["Eclipsed", "Staggered"], 1, "H door, repulsion kam."]],
  ["Fark sirf 12.5 kJ per mole hai, isliye yeh aasani se ghoomta rehta hai aur alag nahi kiye ja sakte.", "फ़र्क सिर्फ़ साढ़े बारह किलोजूल है, इसलिए ये आसानी से घूमता रहता है।", newman(60), "ΔE = 12.5 kJ/mol"]
]);
addLesson("radical", "Alkane + Cl₂: chain reaction", [
  ["Light Cl–Cl bond ko todti hai. Har Cl ek electron leta hai. Initiation.", "लाइट सी एल सी एल बॉन्ड तोड़ती है। इनिशिएशन।", row("Cl Cl"), "Cl₂ → 2Cl•  (hν)", [["a0-a1", "a0"], ["a0-a1", "a1"]]],
  ["Cl• methane se H chheen leta hai.", "क्लोरीन रेडिकल मीथेन से हाइड्रोजन छीनता है।", apart("Cl• CH₄", 2.4), "Cl• + CH₄ → HCl + CH₃•", [["p0", "p1"]]],
  ["CH₃• ab Cl₂ se Cl leta hai, aur naya Cl• banta hai. Propagation: chain chalti rehti hai.", "मिथाइल रेडिकल क्लोरीन लेता है, और नया रेडिकल बनता है। प्रोपेगेशन।", apart("CH₃• Cl₂", 2.4), "CH₃• + Cl₂ → CH₃Cl + Cl•"],
  ["Do radical aapas mein mil jayein to chain khatam. Termination.", "दो रेडिकल मिल जाएँ तो चेन ख़त्म।", apart("CH₃• CH₃•", 2.4), "CH₃• + CH₃• → C₂H₆", null, ["Methane chlorination mein ethane kyun milta hai?", ["Impurity", "Do CH₃• judte hain", "Cl₂ se"], 1, "Termination step."]],
  ["Zyada Cl₂ ho to CH₂Cl₂, CHCl₃ aur CCl₄ bhi bante hain.", "ज़्यादा क्लोरीन हो तो और प्रोडक्ट भी बनते हैं।", apart("CH₂Cl₂ CHCl₃ CCl₄", 1.8), "H hatne ki aasani 3° > 2° > 1°"]
]);

addLesson("alkeneprep", "Alkene banana: cis chahiye ya trans", [
  ["Alkyne ke triple bond se shuru karo.", "एल्काइन के ट्रिपल बॉन्ड से शुरू करो।", row("CH₃ C C CH₃", "-#-"), "but-2-yne"],
  ["Lindlar catalyst: dono H ek hi taraf se judte hain, cis alkene.", "लिंडलर कैटेलिस्ट: सिस एल्कीन।", mol("c:C@1.5,1.5 d:C@2.9,1.5 a:CH₃@0.4,0.4 b:H@0.4,2.6 e:CH₃@4,0.4 f:H@4,2.6", "c=d c-a c-b d-e d-f"), "H₂ / Lindlar → cis"],
  ["Sodium aur liquid NH₃: H ulti taraf se, trans alkene.", "सोडियम और लिक्विड अमोनिया: ट्रांस एल्कीन।", mol("c:C@1.5,1.5 d:C@2.9,1.5 a:CH₃@0.4,0.4 b:H@0.4,2.6 f:H@4,0.4 e:CH₃@4,2.6", "c=d c-a c-b d-e d-f"), "Na / liq. NH₃ → trans", null, ["Trans alkene ke liye reagent?", ["Lindlar", "Na/liq. NH₃", "H₂/Ni"], 1, "Ulti taraf se hydrogen."]],
  ["Alkyl halide + alcoholic KOH, ya alcohol + conc. H₂SO₄, ya vicinal dihalide + Zn se bhi alkene.", "एल्काइल हेलाइड, अल्कोहल या डाइहेलाइड से भी एल्कीन।", row("CH₂ CH₂", "="), "BrCH₂CH₂Br + Zn → CH₂=CH₂ + ZnBr₂"]
]);
const pr = mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 x:Br•@3.8,2", "m-p p=q");
addLesson("markov", "Markovnikov aur peroxide effect", [
  ["Propene + HBr. H⁺ pehle judta hai, taaki 2° carbocation bane.", "प्रोपीन और एच बी आर। पहले एच प्लस जुड़ता है।", mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 x:H⁺@2.4,2.4", "m-p p=q"), "Markovnikov", [["p-q", "x"]]],
  ["Phir Br⁻ beech wale carbon par: 2-bromopropane.", "फिर ब्रोमीन बीच वाले कार्बन पर।", mol("m:CH₃@0,1 p:CH@1.2,1 q:CH₃@2.4,1 x:Br@1.2,2.4", "m-p p-q p-x"), "2-bromopropane"],
  ["Ab peroxide milao. Raasta badal jata hai: pehle Br radical judta hai.", "अब परॉक्साइड मिलाओ। पहले ब्रोमीन रेडिकल जुड़ता है।", pr, "peroxide: radical mechanism", null, ["Br• kahan judega?", ["Beech wale C par", "Kinare CH₂ par"], 1, "Tab zyada stable 2° radical bachta hai."]],
  ["Br kinare par: 1-bromopropane. Anti-Markovnikov.", "ब्रोमीन किनारे पर: एंटी मार्कोनीकॉफ।", mol("m:CH₃@0,1 p:CH₂@1.2,1 q:CH₂@2.4,1 x:Br@3.8,1", "m-p p-q q-x"), "1-bromopropane (sirf HBr, HCl/HI nahi)"]
]);
const ene = row("CH₃ CH CH CH₃", "-=-");
addLesson("alkeneox", "Alkene ka oxidation: Baeyer aur ozonolysis", [
  ["But-2-ene lo.", "ब्यूट टू ईन लो।", ene, "CH₃CH=CHCH₃"],
  ["Thanda dilute KMnO₄: dono carbon par OH, aur purple rang gayab.", "ठंडा डाइल्यूट परमैंगनेट: दोनों कार्बन पर ओ-एच।", mol("a:CH₃@0,1 b:CH@1.2,1 c:CH@2.4,1 d:CH₃@3.6,1 e:OH@1.2,2.4 f:OH@2.4,2.4", "a-b b-c c-d b-e c-f"), "Baeyer test → diol"],
  ["Garam acidic KMnO₄ double bond ko poora kaat deta hai: do ethanoic acid.", "गर्म एसिडिक परमैंगनेट डबल बॉन्ड को काट देता है।", apart("CH₃COOH CH₃COOH", 2.6), "→ 2CH₃COOH"],
  ["Ozone, phir Zn aur paani: double bond katkar do aldehyde.", "ओज़ोन, फिर ज़िंक और पानी: दो एल्डिहाइड।", apart("CH₃CHO CH₃CHO", 2.6), "→ 2CH₃CHO", null, ["Ozonolysis se sirf HCHO aur CH₃CHO mile to alkene?", ["Ethene", "Propene", "But-2-ene"], 1, "Dono tukde jodo: CH₃CH=CH₂."]]
]);

addLesson("alkyneacid", "Alkyne ka acidic hydrogen", [
  ["Ethyne ke carbon sp hain: 50 percent s-character.", "एथाइन के कार्बन एस पी हैं।", row("H C C H", "-#-"), "sp carbon"],
  ["Carbon electron ko kas kar pakadta hai, to H⁺ nikal sakta hai.", "कार्बन इलेक्ट्रॉन को कसकर पकड़ता है, तो एच प्लस निकल सकता है।", row("H C C H", "-#-"), "acidic ≡C–H", [["a0-a1", "a1"]]],
  ["Sodium se sodium acetylide aur H₂.", "सोडियम से सोडियम एसीटिलाइड और हाइड्रोजन।", row("Na C C H", "-#-"), "HC≡CH + Na → HC≡CNa + ½H₂"],
  ["But-2-yne mein triple bond wale carbon par H hi nahi.", "ब्यूट टू आइन में ट्रिपल बॉन्ड वाले कार्बन पर हाइड्रोजन ही नहीं।", row("CH₃ C C CH₃", "-#-"), "but-2-yne", null, ["But-2-yne Na se H₂ dega?", ["Haan", "Nahi"], 1, "≡C–H nahi hai."]]
]);
addLesson("alkyneadd", "Alkyne mein do baar addition", [
  ["Ethyne mein do π bond hain, to do baar addition ho sakta hai.", "एथाइन में दो पाई बॉन्ड हैं।", row("CH CH", "#"), "HC≡CH"],
  ["HBr ek baar: vinyl bromide.", "एच बी आर एक बार: विनाइल ब्रोमाइड।", mol("a:CH₂@1,1.4 b:CH@2.4,1.4 x:Br@3.8,1.4", "a=b b-x"), "CH₂=CHBr"],
  ["Doosri baar bhi Br usi carbon par: gem-dibromide.", "दूसरी बार भी ब्रोमीन उसी कार्बन पर।", mol("a:CH₃@1,1.4 b:CH@2.4,1.4 x:Br@3.8,1.4 y:Br@2.4,2.8", "a-b b-x b-y"), "CH₃CHBr₂"],
  ["HgSO₄ aur dilute H₂SO₄ se paani: pehle enol, jo turant ethanal ban jata hai.", "पानी जोड़ने पर पहले ईनॉल, जो तुरंत एथेनल बन जाता है।", mol("a:CH₃@1,1.4 b:CHO@2.6,1.4", "a-b"), "enol ⇌ CH₃CHO", null, ["Propyne ka hydration product?", ["Propanal", "Propanone"], 1, "Markovnikov: OH beech wale carbon par."]],
  ["Red hot iron tube mein teen ethyne jud kar benzene banate hain.", "लाल गर्म लोहे की नली में तीन एथाइन से बेंज़ीन।", mol("r:ring@2,1.5"), "3C₂H₂ → C₆H₆  (873 K)"]
]);

addLesson("aromatic", "Benzene itna stable kyun", [
  ["Benzene ko pehle alternate double bond wala maana gaya.", "बेंज़ीन को पहले अल्टरनेट डबल बॉन्ड वाला माना गया।", mol("a:CH@2,0.2 b:CH@3.3,0.9 c:CH@3.3,2.3 d:CH@2,3 e:CH@0.7,2.3 f:CH@0.7,0.9", "a=b b-c c=d d-e e=f f-a"), "Kekulé A"],
  ["Electron khisak kar doosri jagah bhi ho sakte hain.", "इलेक्ट्रॉन खिसककर दूसरी जगह भी हो सकते हैं।", mol("a:CH@2,0.2 b:CH@3.3,0.9 c:CH@3.3,2.3 d:CH@2,3 e:CH@0.7,2.3 f:CH@0.7,0.9", "a-b b=c c-d d=e e-f f=a"), "Kekulé B"],
  ["Sach yeh hai ki chhe electron poori ring mein ghoomte hain. Saare bond barabar, 139 pm.", "सच ये है कि छह इलेक्ट्रॉन पूरी रिंग में घूमते हैं।", mol("r:ring@2,1.6"), "resonance hybrid, 139 pm"],
  ["Aromatic ke liye: planar ring, poori delocalisation, aur 4n+2 π electron.", "एरोमैटिक के लिए: प्लेनर रिंग और चार एन प्लस दो पाई इलेक्ट्रॉन।", mol("r:ring@2,1.6"), "Hückel: 4n+2", null, ["Cyclobutadiene (4 π) aromatic hai?", ["Haan", "Nahi"], 1, "4n+2 mein 4 nahi aata."]]
]);
addLesson("eas", "Benzene substitution karta hai, addition nahi", [
  ["Nitrating mixture se NO₂⁺ banta hai.", "नाइट्रेटिंग मिक्सचर से नाइट्रोनियम आयन बनता है।", mol("r:ring@1,1.5 h:H@2.4,1.5 e:NO₂⁺@3.9,0.4", "r-h"), "HNO₃ + H₂SO₄ → NO₂⁺"],
  ["Ring ke π electron electrophile ko pakadte hain.", "रिंग के इलेक्ट्रॉन इलेक्ट्रोफ़ाइल को पकड़ते हैं।", mol("r:ring@1,1.5 h:H@2.4,1.5 e:NO₂⁺@3.9,0.4", "r-h"), "step: attack", [["r", "e"]]],
  ["Arenium ion: thodi der aromaticity gayi.", "एरीनियम आयन: थोड़ी देर एरोमैटिसिटी गई।", mol("r:ring@1,1.5 h:H@2.4,2.4 e:NO₂@2.4,0.5 p:+@3.9,1.5", "r-h r-e"), "sigma complex"],
  ["H⁺ nikalta hai aur aromaticity wapas. Isliye substitution.", "एच प्लस निकलता है और एरोमैटिसिटी वापस।", mol("r:ring@1,1.5 e:NO₂@2.4,1.5 h:H⁺@3.9,2.4", "r-e"), "nitrobenzene"],
  ["Isi raaste se halogenation, sulphonation aur Friedel-Crafts.", "इसी रास्ते से बाकी रिएक्शन।", arom("E"), "Cl⁺ | SO₃ | R⁺ | RCO⁺"]
]);
addLesson("directive", "Doosra group kahan lagega", [
  ["Ring par pehle se OH ho. Uska lone pair ring ko electron deta hai.", "रिंग पर पहले से ओ-एच हो। वो रिंग को इलेक्ट्रॉन देता है।", arom("OH"), "+R", [["g1", "r-g1"]]],
  ["Ortho aur para jagah electron se bhari. Naya group wahin.", "ऑर्थो और पैरा जगह भरी। नया ग्रुप वहीं।", arom("OH", "E", "E"), "o/p directing, activating"],
  ["NO₂ electron kheenchta hai, khaaskar ortho aur para se.", "एन ओ टू इलेक्ट्रॉन खींचता है।", arom("NO₂"), "−R, −I"],
  ["Isliye naya group meta par jata hai, aur reaction dheemi.", "इसलिए नया ग्रुप मेटा पर जाता है।", mol("r:ring@1.8,1.5 g1:NO₂@3.3,1.5 m:E@0.7,0.3", "r-g1 r-m"), "meta directing, deactivating"],
  ["Halogen ajeeb hai: deactivating, phir bhi ortho/para.", "हैलोजन अजीब है।", arom("Cl", "E", "E"), "−I > +R", null, ["–CHO kis tarah direct karta hai?", ["Ortho/para", "Meta"], 1, "Electron kheenchne wala group."]]
]);

addTopic("hc-alkanes", U, R, "Alkanes", ["LPG ka gas itna aaram se rakha kaise rehta hai, par aag se turant jalta hai?", "Alkane ke σ bond mazboot aur non-polar hain; sirf radical ya aag jaisi condition unhe todti hai."], ["alkprep", "conform", "radical"],
  [["Wurtz se ethane ke liye?", ["CH₃Br", "C₂H₅Br", "CH₄"], 0, "Do methyl judte hain.", "alkprep", 1],
   ["Sabse stable conformation?", ["Eclipsed", "Staggered", "Skew"], 1, "Torsional strain kam.", "conform", 1],
   ["Radical chlorination ka pehla step?", ["Propagation", "Initiation", "Termination"], 1, "Cl₂ ka homolysis.", "radical", 0],
   ["Sabse zyada boiling point?", ["Pentane", "2,2-Dimethylpropane", "2-Methylbutane"], 0, "Branching kam, contact zyada.", "alkprep", 0]],
  [["General", "CₙH₂ₙ₊₂, sp³"], ["Banana", "hydrogenation, Wurtz, decarboxylation, Kolbe"], ["Halogenation", "free radical; F > Cl > Br > I"], ["Conformation", "staggered stable, ΔE 12.5 kJ/mol"], ["Aur", "combustion, isomerisation, aromatisation, pyrolysis"]],
  lab(["ch4", "c2h6", "isob"], ["cl2uv", "br2uv", "br2", "kmno4", "o2"]));
addTopic("hc-alkenes", U, R, "Alkenes", ["Kela pakane wali gas kaunsi hai, aur uska double bond kya-kya kar sakta hai?", "Ethene. π bond electrophile ko pakadta hai."], ["alkeneprep", "markov", "alkeneox"],
  [["Propene + HBr + peroxide?", ["1-Bromopropane", "2-Bromopropane"], 0, "Radical raasta.", "markov", 3],
   ["Cis alkene ka reagent?", ["Na/NH₃", "Lindlar", "LiAlH₄"], 1, "Syn addition.", "alkeneprep", 1],
   ["Br₂/CCl₄ ka rang udna kya batata hai?", ["Unsaturation", "Acidity", "Aromaticity"], 0, "Addition.", "alkeneox", 0],
   ["Ozonolysis se 2 mol CH₃CHO?", ["But-1-ene", "But-2-ene", "Propene"], 1, "Symmetrical.", "alkeneox", 3]],
  [["General", "CₙH₂ₙ"], ["Banana", "alkyne, R–X (alc. KOH), vic-dihalide (Zn), alcohol (H⁺)"], ["Markovnikov", "HX; peroxide se HBr ulta"], ["Oxidation", "Baeyer → diol; hot KMnO₄ → acid/ketone; O₃ → carbonyl"], ["Polymer", "polythene, polypropene"]],
  lab(["c2h4", "prop", "but2"], ["br2", "hbr", "perox", "h2", "water", "baeyer", "o3"]));
addTopic("hc-alkynes", U, R, "Alkynes", ["Welding wali neeli aag kis gas se banti hai?", "Ethyne (acetylene), oxygen ke saath."], ["alkyneacid", "alkyneadd"],
  [["Kaunsa Na se react karega?", ["But-2-yne", "But-1-yne", "Butene"], 1, "Terminal alkyne.", "alkyneacid", 3],
   ["Ethyne + 2HBr?", ["1,2-Dibromoethane", "1,1-Dibromoethane"], 1, "Gem.", "alkyneadd", 2],
   ["Ethyne hydration?", ["Ethanol", "Ethanal", "Ethanoic acid"], 1, "Enol → aldehyde.", "alkyneadd", 3],
   ["Ethyne se benzene?", ["Red hot Fe tube", "Ni/H₂", "O₃"], 0, "Cyclic polymerisation.", "alkyneadd", 4]],
  [["General", "CₙH₂ₙ₋₂, sp, linear"], ["Banana", "CaC₂ + H₂O; vic-dihalide"], ["Acidity", "HC≡CH > CH₂=CH₂ > CH₃CH₃"], ["Addition", "do baar, Markovnikov"], ["Hydration", "HgSO₄, 333 K"]],
  lab(["c2h2", "propy"], ["br2", "hbr", "hg", "na", "nanh2", "agno3", "poly"]));
addTopic("hc-benzene", U, R, "Benzene aur aromaticity", ["Teen double bond wala benzene bromine water ka rang kyun nahi udata?", "Electron delocalised hain; addition se woh stability chali jati."], ["aromatic", "eas", "directive"],
  [["Aromatic?", ["Cyclobutadiene", "Benzene", "Cyclohexane"], 1, "6 π, planar.", "aromatic", 3],
   ["Nitration ka electrophile?", ["NO₂⁺", "NO₃⁻", "HNO₃"], 0, "Nitronium.", "eas", 0],
   ["Meta director?", ["–OH", "–CH₃", "–NO₂"], 2, "Electron kheenchta hai.", "directive", 3],
   ["Cl ring par: effect?", ["Activating, meta", "Deactivating, o/p"], 1, "−I deactivate, +R direct.", "directive", 4]],
  [["Structure", "6 π delocalised, 139 pm"], ["Hückel", "planar, (4n+2) π"], ["Banana", "ethyne; sodium benzoate + sodalime; phenol + Zn"], ["EAS", "NO₂⁺, Cl⁺, SO₃, R⁺, RCO⁺"], ["Addition", "H₂/Ni → cyclohexane; Cl₂/UV → BHC"], ["Dhyan", "polynuclear hydrocarbons carcinogenic"]],
  lab(["c6h6"], ["clfe", "cl2uv", "hno3", "h2so4", "mecl", "accl", "br2", "o2"]));
}

// Class 12, Unit 6: Haloalkanes and Haloarenes
{
const U = "Class 12, Unit 6", R = "read-haloalkanes.html";
const lab = (compounds, reagents) => ({ chapter: "haloalkanes", full: "ch-haloalkanes.html", compounds, reagents });

addLesson("cxbond", "C–X bond aur halide ke type", [
  ["Halogen carbon se zyada electronegative: carbon δ+, halogen δ−.", "हैलोजन ज़्यादा इलेक्ट्रोनेगेटिव है: कार्बन डेल्टा प्लस।", row("CH₃δ+ Clδ−", "", 1.4, "a", 0, 2), "polar C–X", [["a0-a1", "a1"]]],
  ["F se I tak atom bada, bond lamba aur kamzor.", "एफ़ से आई तक बॉन्ड लंबा और कमज़ोर।", apart("C–F C–Cl C–Br C–I", 1.6), "139 | 178 | 193 | 214 pm", null, ["Sabse kamzor bond?", ["C–F", "C–Cl", "C–I"], 2, "Sabse lamba."]],
  ["Halogen kis carbon par hai, uske hisaab se naam: alkyl, allylic, benzylic, vinylic, aryl.", "हैलोजन किस कार्बन पर है, उसके हिसाब से नाम।", row("CH₂ CH CH₂ Br", "=--"), "allyl bromide = 3-bromopropene"],
  ["Ek carbon par do halogen: geminal. Padosi carbons par: vicinal.", "एक कार्बन पर दो हैलोजन: जेमिनल। पड़ोसी पर: विसिनल।", row("Br CH₂ CH₂ Br"), "vic-dibromide"]
]);
addLesson("rxprep", "Haloalkane aur haloarene banana", [
  ["Alcohol ka OH hata kar halogen lagao. SOCl₂ sabse achha: SO₂ aur HCl gas ud jati hain.", "थायोनिल क्लोराइड सबसे अच्छा: दोनों साइड प्रोडक्ट गैस हैं।", row("C₂H₅ Cl"), "C₂H₅OH + SOCl₂ → C₂H₅Cl + SO₂ + HCl"],
  ["Finkelstein: chloride ya bromide plus NaI in acetone se iodide.", "फ़िन्केलस्टाइन: एन ए आई से आयोडाइड।", row("C₂H₅ I"), "R–Br + NaI → R–I + NaBr↓", null, ["NaBr ka precipitate kyun madad karta hai?", ["Rang ke liye", "Equilibrium aage", "Garmi"], 1, "Le Chatelier."]],
  ["Swarts: AgF se fluoride.", "स्वार्ट्स: सिल्वर फ्लोराइड से फ्लोराइड।", row("C₂H₅ F"), "R–Br + AgF → R–F + AgBr"],
  ["Haloarene: benzene + Cl₂ aur FeCl₃, ya diazonium salt se Sandmeyer.", "हैलोएरीन: बेंज़ीन से या डायज़ोनियम सॉल्ट से।", arom("Cl"), "C₆H₆ + Cl₂ / FeCl₃ → C₆H₅Cl"]
]);
const s0 = mol("n:OH⁻@0,1.5 c:C@2,1.5 a:H@2,0.1 b:H@1.6,2.8 d:H@2.8,2.7 x:Br@3.6,1.5", "c-a c-b c-d c-x");
const s1 = mol("n:OH@0.8,1.5 c:C@2,1.5 a:H@2,0.1 b:H@2.4,2.8 d:H@1.2,2.7 x:Br⁻@4,1.5", "n-c c-a c-b c-d");
addLesson("sn2", "SN2: peeche se attack, chhatri ulti", [
  ["OH⁻, Br ke theek peeche se aata hai.", "ओ एच माइनस, ब्रोमीन के ठीक पीछे से आता है।", s0, "CH₃Br + OH⁻", [["n", "c"], ["c-x", "x"]]],
  ["Ek hi step: naya bond bana, purana toota. Teeno H palat gaye, jaise tez hawa mein chhatri.", "एक ही स्टेप। तीनों हाइड्रोजन पलट गए, जैसे हवा में छतरी।", s1, "inversion of configuration"],
  ["Rate dono par depend karta hai.", "रेट दोनों पर निर्भर करता है।", s1, "rate = k[RX][OH⁻]"],
  ["Ab socho carbon par teen bade group ho.", "अब सोचो कार्बन पर तीन बड़े ग्रुप हों।", s1, "bheed = steric hindrance", null, ["SN2 sabse tez?", ["CH₃Br", "(CH₃)₂CHBr", "(CH₃)₃CBr"], 0, "Sabse kam bheed."]]
]);
const n0 = mol("c:C@2,1.5 a:CH₃@0.6,1.5 b:CH₃@2,0.1 d:CH₃@2,2.9 x:Br@3.5,1.5", "c-a c-b c-d c-x");
const n1 = mol("c:C⁺@2,1.5 a:CH₃@0.6,1.5 b:CH₃@2,0.1 d:CH₃@2,2.9 x:Br⁻@4,0.5 w:H₂O@3.6,2.5", "c-a c-b c-d");
addLesson("sn1", "SN1: pehle tootna, phir judna", [
  ["3° bromide mein C–Br khud dheere tootta hai. Yeh dheema step rate tay karta hai.", "टर्शियरी ब्रोमाइड में सी-बी आर खुद धीरे टूटता है।", n0, "slow step", [["c-x", "x"]]],
  ["Flat carbocation bana. Nucleophile upar ya neeche, dono taraf se aa sakta hai.", "फ्लैट कार्बोकैटायन बना। दोनों तरफ़ से हमला हो सकता है।", n1, "planar sp² C⁺", [["w", "c"]]],
  ["Isliye chiral halide se racemic mixture. Rate = k[RX].", "इसलिए रेसेमिक मिक्सचर।", mol("c:C@2,1.5 a:CH₃@0.6,1.5 b:CH₃@2,0.1 d:CH₃@2,2.9 x:OH@3.5,1.5", "c-a c-b c-d c-x"), "racemisation"],
  ["Jitna stable carbocation, utni tez SN1: 3°, allylic aur benzylic aage.", "जितना स्टेबल कार्बोकैटायन, उतना तेज़।", n1, "3° > 2° > 1° > CH₃", null, ["SN1 ke liye achha solvent?", ["Polar protic", "Non-polar"], 0, "Ions ko solvate karta hai."]]
]);
addLesson("elimin", "Elimination: Saytzeff rule", [
  ["2-Bromobutane aur alcoholic KOH. Base do jagah se H le sakta hai.", "टू ब्रोमो ब्यूटेन और अल्कोहलिक के ओ एच।", mol("a:CH₃@0,1 b:CH₂@1.2,1 c:CH@2.4,1 d:CH₃@3.6,1 x:Br@2.4,2.4", "a-b b-c c-d c-x"), "2-bromobutane", null, ["Mukhya alkene?", ["But-1-ene", "But-2-ene"], 1, "Zyada substituted double bond."]],
  ["Beech wale CH₂ se H gaya: but-2-ene, mukhya product.", "बीच वाले से हाइड्रोजन गया: ब्यूट टू ईन।", row("CH₃ CH CH CH₃", "-=-"), "Saytzeff: major"],
  ["Kinare se gaya to but-1-ene, kam banta hai.", "किनारे से गया तो ब्यूट वन ईन, कम बनता है।", row("CH₃ CH₂ CH CH₂", "--="), "minor"],
  ["Yaad rakho: aqueous KOH substitution, alcoholic KOH elimination.", "याद रखो: एक्वस से सब्स्टीट्यूशन, अल्कोहलिक से एलिमिनेशन।", apart("aq.KOH alc.KOH", 2.6), "ROH | alkene"]
]);
addLesson("metals", "Grignard aur Wurtz", [
  ["Mg dry ether mein C–Br ke beech ghus jata hai.", "मैग्नीशियम सी-बी आर के बीच घुस जाता है।", row("C₂H₅ Mg Br"), "RMgX (Grignard)"],
  ["Paani mile to turant alkane. Isliye sab sookha.", "पानी मिले तो तुरंत एल्केन।", apart("C₂H₆ Mg(OH)Br", 2.8), "RMgX + H₂O → RH", null, ["Grignard ke liye solvent?", ["Paani", "Ethanol", "Dry ether"], 2, "Acidic H nahi."]],
  ["Wurtz: sodium se do alkyl group jud jate hain.", "वुर्ट्ज़: दो एल्काइल जुड़ते हैं।", row("C₂H₅ C₂H₅"), "2RX + 2Na → R–R"]
]);
addLesson("arylx", "Chlorobenzene ziddi kyun hai", [
  ["Cl ka lone pair ring mein jata hai. C–Cl mein double bond jaisa character.", "क्लोरीन का लोन पेयर रिंग में जाता है।", arom("Cl"), "resonance", [["g1", "r-g1"]]],
  ["sp² carbon, chhota mazboot bond, aur phenyl cation unstable. Nucleophile ka raasta band.", "एस पी टू कार्बन, मज़बूत बॉन्ड।", arom("Cl"), "169 pm vs 177 pm", null, ["Ortho/para par NO₂ lagao to?", ["Substitution aasan", "Aur mushkil"], 0, "Carbanion stable hota hai."]],
  ["NaOH se phenol ke liye 623 K aur 300 atm.", "फ़ीनॉल के लिए बहुत ज़्यादा तापमान और दबाव।", arom("OH"), "623 K, 300 atm"],
  ["Electrophile aaye to ortho/para par jata hai, par dheere.", "इलेक्ट्रोफ़ाइल ऑर्थो पैरा पर, पर धीरे।", arom("Cl", "E", "E"), "o/p, deactivating"],
  ["Sodium se do ring jud sakti hain (Fittig), ya ring aur alkyl (Wurtz-Fittig).", "सोडियम से दो रिंग जुड़ सकती हैं।", mol("r:ring@1,1.5 s:ring@2.8,1.5", "r-s"), "Fittig: biphenyl"]
]);
addLesson("polyx", "Polyhalogen compounds: kaam aur nuksaan", [
  ["Chloroform hawa aur light mein zehrili phosgene banata hai. Isliye gehri bhari bottle.", "क्लोरोफ़ॉर्म से ज़हरीली फ़ॉस्जीन बनती है।", apart("CHCl₃ COCl₂", 2.4), "2CHCl₃ + O₂ → 2COCl₂ + 2HCl", [["p0", "p1"]]],
  ["Iodoform pehle antiseptic tha, asar free iodine ka tha.", "आयोडोफ़ॉर्म पहले एंटीसेप्टिक था।", apart("CHI₃ I₂", 2.4), "iodoform"],
  ["CCl₄ aur freon ozone layer ko todte hain.", "कार्बन टेट्राक्लोराइड और फ्रेऑन ओज़ोन तोड़ते हैं।", apart("CCl₂F₂ O₃", 2.4), "Freon-12", null, ["Freon-12 ka formula?", ["CHCl₃", "CCl₂F₂", "CF₄"], 1, "Dichlorodifluoromethane."]],
  ["DDT zordaar keetnashak, par fat mein jama hota hai aur machhli ke liye zehrila.", "डी डी टी फैट में जमा होता है।", apart("DDT", 2), "persistent"]
]);

addTopic("rx-basics", U, R, "Naam, C–X bond, banana", ["Anaesthetic, malaria ki dawa aur thyroid hormone mein kya common hai?", "Teeno mein halogen hai."], ["cxbond", "rxprep"],
  [["Sabse zyada b.p.?", ["C₂H₅Cl", "C₂H₅Br", "C₂H₅I"], 2, "Bada halogen, zyada van der Waals.", "cxbond", 1],
   ["Pure alkyl chloride ke liye?", ["SOCl₂", "PCl₃", "HCl"], 0, "Gas side products.", "rxprep", 0],
   ["Finkelstein mein banta hai?", ["R–F", "R–I", "R–CN"], 1, "NaI.", "rxprep", 1],
   ["CH₂=CHCl?", ["Allylic", "Vinylic", "Benzylic"], 1, "sp² carbon par.", "cxbond", 2]],
  [["Bond", "C–F sabse mazboot, C–I sabse kamzor"], ["Banana", "alcohol (HX, PX₃, SOCl₂), alkene, Finkelstein, Swarts, Sandmeyer"], ["B.p.", "RI > RBr > RCl > RF; branching ghatata"], ["Solubility", "paani mein bahut kam"]]);
addTopic("rx-sn", U, R, "SN1, SN2 aur stereochemistry", ["Ek hi reaction do bilkul alag raaston se kaise ho sakti hai?", "Substrate ki bheed aur carbocation ki stability raasta tay karti hai."], ["sn2", "sn1"],
  [["SN2 ka stereochemistry?", ["Retention", "Inversion", "Racemisation"], 1, "Peeche se attack.", "sn2", 1],
   ["SN1 sabse tez?", ["CH₃Br", "C₂H₅Br", "(CH₃)₃CBr"], 2, "3° carbocation.", "sn1", 3],
   ["SN1 ka rate kis par?", ["[RX]", "[Nu]", "Dono"], 0, "Pehla step.", "sn1", 2],
   ["Leaving group sabse achha?", ["Cl⁻", "Br⁻", "I⁻"], 2, "Kamzor bond.", "sn2", 0]],
  [["SN2", "1 step; CH₃ > 1° > 2° > 3°; inversion"], ["SN1", "2 step; 3° > 2° > 1°; racemisation; polar protic"], ["Leaving", "I > Br > Cl >> F"], ["Chiral", "enantiomers, racemic mixture"]],
  lab(["mebr", "etbr", "secbr", "tbubr"], ["koh", "nai", "kcn", "agcn", "agno3"]));
addTopic("rx-elim", U, R, "Elimination aur metals", ["KOH wahi hai, par paani mein alag product aur alcohol mein alag. Kyun?", "Alcohol mein alkoxide strong base hai, woh H kheenchta hai."], ["elimin", "metals"],
  [["2-Bromopentane + alc. KOH major?", ["Pent-1-ene", "Pent-2-ene"], 1, "Saytzeff.", "elimin", 1],
   ["Alkene ke liye?", ["aq. KOH", "alc. KOH"], 1, "Elimination.", "elimin", 3],
   ["RMgX + H₂O?", ["ROH", "RH", "R–R"], 1, "Acid-base.", "metals", 1],
   ["Wurtz se butane ke liye?", ["CH₃Br", "C₂H₅Br"], 1, "Do ethyl.", "metals", 2]],
  [["aq. KOH", "substitution"], ["alc. KOH", "elimination, Saytzeff"], ["Mg / dry ether", "Grignard"], ["Na / dry ether", "Wurtz"], ["Ambident", "KCN → nitrile, AgCN → isocyanide"]],
  lab(["etbr", "ipbr", "secbr", "tbubr"], ["koh", "koha", "naome", "mg", "na"]));
addTopic("rx-aryl", U, R, "Haloarenes", ["Ethyl chloride aaram se OH⁻ se react karta hai, chlorobenzene nahi. Kyun?", "Resonance se C–Cl bond mazboot ho jata hai."], ["arylx"],
  [["Kam reactivity ki wajah?", ["Resonance", "Zyada mass", "Rang"], 0, "Partial double bond.", "arylx", 0],
   ["Chlorobenzene → phenol?", ["Room temp NaOH", "623 K, 300 atm"], 1, "Drastic.", "arylx", 2],
   ["Cl ka directing effect?", ["Meta", "Ortho/para"], 1, "+R.", "arylx", 3],
   ["2C₆H₅Cl + 2Na?", ["Biphenyl", "Toluene", "Benzene"], 0, "Fittig.", "arylx", 4]],
  [["Nucleophilic", "mushkil: resonance, sp², phenyl cation, repulsion"], ["o/p NO₂", "reactivity badhata"], ["EAS", "o/p, deactivating"], ["Metals", "Fittig, Wurtz-Fittig"]],
  lab(["phcl"], ["koh", "kcn", "mg", "na", "mecl_na", "hno3", "cl2", "mecl"]));
addTopic("rx-poly", U, R, "Polyhalogen compounds", ["Fridge ki gas ozone layer ka dushman kaise bani?", "Freon stratosphere mein radical chain shuru karte hain."], ["polyx"],
  [["CHCl₃ ko gehri bottle mein kyun?", ["Phosgene se bachne", "Rang ke liye"], 0, "Light aur hawa.", "polyx", 0],
   ["Ozone todne wala?", ["Freon", "Iodoform"], 0, "CFC.", "polyx", 2],
   ["DDT ki dikkat?", ["Jaldi toot jata", "Fat mein jama"], 1, "Persistent.", "polyx", 3],
   ["Iodoform ka antiseptic asar kisse?", ["CHI₃", "Free I₂"], 1, "Iodine nikalta hai.", "polyx", 1]],
  [["CH₂Cl₂", "solvent, paint remover"], ["CHCl₃", "solvent; phosgene khatra"], ["CHI₃", "purana antiseptic"], ["CCl₄", "ozone, cancer"], ["Freon", "refrigerant, ozone"], ["DDT", "insecticide, persistent"]]);
}

// Class 12, Unit 8: Aldehydes, Ketones and Carboxylic Acids
{
const U = "Class 12, Unit 8", R = "read-carbonyl.html";
const lab = (compounds, reagents) => ({ chapter: "carbonyl", full: "ch-carbonyl.html", compounds, reagents });
const co = (a, b, extra = "", bonds = "", o = "O", order = "=") => mol(`c:C@1.8,1.5 o:${o}@1.8,0.1 a:${a}@0.4,1.9 b:${b}@3.2,1.9 ${extra}`, `c${order}o c-a c-b ${bonds}`);

addLesson("costr", "C=O: carbon δ+, oxygen δ−", [
  ["Carbonyl carbon sp² hai: flat, 120 degree.", "कार्बोनिल कार्बन फ्लैट है।", co("CH₃", "H"), "ethanal, sp²"],
  ["Oxygen π electron apni taraf kheenchta hai.", "ऑक्सीजन पाई इलेक्ट्रॉन अपनी तरफ़ खींचता है।", co("CH₃", "H"), "resonance", [["c-o", "o"]]],
  ["Isliye carbon electrophile aur oxygen nucleophile.", "इसलिए कार्बन इलेक्ट्रोफ़ाइल और ऑक्सीजन न्यूक्लियोफ़ाइल।", co("CH₃", "H", "", "", "O⁻", "-"), "C⁺–O⁻"],
  ["Naam: aldehyde -al, ketone -one. CHO wala carbon hamesha number 1.", "नाम: एल्डिहाइड एल, कीटोन ओन।", co("CH₃", "CH₃"), "ethanal | propanone", null, ["Aldehyde aur ketone mein b.p. alcohol se kam kyun?", ["Mass kam", "Apne beech H-bond nahi"], 1, "O–H nahi hai."]]
]);
addLesson("coprep", "Aldehyde banane ke named reactions", [
  ["Rosenmund: acid chloride par H₂, Pd aur BaSO₄. Aldehyde par ruk jata hai.", "रोज़नमुंड: एसिड क्लोराइड से एल्डिहाइड।", co("R", "Cl"), "RCOCl + H₂ → RCHO + HCl  (Pd/BaSO₄)"],
  ["Stephen: nitrile ko SnCl₂ aur HCl se imine, phir paani.", "स्टीफ़न: नाइट्राइल से एल्डिहाइड।", row("R C N", "-#"), "RCN → RCH=NH → RCHO"],
  ["Etard: toluene aur chromyl chloride se benzaldehyde.", "इटार्ड: टॉल्यूईन से बेंज़ाल्डिहाइड।", arom("CH₃"), "CrO₂Cl₂, phir H₂O", null, ["Etard ka reagent?", ["CrO₂Cl₂", "KMnO₄", "PCC"], 0, "Chromyl chloride."]],
  ["Gattermann-Koch: benzene, CO aur HCl, AlCl₃ ke saath.", "गैटरमान कोख: बेंज़ीन से बेंज़ाल्डिहाइड।", arom("CHO"), "C₆H₆ + CO + HCl → C₆H₅CHO"],
  ["Ketone ke liye: dialkyl cadmium plus acid chloride, ya nitrile plus Grignard, ya Friedel-Crafts acylation.", "कीटोन के लिए अलग रास्ते।", co("R", "R′"), "R₂Cd + R′COCl → R′COR"]
]);
addLesson("nuadd", "Nucleophilic addition: kaun tez", [
  ["CN⁻ carbonyl carbon par attack karta hai.", "सी एन माइनस कार्बन पर अटैक करता है।", co("CH₃", "H", "n:CN⁻@1.8,3.1"), "HCN, base catalyst", [["n", "c"], ["c-o", "o"]]],
  ["Alkoxide bana, carbon ab tetrahedral.", "एल्कॉक्साइड बना।", co("CH₃", "H", "n:CN@1.8,3.1", "c-n", "O⁻", "-"), "intermediate"],
  ["H⁺ mila: cyanohydrin.", "साइनोहाइड्रिन बना।", co("CH₃", "H", "n:CN@1.8,3.1", "c-n", "OH", "-"), "CH₃CH(OH)CN"],
  ["Ketone mein do group bheed bhi karte hain aur δ+ bhi ghatate hain.", "कीटोन में भीड़ भी और डेल्टा प्लस भी कम।", co("CH₃", "CH₃"), "aldehyde > ketone", null, ["Sabse reactive?", ["HCHO", "CH₃CHO", "CH₃COCH₃"], 0, "Na bheed, na +I."]]
]);
addLesson("derivs", "NH₂–Z: oxime se 2,4-DNP tak", [
  ["Nitrogen ka lone pair carbonyl carbon par jata hai.", "नाइट्रोजन का लोन पेयर कार्बन पर जाता है।", co("CH₃", "H", "n:H₂N–Z@1.8,3.1"), "addition", [["n", "c"]]],
  ["Phir paani nikalta hai aur C=N banta hai.", "फिर पानी निकलता है और सी डबल बॉन्ड एन बनता है।", mol("c:C@1.8,1.5 n:N–Z@1.8,0.1 a:CH₃@0.4,1.9 b:H@3.2,1.9 w:H₂O@3.8,0.4", "c=n c-a c-b"), "addition–elimination"],
  ["Z badlo to naam badle: OH se oxime, NH₂ se hydrazone, DNP se peela-laal precipitate.", "ज़ेड बदलो तो नाम बदले।", apart("oxime hydrazone DNP", 2), "2,4-DNP: carbonyl ka test"],
  ["Alcohol aur dry HCl se aldehyde acetal banata hai.", "अल्कोहल से एसीटल।", mol("c:CH@1.8,1.5 a:CH₃@0.3,1.5 x:OC₂H₅@3.3,0.6 y:OC₂H₅@3.3,2.4", "c-a c-x c-y"), "acetal", null, ["Acetal wapas aldehyde kaise?", ["Aqueous acid", "Base", "H₂/Ni"], 0, "Hydrolysis."]]
]);
addLesson("tests", "Tollens, Fehling, iodoform", [
  ["Aldehyde ke carbon par H hai, woh aasani se oxidise hota hai.", "एल्डिहाइड आसानी से ऑक्सिडाइज़ होता है।", co("CH₃", "H"), "RCHO → RCOO⁻"],
  ["Tollens: silver ion chandi ban kar deewar par aaina banata hai.", "टॉलेंस: चाँदी का आईना।", apart("Ag⁺ Ag", 2.4), "silver mirror", [["p0", "p1"]]],
  ["Fehling: neela Cu²⁺ se laal Cu₂O. Aromatic aldehyde yeh test nahi dete.", "फ़ेलिंग: लाल कॉपर ऑक्साइड।", apart("Cu²⁺ Cu₂O", 2.4), "laal-bhoora ppt", null, ["Benzaldehyde Fehling dega?", ["Haan", "Nahi"], 1, "Resonance se stable."]],
  ["CH₃CO group ho to I₂ aur NaOH se peela iodoform.", "मिथाइल कीटोन से पीला आयोडोफ़ॉर्म।", apart("CH₃CO– CHI₃", 2.8), "iodoform test", [["p0", "p1"]]]
]);
addLesson("redox", "C=O ko CH₂ tak le jana", [
  ["NaBH₄, LiAlH₄ ya H₂ se alcohol milta hai.", "रिडक्शन से अल्कोहल।", co("CH₃", "CH₃"), "→ (CH₃)₂CHOH"],
  ["Clemmensen: zinc amalgam aur conc. HCl. Oxygen poora gayab.", "क्लेमेन्सन: ऑक्सीजन पूरा गायब।", mol("c:CH₂@1.8,1.5 a:CH₃@0.4,1.9 b:CH₃@3.2,1.9", "c-a c-b"), "Zn–Hg / HCl → CH₂"],
  ["Wolff-Kishner: hydrazine, phir KOH aur ethylene glycol mein garam. Nitrogen gas nikalti hai.", "वुल्फ़ किश्नर: नाइट्रोजन गैस निकलती है।", mol("c:CH₂@1.8,1.5 a:CH₃@0.4,1.9 b:CH₃@3.2,1.9 n:N₂@1.8,0.1", "c-a c-b"), "NH₂NH₂ / KOH", null, ["Acid-sensitive compound ke liye?", ["Clemmensen", "Wolff-Kishner"], 1, "Basic medium."]]
]);
addLesson("aldol", "Aldol: do aldehyde jud gaye", [
  ["Ethanal ka alpha H acidic hai. Base use kheenchta hai.", "अल्फ़ा हाइड्रोजन एसिडिक है।", mol("b:OH⁻@0,0.3 h:H@1,1 a:CH₂@1.4,2.2 c:CHO@2.8,2.2", "h-a a-c"), "dil. NaOH", [["b", "h"], ["h-a", "a"]]],
  ["Carbanion (enolate) bana. Woh doosre ethanal ke carbon par attack karta hai.", "एनोलेट दूसरे एथेनल पर अटैक करता है।", mol("n:CH₂⁻@0.4,2.2 c:CHO@0.4,0.8 d:CH@2.4,2.2 m:CH₃@3.8,2.2 o:O@2.4,0.8", "n-c d-m d=o"), "enolate", [["n", "d"], ["d-o", "o"]]],
  ["Naya C–C bond: 3-hydroxybutanal, yaani aldol.", "नया कार्बन कार्बन बॉन्ड: एल्डोल।", mol("m:CH₃@0,1.4 d:CH@1.3,1.4 o:OH@1.3,0.1 n:CH₂@2.6,1.4 c:CHO@3.9,1.4", "m-d d-o d-n n-c"), "aldol"],
  ["Garam karo to paani nikalta hai: but-2-enal.", "गर्म करने पर पानी निकलता है।", row("CH₃ CH CH CHO", "-=-"), "aldol condensation", null, ["Kaunsa aldol nahi dega?", ["CH₃CHO", "HCHO", "CH₃COCH₃"], 1, "Alpha H nahi."]]
]);
addLesson("canniz", "Cannizzaro: ek oxidise, ek reduce", [
  ["Formaldehyde mein alpha H nahi. Conc. NaOH daalo.", "अल्फ़ा हाइड्रोजन नहीं। कॉन्सन्ट्रेटेड सोडा डालो।", mol("c:C@1,1.5 o:O@1,0.1 h:H@0,2.6 k:H@2,2.6 n:OH⁻@3,1.5 d:HCHO@4.6,1.5", "c=o c-h c-k"), "2HCHO + NaOH", [["n", "c"], ["c-o", "o"]]],
  ["Ek molecule se hydride doosre molecule par jata hai.", "हाइड्राइड एक से दूसरे पर जाता है।", mol("c:C@1,1.5 o:O⁻@1,0.1 h:H@0,2.6 k:H@2.2,2.6 n:OH@3,1.5 d:HCHO@4.6,1.5", "c-o c-h c-k c-n"), "hydride transfer", [["c-k", "d"]]],
  ["Ek bana formate, doosra methanol. Isko disproportionation kehte hain.", "एक बना फ़ॉर्मेट, दूसरा मेथेनॉल।", apart("HCOONa CH₃OH", 2.8), "HCOONa + CH₃OH", null, ["Cannizzaro dene wala?", ["Benzaldehyde", "Ethanal", "Propanone"], 0, "Alpha H nahi."]],
  ["Aromatic aldehyde aur ketone ki ring par naya group meta par lagta hai.", "एरोमैटिक एल्डिहाइड में मेटा पर।", mol("r:ring@1.8,1.5 g1:CHO@3.3,1.5 m:NO₂@0.7,0.3", "r-g1 r-m"), "–CHO: meta director"]
]);
addLesson("acidprep", "Carboxylic acid banana", [
  ["1° alcohol ya aldehyde ko tez oxidise karo.", "प्राइमरी अल्कोहल को ऑक्सिडाइज़ करो।", row("CH₃ COOH"), "KMnO₄ / H⁺"],
  ["Benzene ki poori side chain, chahe kitni lambi, ek COOH ban jati hai.", "पूरी साइड चेन एक सी ओ ओ एच बनती है।", arom("COOH"), "C₆H₅CH₂CH₃ → C₆H₅COOH", null, ["tert-Butylbenzene oxidise hoga?", ["Haan", "Nahi"], 1, "Benzylic H nahi."]],
  ["Grignard aur dry ice: ek carbon zyada.", "ग्रीन्यार और ड्राई आइस: एक कार्बन ज़्यादा।", apart("RMgX CO₂ RCOOH", 1.8), "RMgX + CO₂, phir H⁺"],
  ["Nitrile, amide, ester, acid chloride aur anhydride ke hydrolysis se bhi.", "हाइड्रोलिसिस से भी।", row("R C N", "-#"), "RCN → RCONH₂ → RCOOH"]
]);
addLesson("acidity", "Acid itna acidic kyun", [
  ["Acid H⁺ chhodta hai, carboxylate bachta hai.", "एसिड एच प्लस छोड़ता है।", mol("r:CH₃@0,1.5 c:C@1.4,1.5 a:O@2.6,0.4 b:O⁻@2.6,2.6", "r-c c=a c-b"), "RCOOH ⇌ RCOO⁻ + H⁺"],
  ["Charge do oxygen par barabar bant jata hai.", "चार्ज दो ऑक्सीजन पर बराबर बँटता है।", mol("r:CH₃@0,1.5 c:C@1.4,1.5 a:O⁻@2.6,0.4 b:O@2.6,2.6", "r-c c-a c=b"), "do barabar structures", [["a", "c-a"], ["c-b", "b"]]],
  ["Cl jaisa group charge aur kheenchta hai: acid aur strong.", "क्लोरीन से एसिड और स्ट्रॉन्ग।", mol("r:CH₂Cl@0,1.5 c:C@1.4,1.5 a:O½−@2.6,0.4 b:O½−@2.6,2.6", "r-c c-a c-b"), "−I badhata hai", null, ["Sabse strong?", ["CH₃COOH", "ClCH₂COOH", "CF₃COOH"], 2, "Sabse zyada −I."]],
  ["Isliye acid NaHCO₃ se bhi CO₂ nikalta hai, phenol nahi.", "इसलिए एसिड कार्बन डाइऑक्साइड निकालता है।", apart("NaHCO₃ CO₂", 2.4), "–COOH ka test"]
]);
addLesson("acidrxn", "Acid ke reactions", [
  ["SOCl₂, PCl₅ se OH ki jagah Cl.", "ओ एच की जगह क्लोरीन।", co("CH₃", "Cl"), "CH₃COCl"],
  ["NH₃ se pehle salt, tez garam karne par amide.", "अमोनिया से एमाइड।", co("CH₃", "NH₂"), "CH₃CONH₂"],
  ["LiAlH₄ ya diborane se 1° alcohol. NaBH₄ se nahi.", "लिथियम एल्युमिनियम हाइड्राइड से अल्कोहल।", row("CH₃ CH₂ OH"), "CH₃CH₂OH"],
  ["Sodalime ke saath garam: CO₂ gaya, ek carbon kam.", "सोडालाइम से एक कार्बन कम।", apart("CH₄ Na₂CO₃", 2.4), "decarboxylation"],
  ["Br₂ aur red phosphorus se alpha carbon par Br. Yeh HVZ reaction hai.", "अल्फ़ा कार्बन पर ब्रोमीन।", mol("a:CH₂Br@0.6,1.5 b:COOH@2.4,1.5", "a-b"), "HVZ", null, ["Benzoic acid HVZ dega?", ["Haan", "Nahi"], 1, "Alpha H nahi."]]
]);

addTopic("co-basics", U, R, "Carbonyl group aur banana", ["Vanilla aur dalchini ki khushbu mein kaunsa group hai?", "Aldehyde group."], ["costr", "coprep"],
  [["Rosenmund se banta?", ["Alcohol", "Aldehyde", "Ketone"], 1, "Poisoned Pd.", "coprep", 0],
   ["Nitrile + SnCl₂/HCl, H₂O?", ["Aldehyde", "Amine", "Acid"], 0, "Stephen.", "coprep", 1],
   ["Carbonyl carbon?", ["Electrophile", "Nucleophile"], 0, "δ+.", "costr", 2],
   ["Benzene + CO + HCl?", ["Gattermann-Koch", "Reimer-Tiemann", "Kolbe"], 0, "Benzaldehyde.", "coprep", 3]],
  [["Structure", "sp², planar, polar"], ["Aldehyde banana", "oxidation, Rosenmund, Stephen, DIBAL-H, Etard, Gattermann-Koch"], ["Ketone banana", "R₂Cd, nitrile + RMgX, FC acylation"], ["B.p.", "alkane < ether < carbonyl < alcohol"]]);
addTopic("co-addition", U, R, "Nucleophilic addition", ["Formalin mein rakha specimen saalon kharab kyun nahi hota, aur HCHO itna reactive kyun hai?", "HCHO ka carbon khula aur sabse δ+ hai."], ["nuadd", "derivs"],
  [["Sabse kam reactive?", ["HCHO", "CH₃CHO", "C₆H₅COCH₃"], 2, "Bheed aur resonance.", "nuadd", 3],
   ["2,4-DNP kiska test?", ["Carbonyl", "Alcohol", "Acid"], 0, "Peela-laal ppt.", "derivs", 2],
   ["NH₂OH se?", ["Oxime", "Hydrazone", "Imine"], 0, "C=N–OH.", "derivs", 2],
   ["HCN addition ka catalyst?", ["Acid", "Base"], 1, "CN⁻ banata hai.", "nuadd", 0]],
  [["Mechanism", "Nu⁻ on C, alkoxide, H⁺"], ["Reactivity", "HCHO > RCHO > RCOR; ArCHO < alkyl CHO"], ["Reagents", "HCN, NaHSO₃, RMgX, ROH, NH₂–Z"], ["Test", "2,4-DNP"]],
  lab(["hcho", "etal", "prone", "acph"], ["hcn", "nahso3", "grig", "acetal", "dnp", "nh2oh"]));
addTopic("co-redox", U, R, "Tests, reduction, oxidation", ["Aaina banane mein chemistry ka kaunsa test kaam aata hai?", "Tollens test: aldehyde Ag⁺ ko chandi banata hai."], ["tests", "redox"],
  [["Silver mirror kaun?", ["Propanone", "Ethanal", "Ethanoic acid"], 1, "Aldehyde.", "tests", 1],
   ["Iodoform dene wala?", ["Pentan-3-one", "Propanone", "Methanal"], 1, "CH₃CO.", "tests", 3],
   ["Zn–Hg/HCl?", ["Clemmensen", "Wolff-Kishner"], 0, "Acidic.", "redox", 1],
   ["Fehling se laal ppt?", ["Cu", "Cu₂O", "CuO"], 1, "Cu(I).", "tests", 2]],
  [["Tollens", "aldehyde: mirror"], ["Fehling", "aliphatic aldehyde: laal Cu₂O"], ["Iodoform", "CH₃CO– / CH₃CH(OH)–"], ["Alcohol tak", "NaBH₄, LiAlH₄, H₂"], ["CH₂ tak", "Clemmensen, Wolff-Kishner"]],
  lab(["etal", "bzal", "prone", "acph"], ["tollens", "fehling", "iodo", "nabh4", "clem", "wk", "kmno4"]));
addTopic("co-aldol", U, R, "Aldol aur Cannizzaro", ["Alpha hydrogen ho ya na ho, isse poora raasta kaise badal jata hai?", "Alpha H ho to aldol, na ho to Cannizzaro."], ["aldol", "canniz"],
  [["Aldol ke liye zaroori?", ["Alpha H", "Ring", "Halogen"], 0, "Enolate.", "aldol", 0],
   ["2CH₃CHO, heat, NaOH?", ["But-2-enal", "Butanol", "Ethanoic acid"], 0, "Condensation.", "aldol", 3],
   ["C₆H₅CHO + conc. NaOH?", ["Aldol", "Benzyl alcohol + benzoate"], 1, "Cannizzaro.", "canniz", 2],
   ["Cross aldol (dono mein α H) se kitne product?", ["2", "3", "4"], 2, "Char.", "aldol", 2]],
  [["Aldol", "α H, dil. base; garam karne par α,β-unsaturated"], ["Cannizzaro", "α H nahi, conc. base"], ["Ring", "meta director"], ["Uses", "formalin, bakelite, solvent, perfume"]],
  lab(["hcho", "etal", "bzal", "prone"], ["aldol", "canniz", "hno3"]));
addTopic("co-acids", U, R, "Carboxylic acid: banana aur acidity", ["Sirka aur laal cheenti ke kaatne mein kya common hai?", "Carboxylic acids: ethanoic aur methanoic."], ["acidprep", "acidity"],
  [["RMgX + CO₂, H⁺?", ["Alcohol", "Acid", "Ketone"], 1, "Ek carbon zyada.", "acidprep", 2],
   ["Sabse acidic?", ["Ethanol", "Phenol", "Ethanoic acid"], 2, "Resonance do O par.", "acidity", 1],
   ["Ethylbenzene + KMnO₄?", ["Benzoic acid", "Phenylethanoic acid"], 0, "Poori chain.", "acidprep", 1],
   ["NaHCO₃ se CO₂?", ["Phenol", "Benzoic acid", "Ethanol"], 1, "Acid test.", "acidity", 3]],
  [["Banana", "oxidation, alkylbenzene, nitrile/amide, RMgX + CO₂, derivatives"], ["Acidity", "RCOOH > ArOH > H₂O > ROH"], ["EWG", "acidity badhata"], ["B.p.", "H-bond dimer"]]);
addTopic("co-acidrxn", U, R, "Acid ke reactions", ["Sabun aur nylon, dono acid se kaise judte hain?", "Fatty acids se sabun; adipic acid se nylon-6,6."], ["acidrxn"],
  [["–COOH → CH₂OH?", ["NaBH₄", "LiAlH₄"], 1, "Strong hydride.", "acidrxn", 2],
   ["Decarboxylation?", ["Sodalime", "SOCl₂", "Red P"], 0, "CO₂ nikalta.", "acidrxn", 3],
   ["HVZ mein substitution?", ["α carbon", "β carbon"], 0, "Alpha.", "acidrxn", 4],
   ["Acid + SOCl₂?", ["Acid chloride", "Alkyl chloride"], 0, "RCOCl.", "acidrxn", 0]],
  [["PCl₅/SOCl₂", "acid chloride"], ["NH₃, heat", "amide"], ["LiAlH₄ / B₂H₆", "1° alcohol"], ["Sodalime", "R–H"], ["Br₂/red P", "α-bromo acid"], ["Ring", "meta; Friedel-Crafts nahi"]],
  lab(["meacid", "bzacid"], ["nahco3", "na", "ester", "socl2", "nh3", "lah", "soda", "hvz", "p2o5"]));
}

// Class 12, Unit 9: Amines, and Unit 10: Biomolecules
{
const U = "Class 12, Unit 9", R = "read-amines.html";
const lab = (compounds, reagents) => ({ chapter: "amines", full: "ch-amines.html", compounds, reagents });
const n3 = (a, b, c) => mol(`n:N@2,1.4 a:${a}@0.5,2 b:${b}@2,3 c:${c}@3.5,2 l:••@2,0.2`, "n-a n-b n-c");

addLesson("amstr", "Amine: ammonia ke H badlo", [
  ["Nitrogen par teen bond aur ek lone pair: pyramid shape.", "नाइट्रोजन पर तीन बॉन्ड और एक लोन पेयर: पिरामिड।", n3("H", "H", "H"), "NH₃"],
  ["Ek H ki jagah ethyl: 1° amine.", "एक हाइड्रोजन की जगह एथाइल: प्राइमरी।", n3("C₂H₅", "H", "H"), "ethanamine (1°)"],
  ["Do jagah: 2°. Teeno: 3°.", "दो जगह: सेकेंडरी।", n3("C₂H₅", "C₂H₅", "H"), "N-ethylethanamine (2°)"],
  ["Yahan degree nitrogen par jude carbon se ginte hain.", "यहाँ डिग्री नाइट्रोजन से गिनते हैं।", n3("C₂H₅", "C₂H₅", "C₂H₅"), "3°", null, ["(CH₃)₃CNH₂ kaunsa amine?", ["1°", "3°"], 0, "N par ek hi carbon."]]
]);
addLesson("amprep", "Amine banane ke chhe raaste", [
  ["Nitrobenzene ko Fe aur HCl se reduce karo: aniline.", "नाइट्रोबेंज़ीन से एनिलीन।", arom("NH₂"), "C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O"],
  ["Alkyl halide aur ammonia: 1°, 2°, 3° ka mixture. Ammonia bahut zyada lo to 1°.", "अमोनोलिसिस से मिक्सचर।", row("C₂H₅ NH₂"), "ammonolysis"],
  ["Nitrile ya amide ko LiAlH₄ se reduce karo.", "नाइट्राइल या एमाइड को रिड्यूस करो।", row("CH₃ CH₂ NH₂"), "CH₃CN → CH₃CH₂NH₂ (ek carbon zyada)"],
  ["Gabriel phthalimide se sirf shuddh 1° aliphatic amine.", "गेब्रियल से सिर्फ़ प्राइमरी एमीन।", row("R NH₂"), "Gabriel", null, ["Aniline Gabriel se banega?", ["Haan", "Nahi"], 1, "Aryl halide substitution nahi deta."]],
  ["Hoffmann: amide, Br₂ aur NaOH. Carbonyl carbon nikal jata hai, ek carbon kam.", "हॉफ़मान से एक कार्बन कम।", apart("RCONH₂ RNH₂", 2.8), "RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O", [["p0", "p1"]]]
]);
addLesson("basic", "Basicity: kaun H⁺ jaldi lega", [
  ["Amine ka lone pair H⁺ pakadta hai.", "एमीन का लोन पेयर एच प्लस पकड़ता है।", mol("a:C₂H₅@0.4,1.4 n:N@1.8,1.4 h:H⁺@3.4,1.4", "a-n"), "base", [["n", "h"]]],
  ["Alkyl group electron dhakelta hai, to aliphatic amine ammonia se strong.", "एल्काइल से एमीन अमोनिया से स्ट्रॉन्ग।", mol("a:C₂H₅@0.4,1.4 n:N⁺@1.8,1.4 h:H@3.4,1.4", "a-n n-h"), "+I effect", [["a", "n"]]],
  ["Paani mein solvation aur bheed bhi aate hain, isliye order seedha nahi.", "पानी में क्रम सीधा नहीं होता।", apart("2° 3° 1° NH₃", 1.6), "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃"],
  ["Aniline mein lone pair ring mein ghoomne chala jata hai, to base kamzor.", "एनिलीन में लोन पेयर रिंग में चला जाता है।", arom("NH₂"), "pKb 9.38", [["g1", "r-g1"]], ["Sabse strong base?", ["Aniline", "NH₃", "Ethanamine"], 2, "+I, aur lone pair free."]],
  ["Methyl wale mein order: dimethylamine, methylamine, trimethylamine, ammonia.", "मिथाइल वालों का क्रम अलग है।", apart("2° 1° 3° NH₃", 1.6), "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃"]
]);
addLesson("amtests", "1°, 2°, 3° ko alag pehchaanna", [
  ["Carbylamine: chloroform aur alcoholic KOH, garam. Sirf 1° amine se bahut buri gandh.", "कार्बिलएमीन: सिर्फ़ प्राइमरी से बुरी गंध।", row("C₂H₅ N C", "-#"), "isocyanide"],
  ["Hinsberg: 1° ka product alkali mein ghulta hai.", "हिन्सबर्ग: प्राइमरी का प्रोडक्ट घुलता है।", apart("1° soluble", 2.4), "N–H acidic"],
  ["2° ka product nahi ghulta, 3° react hi nahi karta.", "सेकेंडरी का नहीं घुलता।", apart("2° insoluble", 2.4), "N–H nahi", null, ["Hinsberg se react na karne wala?", ["1°", "2°", "3°"], 2, "N par H nahi."]],
  ["Nitrous acid: 1° aliphatic se N₂ ke bubbles aur alcohol.", "नाइट्रस एसिड से नाइट्रोजन।", apart("C₂H₅OH N₂", 2.8), "C₂H₅NH₂ + HNO₂"],
  ["Aniline bromine water se turant safed tribromoaniline deta hai.", "एनिलीन से सफ़ेद प्रेसिपिटेट।", arom("NH₂", "Br", "Br", "Br"), "2,4,6-tribromoaniline"]
]);
addLesson("diazo", "Diazonium salt: ek compound, aath raaste", [
  ["Aniline, NaNO₂ aur HCl, barf mein: 273 se 278 kelvin.", "एनिलीन से बर्फ़ में डायज़ोनियम सॉल्ट।", arom("N₂⁺"), "C₆H₅N₂⁺Cl⁻"],
  ["N₂ bahut achha leaving group. Cu(I) se Cl, Br, CN lagao: Sandmeyer.", "सैंडमायर: क्लोरीन, ब्रोमीन, साइनाइड।", mol("r:ring@1,1.5 g:Cl@2.5,1.5 n:N₂@4,0.4", "r-g"), "Cu₂Cl₂ / HCl"],
  ["KI se iodine, HBF₄ aur garmi se fluorine.", "के आई से आयोडीन।", arom("I"), "Ar–I | Ar–F"],
  ["Garam paani se phenol, H₃PO₂ se benzene.", "गर्म पानी से फ़ीनॉल।", arom("OH"), "Ar–OH | Ar–H", null, ["Diazonium se benzene ke liye?", ["H₃PO₂", "KI", "H₂O"], 0, "Reduction."]],
  ["Phenol ke saath coupling: N=N bacha rehta hai aur orange dye banta hai.", "कपलिंग से ऑरेंज डाई।", mol("r:ring@0.5,1.5 n:N@1.8,1.5 m:N@2.9,1.5 s:ring@4.2,1.5 o:OH@5.7,1.5", "r-n n=m m-s s-o"), "p-hydroxyazobenzene"]
]);

addTopic("am-basics", U, R, "Amine: structure aur banana", ["Machhli ki gandh kis tarah ke compound se aati hai?", "Chhote amines se."], ["amstr", "amprep"],
  [["Amine ka shape?", ["Planar", "Pyramidal", "Linear"], 1, "sp³ + lone pair.", "amstr", 0],
   ["Hoffmann se propanamine?", ["Propanamide", "Butanamide"], 1, "Ek carbon kam.", "amprep", 4],
   ["Pure 1° amine ka method?", ["Ammonolysis", "Gabriel"], 1, "Mixture nahi.", "amprep", 3],
   ["CH₃CN reduction?", ["Methanamine", "Ethanamine"], 1, "Dono carbon rehte.", "amprep", 2]],
  [["Structure", "pyramidal, lone pair"], ["Banana", "nitro reduction, ammonolysis, nitrile, amide, Gabriel, Hoffmann"], ["B.p.", "1° > 2° > 3°"], ["Naam", "alkanamine; N-substituent"]]);
addTopic("am-basicity", U, R, "Basicity", ["Aniline mein bhi NH₂ hai, phir woh ammonia se kamzor base kyun?", "Lone pair ring ke saath resonance mein busy hai."], ["basic"],
  [["Sabse kamzor?", ["Aniline", "Methanamine", "NH₃"], 0, "Delocalised.", "basic", 3],
   ["Ethyl series paani mein sabse strong?", ["1°", "2°", "3°"], 1, "+I aur solvation ka santulan.", "basic", 2],
   ["pKb chhota matlab?", ["Strong base", "Kamzor base"], 0, "Kb bada.", "basic", 3],
   ["Aniline par –NO₂ se basicity?", ["Badhegi", "Ghategi"], 1, "Electron kheenchta.", "basic", 3]],
  [["Gas phase", "3° > 2° > 1° > NH₃"], ["Ethyl (aq)", "2° > 3° > 1° > NH₃"], ["Methyl (aq)", "2° > 1° > 3° > NH₃"], ["Aniline", "pKb 9.38"], ["Substituent", "+I/+R badhate; −I/−R ghatate"]],
  lab(["et1", "et2", "et3", "ani"], ["hcl", "acoh", "h2o", "naoh"]));
addTopic("am-tests", U, R, "Reactions aur tests", ["Teen amine ki bottle, label nahi. Kaise pehchaanein?", "Hinsberg aur carbylamine test se."], ["amtests"],
  [["Carbylamine test?", ["1°", "2°", "3°"], 0, "Do N–H chahiye.", "amtests", 0],
   ["Alkali mein ghulne wala sulphonamide?", ["1° ka", "2° ka"], 0, "Acidic N–H.", "amtests", 1],
   ["N₂ gas dene wala?", ["C₂H₅NH₂", "(C₂H₅)₂NH"], 0, "1° aliphatic.", "amtests", 3],
   ["Aniline + Br₂ water?", ["Mono", "Tribromo"], 1, "Bahut activating.", "amtests", 4]],
  [["Carbylamine", "sirf 1°"], ["Hinsberg", "1° soluble, 2° insoluble, 3° nahi"], ["HNO₂", "1° aliphatic N₂; aromatic diazonium"], ["Acylation", "1°, 2°"], ["Aniline ring", "Br₂ tribromo; FC nahi"]],
  lab(["et1", "et2", "et3", "ani"], ["carbyl", "hins", "hno2", "accl", "mei", "br2"]));
addTopic("am-diazo", U, R, "Diazonium salts", ["Kapde ke chamakdar orange rang kaise bante hain?", "Azo coupling se."], ["diazo"],
  [["Diazotisation temperature?", ["273–278 K", "373 K"], 0, "Warna phenol.", "diazo", 0],
   ["Cu₂Br₂/HBr?", ["Sandmeyer", "Gattermann-Koch"], 0, "Bromobenzene.", "diazo", 1],
   ["Fluorobenzene?", ["KF", "HBF₄, heat"], 1, "Fluoroborate.", "diazo", 2],
   ["Coupling mein N₂?", ["Nikalta hai", "Bacha rehta"], 1, "Azo dye.", "diazo", 4]],
  [["Banana", "ArNH₂ + NaNO₂ + 2HCl, 273–278 K"], ["Sandmeyer", "Cl, Br, CN"], ["KI / HBF₄", "I / F"], ["H₂O / H₃PO₂", "OH / H"], ["Coupling", "phenol orange, aniline peela"]],
  lab(["diaz"], ["cucl", "cubr", "cucn", "ki", "hbf4", "h2o", "h3po2", "phoh", "aniline"]));
}

{
const U = "Class 12, Unit 10", R = "read-biomolecules.html";
const lab = (compounds, reagents) => ({ chapter: "biomolecules", full: "ch-biomolecules.html", compounds, reagents });
const chain = (a, b) => mol(`a:${a}@0,1.4 b:(CHOH)₄@2,1.4 c:${b}@4,1.4`, "a-b b-c");

addLesson("glucose", "Glucose ka structure kaise pata chala", [
  ["Formula C₆H₁₂O₆. HI ke saath lamba garam karne par n-hexane: chhe carbon seedhi line mein.", "एच आई से नॉर्मल हेक्सेन: छह कार्बन सीधी लाइन में।", row("C C C C C C"), "n-hexane"],
  ["Hydroxylamine se oxime, HCN se cyanohydrin: carbonyl group hai.", "कार्बोनिल ग्रुप है।", chain("CHO", "CH₂OH"), "C=O hai"],
  ["Bromine water se gluconic acid: carbonyl aldehyde hai.", "ब्रोमीन वॉटर से ग्लूकोनिक एसिड।", chain("COOH", "CH₂OH"), "gluconic acid"],
  ["Nitric acid se dono sire acid: saccharic acid. Yaani ek 1° alcohol group bhi hai.", "नाइट्रिक एसिड से सैकेरिक एसिड।", chain("COOH", "COOH"), "saccharic acid"],
  ["Acetic anhydride se pentaacetate: paanch OH group.", "पाँच ओ एच ग्रुप।", chain("CHO", "CH₂OH"), "pentaacetate", null, ["Glucose NaHSO₃ se addition deta hai?", ["Haan", "Nahi"], 1, "CHO ring mein band hai."]],
  ["Kyunki C-5 ka OH, CHO par jud kar ring bana leta hai. α aur β do roop: anomers.", "सी फ़ाइव का ओ एच रिंग बनाता है। अल्फ़ा और बीटा।", mol("a:C1@3.4,1.5 o:O@2.4,0.3 b:C5@1,0.3 c:C4@0,1.5 d:C3@1,2.8 e:C2@2.4,2.8", "a-o o-b b-c c-d d-e e-a"), "pyranose ring"]
]);
addLesson("sugars", "Do sugar kaise judte hain", [
  ["Do monosaccharide ek paani chhod kar oxygen se judte hain: glycosidic linkage.", "ग्लाइकोसिडिक लिंकेज।", row("Glc O Glc", "", 1.4, "a", 0, 1.8), "C1–O–C4: maltose"],
  ["Sucrose mein dono ke reducing group judne mein lag gaye: non-reducing.", "सुक्रोज़ नॉन रिड्यूसिंग है।", row("Glc O Fru", "", 1.4, "a", 0, 1.8), "C1–C2: sucrose"],
  ["Hydrolysis ke baad rotation dextro se laevo: invert sugar.", "इन्वर्ट शुगर।", apart("Glc Fru", 2.8), "+52.5° aur −92.4°", null, ["Reducing sugar nahi?", ["Maltose", "Lactose", "Sucrose"], 2, "Free CHO nahi ban sakta."]],
  ["Starch alpha glucose se, cellulose beta glucose se. Insaan cellulose nahi pacha sakta.", "स्टार्च अल्फ़ा से, सेलुलोज़ बीटा से।", row("Glc Glc Glc Glc"), "amylose: α, C1–C4"],
  ["Amylopectin aur glycogen mein C1–C6 se shaakha nikalti hai.", "शाखाएँ सी वन सी सिक्स से।", mol("a:Glc@0,1 b:Glc@1.4,1 c:Glc@2.8,1 d:Glc@4.2,1 e:Glc@2,2.4 f:Glc@3.4,2.4", "a-b b-c c-d b-e e-f"), "branch: C1–C6"]
]);
addLesson("protein", "Amino acid se protein tak", [
  ["Amino acid paani mein zwitter ion: ek sire par plus, doosre par minus.", "ज़्विटर आयन।", row("H₃N⁺ CH₂ COO⁻"), "amphoteric"],
  ["Ek ka COOH aur doosre ka NH₂ paani chhod kar peptide bond banate hain.", "पेप्टाइड बॉन्ड बनता है।", row("NH₂ CH₂ CO NH CH₂ COOH"), "–CO–NH–"],
  ["Amino acids ka kram primary structure hai.", "प्राइमरी स्ट्रक्चर क्रम है।", row("Gly Ala Val Ser Gly"), "primary"],
  ["Hydrogen bonds se helix ya sheet: secondary.", "हेलिक्स या शीट: सेकेंडरी।", mol("a:aa@0,1 b:aa@1,2.2 c:aa@2,1 d:aa@3,2.2 e:aa@4,1", "a-b b-c c-d d-e"), "α-helix, β-sheet"],
  ["Garmi ya pH se folding khul jati hai: denaturation. Kram bacha rehta hai.", "डीनेचुरेशन: क्रम बचा रहता है।", row("aa aa aa aa aa"), "ubla anda", null, ["Denaturation mein kya bachta?", ["Primary", "Secondary", "Tertiary"], 0, "Covalent peptide bonds nahi tootte."]],
  ["Enzyme bhi protein hain, jo activation energy ghatate hain aur bahut specific hote hain.", "एंज़ाइम एक्टिवेशन एनर्जी घटाते हैं।", apart("E S ES P", 1.6), "E + S → ES → E + P", [["p0", "p1"]]]
]);
addLesson("vitamins", "Vitamins: kami se kya hota hai", [
  ["A, D, E, K fat mein ghulte hain aur body mein jama hote hain.", "ए डी ई के फैट में घुलते हैं।", apart("A D E K", 1.6), "fat soluble"],
  ["B group aur C paani mein ghulte hain, roz chahiye.", "बी और सी पानी में घुलते हैं।", apart("B₁ B₂ B₆ B₁₂ C", 1.4), "water soluble", null, ["Jo B vitamin jama hota hai?", ["B₁", "B₆", "B₁₂"], 2, "Exception."]],
  ["A ki kami se raat ko na dikhna, C se scurvy, D se rickets.", "विटामिन की कमी से बीमारी।", apart("A C D", 2), "night blindness | scurvy | rickets"],
  ["B₁ se beri-beri, B₁₂ se pernicious anaemia, K se khoon der se jamta.", "और बीमारियाँ।", apart("B₁ B₁₂ K", 2), "beri-beri | anaemia | clotting"]
]);
addLesson("dna", "DNA, RNA aur hormones", [
  ["Nucleotide mein teen hisse: base, sugar, phosphate.", "न्यूक्लियोटाइड के तीन हिस्से।", row("Base Sugar Phosphate", "", 1.4, "a", 0, 1.8), "nucleoside = base + sugar"],
  ["DNA ke do strand: A ke saamne T do hydrogen bond se, G ke saamne C teen se.", "ए के सामने टी, जी के सामने सी।", mol("a:A@0,0.5 t:T@0,2.3 g:G@2,0.5 c:C@2,2.3", "a=t g#c"), "A=T, G≡C", null, ["RNA mein T ki jagah?", ["Uracil", "Adenine"], 0, "U."]],
  ["RNA single strand: messenger, ribosomal, transfer.", "आर एन ए तीन तरह के।", row("A U G C"), "mRNA, rRNA, tRNA"],
  ["Hormones khoon se sandesh le jate hain. Insulin sugar ghatata hai, glucagon badhata hai.", "इंसुलिन शुगर घटाता है।", apart("insulin glucagon", 2.8), "blood glucose"],
  ["Thyroxine mein iodine hai. Kami se goitre.", "थायरॉक्सिन में आयोडीन है।", apart("thyroxine I₂", 2.8), "iodised salt"]
]);

addTopic("bio-carbs", U, R, "Carbohydrates", ["Roti zyada chabane par meethi kyun lagti hai?", "Laar ka enzyme starch ko chhoti sugar mein todta hai."], ["glucose", "sugars"],
  [["Br₂ water glucose ko?", ["Gluconic acid", "Saccharic acid"], 0, "Sirf CHO.", "glucose", 2],
   ["α aur β glucose?", ["Anomers", "Metamers"], 0, "C1 par fark.", "glucose", 5],
   ["Sucrose ke units?", ["Glc + Glc", "Glc + Fru", "Glc + Gal"], 1, "C1–C2.", "sugars", 1],
   ["Cellulose ki unit?", ["α-glucose", "β-glucose"], 1, "β.", "sugars", 3]],
  [["Mono", "glucose, fructose, ribose"], ["Di", "sucrose (non-reducing), maltose, lactose"], ["Poly", "starch, cellulose, glycogen"], ["Glucose saboot", "HI, NH₂OH, Br₂ water, Ac₂O, HNO₃"], ["Ring", "glucose pyranose, fructose furanose"]],
  lab(["glu", "fru", "suc", "mal", "starch"], ["tollens", "br2", "hno3", "acid", "iodine", "zymase"]));
addTopic("bio-protein", U, R, "Proteins aur enzymes", ["Ubla anda wapas kachcha kyun nahi hota?", "Protein denature ho chuka hai."], ["protein"],
  [["Peptide bond?", ["–CO–O–", "–CO–NH–", "–O–"], 1, "Amide.", "protein", 1],
   ["Secondary structure ka bond?", ["Hydrogen", "Ionic", "Metallic"], 0, "H-bond.", "protein", 3],
   ["Optically inactive amino acid?", ["Alanine", "Glycine"], 1, "R = H.", "protein", 0],
   ["Enzyme kya ghatata hai?", ["ΔH", "Activation energy"], 1, "Catalyst.", "protein", 5]],
  [["Amino acid", "zwitter ion; essential vs non-essential"], ["Shape", "fibrous (keratin), globular (insulin)"], ["Levels", "1° sequence, 2° helix/sheet, 3° folding, 4° subunits"], ["Denaturation", "1° bachta"], ["Enzyme", "specific biocatalyst"]],
  lab(["gly", "alb"], ["acid", "naoh", "water", "boil", "hno2", "gly"]));
addTopic("bio-vitdna", U, R, "Vitamins, nucleic acids, hormones", ["Purane naavikon ke masoodon se khoon kyun aata tha?", "Vitamin C ki kami: scurvy."], ["vitamins", "dna"],
  [["Fat soluble?", ["Vitamin C", "Vitamin K", "B₁"], 1, "A, D, E, K.", "vitamins", 0],
   ["Scurvy kiski kami?", ["A", "C", "D"], 1, "Ascorbic acid.", "vitamins", 2],
   ["DNA mein nahi?", ["Uracil", "Thymine"], 0, "RNA mein.", "dna", 1],
   ["Sugar ghatane wala hormone?", ["Insulin", "Glucagon"], 0, "Insulin.", "dna", 3]],
  [["Vitamins", "ADEK fat; B, C water"], ["Kami", "A night blindness, C scurvy, D rickets, K clotting"], ["DNA", "deoxyribose, ATGC, double helix"], ["RNA", "ribose, AUGC, single"], ["Hormones", "steroid, peptide, amino acid derivative"]]);
}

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

// English text for Class 12, Unit 7
Object.assign(EN_LESSONS, {
hydration: ["Alkene + water (acid catalyst): how the alcohol forms", [
"This is propene. Look: there is a double bond between two carbons, one σ and one π.",
"Water alone cannot attack this double bond. So we add a little acid, which gives H⁺.",
"Step 1. The π electrons are loosely held. They go and grab the H⁺. Watch the orange arrow.",
"H joined the end CH₂, so the middle carbon now carries a positive charge. This is a 2° carbocation.",
"Why not the other way? That would give a 1° carbocation, which is less stable. This is the real reason behind Markovnikov's rule.",
"Step 2. Now water arrives. A lone pair on oxygen goes to the positive carbon.",
"Water has joined, but oxygen now carries the positive charge, because it has three bonds.",
"Step 3. Oxygen keeps the electrons of one O–H bond, and H⁺ leaves.",
"Propan-2-ol is formed. We got the H⁺ back, so the acid is only a catalyst."],
{1:"H₂SO₄ gives H⁺", 5:"H₂O attacks"}],
hydroboration: ["Hydroboration–oxidation: adding water the other way round", [
"The same propene. But now we want OH on the end carbon. The acid method cannot do that.",
"Diborane arrives. Boron has only six electrons, so it is hungry for electrons.",
"Two things happen together: π electrons move to boron, and the B–H electrons move to the other carbon.",
"Boron goes to the end carbon, which has more H. There is less crowding there.",
"The two remaining H of BH₂ also add to two more propene molecules. We get tripropylborane.",
"Now hydrogen peroxide and NaOH. OH takes the place of boron every time.",
"We get propan-1-ol. It looks anti-Markovnikov, and the yield is excellent. This is H. C. Brown's discovery."],
{2:"one step, same side"}],
reduction: ["Reduction of aldehydes and ketones", [
"This is ethanal. In C=O, oxygen pulls electrons towards itself, so carbon is slightly positive.",
"NaBH₄ or LiAlH₄ supply hydride, H⁻: a hydrogen carrying two electrons.",
"H⁻ attacks the carbon, and the π electrons move onto oxygen.",
"Oxygen is now negative. The carbon has changed from flat to tetrahedral.",
"Water or acid supplies H⁺. Oxygen picks it up.",
"Ethanol is formed. Remember: an aldehyde always gives a 1° alcohol.",
"Now take a ketone, propanone. The carbon carries two CH₃. H⁻ attacks in the same way.",
"We get propan-2-ol. A ketone always gives a 2° alcohol. H₂ gas with Ni, Pt or Pd does the same."]],
acidred: ["Alcohols from acids and esters", [
"In ethanoic acid the carbon holds two oxygens. It is highly oxidised, so it is hard to reduce.",
"Only a strong reducing agent works: LiAlH₄. NaBH₄ fails here.",
"The C=O oxygen is removed and two H join the carbon. We get ethanol, a 1° alcohol, in very good yield.",
"But LiAlH₄ is costly. Industry first converts the acid into an ester.",
"Then H₂ gas over a catalyst splits the ester. We get two alcohols."]],
grignard: ["Alcohols from Grignard reagents", [
"First understand one symbol. A bond holds two electrons. Carbon is more electronegative than Mg, so the electrons shift towards carbon.",
"So carbon gets a small negative charge, written δ− (delta minus), and Mg a small positive one, δ+. Not a full charge, only a part.",
"This is a Grignard reagent, CH₃MgBr. Because of that shift, carbon behaves as if negative.",
"In front is methanal, HCHO. Its carbon is δ+. Negative and positive will attract.",
"The CH₃ electrons go to the carbonyl carbon, and the π electrons move to oxygen.",
"A new C–C bond is formed. This is the power of Grignard: the carbon chain grows.",
"Add water only now. If added earlier, the Grignard reagent would turn into methane and be wasted.",
"Methanal gave ethanol: a 1° alcohol.",
"Now use ethanal instead of methanal. The carbon already carries one CH₃.",
"After water we get propan-2-ol: a 2° alcohol.",
"And now a ketone, propanone. The carbon already carries two CH₃.",
"We get 2-methylpropan-2-ol: a 3° alcohol. Remember: methanal gives 1°, other aldehydes 2°, ketones 3°."],
{0:"C (2.5) vs Mg (1.3)", 1:"δ− = slightly negative,  δ+ = slightly positive"}],
classify: ["How to spot 1°, 2° and 3° alcohols", [
"In an alcohol the OH group sits on an sp³ carbon. Look only at that carbon.",
"One other carbon is attached to it. This is a primary, 1°, alcohol: ethanol.",
"Now two carbons are attached. Secondary, 2°: propan-2-ol.",
"Now three carbons are attached. What is this one?",
"Tertiary, 3°: 2-methylpropan-2-ol. In the name, the OH carbon gets the lowest possible number."],
{0:"the carbon holding OH"}, {3:["What is the degree of this alcohol?", null, "Three carbons are attached to the OH carbon."]}],
families: ["Alcohol, phenol and ether: the difference", [
"If OH sits directly on a benzene ring, it is not an alcohol. It is a phenol.",
"The C–O bond in phenol, 136 pm, is shorter than in methanol. Oxygen's electrons spread into the ring, so the bond is partly double.",
"In an ether, oxygen has carbon on both sides. There is no O–H.",
"Same groups on both sides make a symmetrical ether, different ones an unsymmetrical ether. IUPAC name here: ethoxyethane."]],
industry: ["Methanol and ethanol in industry", [
"Methanol was first made from wood, so it is called wood spirit.",
"Today it is made from carbon monoxide and hydrogen over a ZnO–Cr₂O₃ catalyst at high temperature and pressure.",
"Methanol is poisonous. Drinking even a little can cause blindness.",
"Ethanol is made from sugar. The enzyme zymase in yeast breaks down glucose.",
"We get two ethanol and two carbon dioxide. Above 14 percent alcohol the enzyme stops working."],
{3:"yeast, without air"}],
sodium: ["Alcohol + sodium: behaving like an acid", [
"The O–H bond in ethanol is polar. Oxygen keeps the electrons closer to itself.",
"We drop in a piece of sodium. What happens?",
"The O–H electrons stay on oxygen. H separates.",
"Sodium ethoxide is formed, and two H join to give bubbles of H₂ gas."],
{2:"O–H breaks"}, {1:["Which bond will break?", null, "Na is an active metal; it displaces the acidic H."]}],
alkylacid: ["1°, 2° or 3°: which is most acidic?", [
"An acid is as strong as its anion is stable. Here the anion is the alkoxide, O⁻.",
"An alkyl group pushes electrons (+I effect). Watch: more electrons arrive on an oxygen that is already negative.",
"In a 3° alkoxide three alkyl groups push. O⁻ becomes even less stable.",
"So acidity: 1° > 2° > 3°. And alcohols are weaker acids than water."],
{2:"three +I groups"}],
phenolacid: ["Why phenol is a million times more acidic than ethanol", [
"When phenol gives up H⁺, a phenoxide ion is left.",
"The negative charge on oxygen moves into the ring. This is resonance.",
"The charge is spread out, so the ion is stable. In ethoxide the charge is stuck on one oxygen.",
"Now put NO₂ at the para position. Think about the acidity.",
"It increases: pKa falls from 10 to 7.1. An electron-giving group like CH₃ lowers the acidity."],
{}, {3:["Adding NO₂ makes the acidity", ["Higher","Lower","Same"], "NO₂ pulls electrons and spreads the charge further."]}],
hbond: ["Why alcohols boil at such high temperatures", [
"Two ethanol molecules come close.",
"H in O–H is δ+. It is attracted to a lone pair on the neighbour's oxygen. This is a hydrogen bond.",
"To boil the liquid these bonds must be broken, so more heat is needed. An ether has no O–H, so it has no such link."],
{0:"two molecules"}],
ester: ["Esterification: the sweet-smelling ester", [
"Heat the acid and the alcohol with conc. H₂SO₄.",
"The alcohol's oxygen attacks the acid's carbon.",
"The acid's OH and the alcohol's H make water. What remains is the ester.",
"The reaction also runs backwards, so water is removed to get more ester."],
{3:"Le Chatelier: remove water"}],
lucas: ["Lucas test: why a 3° alcohol turns cloudy at once", [
"Add Lucas reagent, conc. HCl with ZnCl₂, to a 3° alcohol.",
"First oxygen picks up H⁺. OH is a poor leaving group, but water is a good one.",
"Now the C–O bond breaks and water leaves.",
"A 3° carbocation forms. Three CH₃ groups stabilise it, so it forms quickly.",
"Cl⁻ adds. The alkyl chloride does not dissolve in water, so the mixture turns cloudy at once.",
"Now think of ethanol, a 1° alcohol.",
"This difference identifies all three: 3° at once, 2° in a few minutes, 1° not at room temperature."],
{6:"3° at once | 2° ~5 min | 1° none"}, {5:["A 1° alcohol at room temperature gives", ["Instant turbidity","Turbidity in 5 minutes","No turbidity"], "The 1° carbocation is unstable; heat is needed."]}],
oxidation: ["Oxidation: stop at aldehyde or go on to acid", [
"In oxidation an alcohol loses two H: one from O, one from the same carbon (α H).",
"Both bonds break and a double bond forms between C and O: an aldehyde.",
"PCC is a mild oxidiser used without water. It stops here.",
"Acidified KMnO₄ or K₂Cr₂O₇ oxidise the aldehyde further to the acid.",
"Now think of a 3° alcohol. How many H are on its OH carbon?",
"So a 3° alcohol is not oxidised under normal conditions. A 2° alcohol stops at the ketone."],
{0:"O–H and α C–H"}, {4:["Will a 3° alcohol be oxidised (normal conditions)?", ["Yes, to a ketone","No"], "It has no α H; making C=O would need a C–C bond to break."]}],
copper: ["Hot copper at 573 K: a JEE favourite", [
"Vapour of a 2° alcohol is passed over copper at 573 K.",
"Two H leave as H₂ gas and a ketone forms. This is dehydrogenation.",
"Now pass a 3° alcohol. The OH carbon has no H.",
"An H from a neighbouring carbon and the OH leave as water: we get an alkene."],
{}, {2:["What will a 3° alcohol give?", ["Ketone","Alkene","Nothing"], "With no α H, dehydration happens instead of dehydrogenation."]}],
dehydration: ["Conc. H₂SO₄: alkene at 443 K, ether at 413 K", [
"Ethanol and acid. First oxygen picks up H⁺.",
"Then water leaves. This is the slowest step.",
"H⁺ leaves from the neighbouring carbon, and its electrons make the double bond.",
"At 443 K we get ethene gas. The acid is regenerated.",
"Lower the temperature to 413 K and keep alcohol in excess.",
"Two alcohol molecules join to make an ether. Ease of dehydration: 3° most, then 2°, then 1°."],
{}, {4:["Main product now?", null, "A second alcohol molecule attacks (SN2)."]}],
phenolprep: ["Routes to phenol", [
"The C–Cl bond in chlorobenzene is very strong.",
"With NaOH it needs 623 K and 320 atm to give sodium phenoxide. Acid then gives phenol.",
"Most of the world's phenol is made from cumene. O₂ from air oxidises it.",
"Cumene hydroperoxide is formed.",
"Dilute acid gives phenol and acetone, both useful.",
"In the lab, phenol also comes from warming a diazonium salt with water, and from benzenesulphonic acid."],
{1:"NaOH, 623 K, 320 atm, then H⁺"}],
phenolring: ["Why the phenol ring is so reactive", [
"A lone pair on the OH oxygen pushes electrons into the ring.",
"The ortho and para positions become electron rich. The electrophile goes there.",
"Now add bromine water.",
"Br at all three places: 2,4,6-tribromophenol, a white precipitate. In cold CS₂ only one Br adds.",
"Dilute HNO₃ gives ortho and para nitrophenol. The ortho isomer is steam volatile because its H-bond is within the molecule.",
"Conc. HNO₃ puts three nitro groups: picric acid."],
{3:"white ppt ↓"}, {2:["How many Br will add?", ["One","Two","Three"], "In water the very reactive phenoxide ion is formed."]}],
named: ["Kolbe and Reimer-Tiemann: both at ortho", [
"First NaOH makes phenoxide. It is even more reactive than phenol.",
"So even the weak electrophile CO₂ can attack the ring.",
"Acid then gives salicylic acid. Aspirin is made from it.",
"Now use chloroform and NaOH instead of CO₂.",
"Dichlorocarbene adds at ortho; after hydrolysis we have a CHO group."],
{}, {3:["Which electrophile attacks?", null, "The base removes HCl from CHCl₃ to give dichlorocarbene."]}],
williamson: ["Williamson synthesis and its trap", [
"An alkoxide ion is a good nucleophile. In front is a 1° alkyl halide.",
"O⁻ attacks the carbon from behind and Br leaves. This is SN2.",
"An unsymmetrical ether is formed.",
"Now reverse it: CH₃ONa and tert-butyl bromide.",
"The alkoxide pulls off a beta H and 2-methylpropene forms. No ether.",
"Rule: in Williamson always take a 1° halide, and put the bulky group in the alkoxide."],
{5:"1° halide + (any) alkoxide"}, {3:["Main product?", null, "The 3° carbon is too crowded; the alkoxide acts as a base."]}],
cleave: ["Anisole + HI: which bond breaks?", [
"Ethers are not very reactive. Hot conc. HI is needed.",
"First oxygen picks up H⁺.",
"Now I⁻ will attack. There are two possible carbons.",
"I⁻ attacks CH₃ by SN2 and the O–CH₃ bond breaks.",
"Phenol and iodomethane. Iodobenzene is never formed.",
"If one group is 3°, the 3° halide forms, because the route becomes SN1."],
{}, {2:["Which carbon will I⁻ attack?", ["Ring carbon","CH₃ carbon"], "The ring–O bond has double-bond character and does not break."]}]
});

Object.assign(EN_TOPICS, {
pehchaan: ["Alcohol, phenol, ether: telling them apart", ["Sanitiser, the phenol used to make aspirin, and the old anaesthetic ether all contain oxygen. So what is different?", "What the oxygen is joined to: sp³ carbon and H (alcohol), ring and H (phenol), or carbon on both sides (ether)."],
 [["What kind of alcohol is (CH₃)₂CHCH₂OH?", null, "Only one carbon is attached to the OH carbon."], ["What is C₆H₅CH₂OH?", null, "OH is on CH₂, not directly on the ring: benzyl alcohol."], ["Which has the shortest C–O bond?", null, "Resonance gives partial double bond."], ["IUPAC name of CH₃OCH₂CH₂CH₃?", ["1-Methoxypropane","Propoxymethane","Methyl propanol"], "The larger group is the parent."]],
 [["Alcohol", "–OH on sp³ carbon; 1°/2°/3° by carbons on that carbon"], ["Phenol", "–OH directly on ring; C–O 136 pm"], ["Ether", "R–O–R′; symmetrical or unsymmetrical"], ["Names", "-ol suffix; alkoxy prefix for ethers"]]],
banana: ["Making alcohols", ["From the same alkene, propene, how do you make two different alcohols: propan-1-ol and propan-2-ol?", "Acid and water give propan-2-ol (Markovnikov). Hydroboration–oxidation gives propan-1-ol."],
 [["Propene + (BH₃)₂, then H₂O₂/NaOH gives", null, "Boron goes to the end carbon, and OH takes its place."], ["To make 2-methylpropan-2-ol, react CH₃MgBr with", null, "A ketone gives a 3° alcohol."], ["Which reagent does not reduce –COOH?", null, "NaBH₄ is mild."], ["Intermediate in acid catalysed hydration?", null, "The π bond takes H⁺ and a carbocation forms."], ["Butan-2-ol comes from reduction of", null, "A 2° alcohol comes from a ketone."]],
 [["Alkene + H₂O/H⁺", "Markovnikov alcohol, via carbocation"], ["(BH₃)₂ then H₂O₂/OH⁻", "anti-Markovnikov alcohol"], ["Aldehyde / ketone + [H]", "1° / 2° (NaBH₄, LiAlH₄, H₂/Ni)"], ["Acid / ester", "1° (LiAlH₄; industry: ester + H₂)"], ["RMgX", "HCHO → 1°, RCHO → 2°, R₂CO → 3°"], ["Industry", "CO + 2H₂ → CH₃OH; glucose → ethanol (zymase)"]]],
acidity: ["Acidity, H-bonding and O–H reactions", ["Phenol dissolves in NaOH, but NaOH does nothing to ethanol. Both have –OH. Why?", "The charge on phenoxide spreads into the ring, so it is stable and phenol is more acidic."],
 [["Most acidic?", null, "NO₂ spreads the charge further."], ["Least acidic?", ["1° alcohol","2° alcohol","3° alcohol"], "Three +I groups destabilise the alkoxide."], ["Why does ethanol boil higher than methoxymethane?", ["Higher mass","Hydrogen bonding","More branching"], "Same mass; only ethanol has O–H."], ["Which bond breaks when an alcohol reacts with Na?", null, "Alkoxide and H₂ form."], ["Removing water during esterification", ["Lowers ester","Raises ester","No effect"], "The equilibrium moves forward."]],
 [["Acidity", "p-nitrophenol > phenol > p-cresol > H₂O > 1° > 2° > 3°"], ["pKa", "p-nitrophenol 7.1, phenol 10.0, ethanol 15.9"], ["Na", "alkoxide + H₂"], ["NaOH", "phenol yes, alcohol no"], ["Ester", "acid/anhydride (H⁺), acid chloride (pyridine)"], ["B.p.", "H-bonding: alcohol > ether, alkane"]]],
co: ["Breaking C–O, dehydration, oxidation", ["Three bottles hold 1°, 2° and 3° alcohols and the labels are gone. How do you tell them apart?", "Lucas test: 3° turns cloudy at once, 2° in a few minutes, 1° not at room temperature."],
 [["You want only ethanal from ethanol. Reagent?", null, "PCC stops at the aldehyde."], ["(CH₃)₃COH with Cu at 573 K gives", null, "No α H, so dehydration."], ["Easiest to dehydrate?", null, "Most stable carbocation."], ["The turbidity in the Lucas test is", ["Alkyl chloride","Alkene","ZnCl₂"], "R–Cl does not dissolve in water."], ["Ethanol + conc. H₂SO₄ at 413 K gives", null, "Ether, by SN2."]],
 [["Lucas", "3° at once, 2° ~5 min, 1° none"], ["443 K", "alkene (carbocation)"], ["413 K", "ether (SN2)"], ["PCC", "1° → aldehyde"], ["KMnO₄/H⁺", "1° → acid, 2° → ketone"], ["Cu 573 K", "1° → aldehyde, 2° → ketone, 3° → alkene"], ["SOCl₂", "cleanest R–Cl (SO₂, HCl are gases)"]]],
phenol: ["Phenol: preparation and reactions", ["Benzene needs FeBr₃ to be brominated, but bromine water puts three Br on phenol with no catalyst. Why?", "The lone pair on OH floods the ring with electrons, so the ring is very reactive."],
 [["Phenol + bromine water gives", null, "White precipitate."], ["Electrophile in Reimer-Tiemann?", null, "Dichlorocarbene."], ["Product of Kolbe reaction?", null, "CO₂ adds, giving –COOH."], ["Made along with phenol in the cumene process?", null, "Both are sold."], ["Which isomer is steam volatile?", null, "Intramolecular H-bond."]],
 [["Preparation", "C₆H₅Cl/NaOH; sulphonic acid; diazonium; cumene"], ["Br₂ water", "tribromophenol, white ppt"], ["Br₂/CS₂", "monobromo"], ["HNO₃", "dil: o+p; conc: picric acid"], ["Kolbe", "salicylic acid"], ["Reimer-Tiemann", "salicylaldehyde, :CCl₂"], ["Zn dust", "benzene"], ["Chromic acid", "benzoquinone"]]],
ether: ["Ethers", ["You want tert-butyl methyl ether. CH₃ONa with tert-butyl bromide gives no ether at all. Why?", "A 3° halide cannot undergo SN2; the alkoxide acts as a base and makes an alkene. Join them the other way: (CH₃)₃CONa + CH₃Br."],
 [["Anisole + HI gives", null, "The aryl–O bond does not break."], ["Halide for Williamson should be", null, "SN2 needs an open carbon."], ["Why does an ether not react with Na?", ["It has no O–H","Na is unreactive","Ether is a solid"], "No acidic H to give."], ["(CH₃)₃C–O–CH₃ + HI gives which iodide?", null, "SN1: stable 3° carbocation."]],
 [["Preparation", "alcohol dehydration (413 K, 1°); Williamson (SN2)"], ["Trap", "3° halide + alkoxide → alkene"], ["HI/HBr", "HI > HBr > HCl; X goes to the smaller group (SN2)"], ["3° group", "3° halide (SN1)"], ["Aryl ether", "phenol + alkyl halide"], ["Ring", "–OR is o/p directing"]]]
});

// English text for Class 11, Unit 8
Object.assign(EN_LESSONS, {
hybrid: ["sp³, sp², sp: how shape arises", ["Carbon makes four bonds. In methane the four H go to four corners: a tetrahedron, 109.5 degrees.", "In ethene each carbon holds only three atoms. All lie in one plane, 120 degrees.", "In ethyne each carbon holds two atoms. A straight line, 180 degrees.", "Question: whose C–H hydrogen leaves most easily as H⁺?", "More s-character means electrons closer to the nucleus: a shorter, stronger bond and a more electronegative carbon."], {}, {3:["Which H is most acidic?", null, "The sp carbon has 50% s-character and is the most electronegative."]}],
draw: ["One molecule, three ways to write it", ["A complete formula shows every bond. This is ethanol.", "A condensed formula writes the H next to their carbon.", "In bond-line form C and its H are not written at all. Every corner and end is a carbon."]],
iupac: ["IUPAC naming in four steps", ["Step one: find the longest carbon chain. Here five carbons: pentane.", "Step two: number from the end that gives the branch the smaller number.", "Step three: put the branch name and number in front.", "Step four: if there is a functional group, it becomes the suffix and gets the smaller number.", "Remember the priority: acid at the top, then ester, amide, nitrile, aldehyde, ketone, alcohol, amine."], {1:"from left: branch C-2 | from right: C-4"}, {1:["What is the name?", null, "Lowest locant: 2."]}],
structiso: ["Four kinds of structural isomerism", ["Butan-1-ol, formula C₄H₁₀O.", "Move the OH: a position isomer.", "Change the branching of the carbon chain: a chain isomer.", "Put the oxygen inside the chain: an ether. A different functional group, so a functional isomer.", "Change the alkyl groups on the two sides of oxygen: methoxypropane. This is metamerism."]],
stereo: ["Cis, trans and chirality", ["But-2-ene. A double bond cannot rotate. Both CH₃ on one side: cis.", "On opposite sides: trans. The dipoles cancel and μ is almost zero.", "Now put four different groups on one carbon. This is a chiral carbon.", "Its mirror image cannot be placed on top of it, like your two hands. The two are enantiomers."]],
fission: ["A bond can break in two ways", ["A bond holds two electrons.", "Heterolysis: Br takes both electrons.", "A carbocation and a bromide ion form.", "In homolysis each atom takes one electron: free radicals."], {}, {3:["What does a half-headed (fishhook) arrow show?", ["One electron","Two electrons","A proton"], "Movement of a single electron."]}],
nuel: ["Nucleophile and electrophile", ["A nucleophile has an electron pair to give: OH⁻, CN⁻, NH₃, H₂O.", "An electrophile is hungry for electrons: carbocation, NO₂⁺, BF₃, AlCl₃.", "The arrow always goes from the electron-rich to the electron-hungry.", "Now think of BF₃: boron has only six electrons."], {0:"nucleophile = gives an electron pair", 1:"electrophile = takes an electron pair"}, {3:["What is BF₃?", null, "Incomplete octet; it accepts electrons."]}],
effects: ["Inductive, resonance, hyperconjugation", ["Cl pulls electrons. The pull passes along the σ bonds: the −I effect.", "The effect fades quickly with distance: δ+, then δδ+, then nearly zero.", "In resonance, π electrons or lone pairs spread over more than one place. Both O of a carboxylate are equal.", "Hyperconjugation: electrons of a neighbouring C–H bond lean into an empty p orbital.", "The more α C–H bonds, the greater the stability."], {1:"≈ 0 after three bonds"}, {4:["Most stable carbocation?", null, "Nine hyperconjugative C–H and three +I groups."]}],
rxntypes: ["Four types of reaction", ["Substitution: one group leaves, another arrives.", "Addition: two molecules become one.", "Elimination: a small molecule leaves and a double bond forms.", "Rearrangement: atoms change places to give a more stable carbocation."]],
purify: ["Which method, and when", ["A solid like camphor turns straight into vapour on heating: sublimation.", "Crystallisation: dissolve in hot solvent, cool, pure crystals come out and impurities stay in solution.", "Distillation: simple if boiling points are far apart, fractional if they are close.", "Aniline is steam volatile and does not mix with water.", "In chromatography the components move at different speeds. Rf = distance moved by substance over distance moved by solvent."], {1:"difference in solubility"}, {3:["For a liquid that decomposes on strong heating?", null, "Lowering the pressure lets it boil at a lower temperature."]}],
lassaigne: ["Lassaigne test: which element is hiding", ["The compound is fused with sodium so that the elements become ions.", "Nitrogen: Prussian blue colour after FeSO₄ and acid.", "Sulphur: black PbS with lead acetate.", "Halogens: first HNO₃, then AgNO₃. Cl white, Br pale yellow, I yellow.", "If both N and S are present: blood red colour, not Prussian blue."], {2:"black precipitate", 3:"white | pale yellow | yellow"}, {3:["Why add HNO₃ first?", ["For colour","To remove CN⁻ and S²⁻","For heat"], "Those ions would spoil the AgNO₃ test."]}],
quant: ["How much percent: combustion to Carius", ["Burn the compound. CaCl₂ traps the water and KOH traps the CO₂.", "For nitrogen, Dumas method: measure the volume of N₂ gas.", "Kjeldahl: turn N into NH₃ and absorb it in acid. It fails for nitro, azo and pyridine nitrogen.", "Halogen: make AgX in a Carius tube and weigh it."], {}, {2:["Kjeldahl fails for", null, "Nitro nitrogen does not become ammonium sulphate."]}]
});
Object.assign(EN_TOPICS, {
"b-structure": ["Carbon, shapes and writing structures", ["Why does carbon alone form millions of compounds?", "Catenation (carbon bonding to carbon) and four bonds."], [["Hybridisation of the middle carbon in CH₂=C=CH₂?", null, "Two double bonds, only two partners."], ["Shortest C–H bond?", null, "More s-character."], ["What is every corner in a bond-line formula?", ["H","Carbon","Oxygen"], "Not written, but it is carbon."], ["Bond angle in methane?", null, "Tetrahedral."]], [["sp³", "tetrahedral, 109.5°"], ["sp²", "planar, 120°"], ["sp", "linear, 180°"], ["Electronegativity", "sp > sp² > sp³"], ["Ways to write", "complete, condensed, bond-line"], ["Classification", "acyclic, alicyclic, aromatic, heterocyclic; homologues differ by –CH₂"]]],
"b-naming": ["IUPAC nomenclature", ["There are crores of compounds. How does each get its own name?", "By IUPAC rules: you can rebuild the structure from the name."], [["CH₃CH(CH₃)CH₂CH₃ is", null, "Smaller number."], ["Name of CH₃CH(OH)CH₂CHO?", null, "CHO has higher priority, so it is C-1."], ["Highest priority?", null, "Acid is at the top."], ["How is the parent chain chosen?", ["The longest","The shortest","The one drawn straight"], "Longest chain with the functional group."]], [["Chain", "meth, eth, prop, but, pent, hex, hept, oct, non, dec"], ["Numbering", "lowest locant"], ["Order", "alphabetical; di/tri not counted"], ["Priority", "COOH > SO₃H > COOR > COCl > CONH₂ > CN > CHO > C=O > OH > NH₂"], ["Always prefix", "halo, nitro, alkoxy, alkyl"]]],
"b-isomer": ["Isomerism", ["One formula, C₂H₆O: one is drinking alcohol, the other a gas. How?", "Ethanol and methoxymethane: the atoms are joined in a different order."], [["Propanal and propanone are", ["Chain","Functional group","Position"], "Aldehyde and ketone."], ["Which shows cis-trans isomerism?", null, "Each carbon has two different groups."], ["Which is chiral?", null, "Four different groups."], ["Methoxypropane and ethoxyethane are", ["Metamers","Chain isomers","Enantiomers"], "Different alkyls around O."]], [["Structural", "chain, position, functional, metamerism"], ["Geometrical", "C=C or ring; two different groups on both carbons"], ["Optical", "chiral carbon; enantiomers; racemic mixture"]]],
"b-intermediates": ["Bond breaking, intermediates, reagents", ["What really happens in a reaction?", "Old bonds break, an intermediate may form, new bonds are made."], [["Cl₂ broken by light is", null, "Radicals form."], ["Hybridisation of a carbocation?", null, "Trigonal planar."], ["Which is an electrophile?", null, "It accepts an electron pair."], ["Which is a nucleophile?", null, "It donates a lone pair."]], [["Heterolysis", "carbocation (sp²) / carbanion"], ["Homolysis", "free radicals"], ["Stability", "3° > 2° > 1° (C⁺ and radical)"], ["Nucleophile", "gives an electron pair"], ["Electrophile", "takes an electron pair"]]],
"b-effects": ["Electronic effects and reaction types", ["Why is trichloroacetic acid so much stronger than acetic acid?", "Three Cl pull electrons and stabilise the anion."], [["A −I group?", null, "It pulls electrons."], ["Temporary effect?", null, "Only while a reagent is present."], ["Alkene + Br₂ is a", ["Substitution","Addition","Elimination"], "Two molecules become one."], ["Hyperconjugative H in (CH₃)₃C⁺?", null, "Three CH₃."]], [["Inductive", "through σ bonds, permanent, fades with distance"], ["Resonance", "+R: OH, OR, NH₂, X; −R: NO₂, CHO, COOH, CN"], ["Hyperconjugation", "α C–H"], ["Electromeric", "temporary, π electron pair"], ["Types", "substitution, addition, elimination, rearrangement"]]],
"b-purify": ["Methods of purification", ["How are caffeine from tea and colours from flowers separated?", "By extraction and chromatography."], [["Chloroform and aniline are separated by", null, "Large gap in boiling points."], ["Glycerol from spent lye by", null, "High boiling point, decomposes."], ["Unit of Rf?", ["cm","No unit","g"], "Ratio of two distances."], ["Camphor and salt?", null, "Camphor sublimes."]], [["Sublimation", "solid → vapour"], ["Crystallisation", "solubility difference"], ["Fractional", "close boiling points (crude oil)"], ["Reduced pressure", "glycerol"], ["Steam", "aniline"], ["Chromatography", "adsorption (column, TLC), partition (paper)"]]],
"b-qual": ["Qualitative analysis", ["How do you find out whether an unknown powder contains nitrogen?", "Lassaigne test: sodium fusion, then Prussian blue."], [["Prussian blue tests for", null, "Nitrogen."], ["Yellow AgX insoluble in NH₄OH?", null, "Iodine."], ["Blood red colour means", ["Both N and S","Only N","P"], "Thiocyanate."], ["Why fuse with Na?", ["To turn covalent into ionic","To dry","To burn"], "Only ions give the tests."]], [["C, H", "CuO: CO₂ (lime water), H₂O (CuSO₄ turns blue)"], ["N", "Prussian blue"], ["S", "black PbS; violet with nitroprusside"], ["N+S", "blood red"], ["X", "AgNO₃: white / pale yellow / yellow"], ["P", "yellow with ammonium molybdate"]]],
"b-quant": ["Quantitative analysis", ["How is the percentage of nitrogen in a medicine measured?", "By the Dumas or Kjeldahl method."], [["CO₂ is absorbed in", null, "Conc. KOH."], ["What is measured in Dumas?", ["Volume of N₂","Mass of NH₃","AgX"], "N₂ gas."], ["Pyridine N cannot be estimated by", null, "Ring nitrogen."], ["Method for halogens?", null, "AgX is weighed."]], [["%C", "12·m(CO₂)·100/(44m)"], ["%H", "2·m(H₂O)·100/(18m)"], ["%N Dumas", "28·V·100/(22400m)"], ["%N Kjeldahl", "1.4·M·2(V−V₁/2)/m"], ["%S", "32·m(BaSO₄)·100/(233m)"], ["%O", "100 − the rest"]]]
});

// English text for Class 11, Unit 9 and Class 12, Unit 6
Object.assign(EN_LESSONS, {
alkprep: ["Routes to alkanes", ["Add H₂ to an alkene over Ni, Pt or Pd: an alkane.", "Wurtz: two methyl bromide and sodium in dry ether. The two methyls join.", "Heat sodium ethanoate with soda lime. CO₂ leaves, one carbon less.", "Kolbe electrolysis: two alkyl radicals form at the anode and join."], {}, {2:["Which salt gives propane?", null, "Decarboxylation removes one carbon."]}],
conform: ["Ethane rotates: staggered and eclipsed", ["Look at ethane along the C–C bond (Newman projection). Three H in front, three behind.", "In staggered form the H are farthest apart. Least repulsion, most stable.", "Now rotate the back carbon. The H come closer.", "Nearly one behind the other: eclipsed. More repulsion.", "The gap is only 12.5 kJ per mole, so it keeps rotating and the forms cannot be separated."], {}, {3:["Which is more stable?", null, "H are apart, less repulsion."]}],
radical: ["Alkane + Cl₂: a chain reaction", ["Light breaks the Cl–Cl bond. Each Cl takes one electron. Initiation.", "Cl• snatches an H from methane.", "CH₃• takes a Cl from Cl₂ and a new Cl• forms. Propagation: the chain goes on.", "When two radicals meet, the chain ends. Termination.", "With more Cl₂, CH₂Cl₂, CHCl₃ and CCl₄ also form."], {4:"ease of removing H: 3° > 2° > 1°"}, {3:["Why does ethane appear in methane chlorination?", ["Impurity","Two CH₃• join","From Cl₂"], "A termination step."]}],
alkeneprep: ["Making alkenes: cis or trans", ["Start with the triple bond of an alkyne.", "Lindlar catalyst: both H add from the same side, giving the cis alkene.", "Sodium in liquid NH₃: H add from opposite sides, giving the trans alkene.", "Alkenes also come from alkyl halides with alcoholic KOH, alcohols with conc. H₂SO₄, or vicinal dihalides with Zn."], {}, {2:["Reagent for a trans alkene?", null, "Hydrogen adds from opposite sides."]}],
markov: ["Markovnikov and the peroxide effect", ["Propene + HBr. H⁺ adds first so that a 2° carbocation forms.", "Then Br⁻ goes to the middle carbon: 2-bromopropane.", "Now add peroxide. The route changes: a Br radical adds first.", "Br ends up at the end: 1-bromopropane. Anti-Markovnikov."], {3:"1-bromopropane (HBr only, not HCl/HI)"}, {2:["Where will Br• add?", ["Middle carbon","End CH₂"], "That leaves the more stable 2° radical."]}],
alkeneox: ["Oxidation of alkenes: Baeyer and ozonolysis", ["Take but-2-ene.", "Cold dilute KMnO₄: OH on both carbons and the purple colour disappears.", "Hot acidified KMnO₄ cuts the double bond completely: two ethanoic acid.", "Ozone, then Zn and water: the double bond is cut into two aldehydes."], {}, {3:["Ozonolysis gives HCHO and CH₃CHO only. The alkene is", null, "Join the two pieces: CH₃CH=CH₂."]}],
alkyneacid: ["The acidic hydrogen of alkynes", ["The carbons of ethyne are sp: 50 percent s-character.", "Carbon holds the electrons tightly, so H⁺ can leave.", "Sodium gives sodium acetylide and H₂.", "In but-2-yne the triple-bonded carbons have no H."], {}, {3:["Will but-2-yne give H₂ with Na?", ["Yes","No"], "There is no ≡C–H."]}],
alkyneadd: ["Alkynes add twice", ["Ethyne has two π bonds, so it can add twice.", "One HBr: vinyl bromide.", "The second Br also goes to the same carbon: a gem-dibromide.", "Water with HgSO₄ and dilute H₂SO₄: first an enol, which turns at once into ethanal.", "In a red hot iron tube three ethyne join to make benzene."], {}, {3:["Hydration product of propyne?", null, "Markovnikov: OH on the middle carbon."]}],
aromatic: ["Why benzene is so stable", ["Benzene was first drawn with alternate double bonds.", "The electrons can also shift to the other positions.", "In truth six electrons move round the whole ring. All bonds are equal, 139 pm.", "For aromaticity: a planar ring, full delocalisation and 4n+2 π electrons."], {}, {3:["Is cyclobutadiene (4 π) aromatic?", ["Yes","No"], "4 does not fit 4n+2."]}],
eas: ["Benzene substitutes, it does not add", ["The nitrating mixture produces NO₂⁺.", "The ring's π electrons grab the electrophile.", "Arenium ion: aromaticity is lost for a moment.", "H⁺ leaves and aromaticity returns. So the result is substitution.", "Halogenation, sulphonation and Friedel-Crafts follow the same route."]],
directive: ["Where the second group goes", ["Suppose OH is already on the ring. Its lone pair gives electrons to the ring.", "Ortho and para become electron rich. The new group goes there.", "NO₂ pulls electrons, especially from ortho and para.", "So the new group goes meta and the reaction is slow.", "Halogens are odd: deactivating, yet ortho/para directing."], {}, {4:["How does –CHO direct?", ["Ortho/para","Meta"], "It withdraws electrons."]}],
cxbond: ["The C–X bond and types of halide", ["Halogen is more electronegative than carbon: carbon δ+, halogen δ−.", "From F to I the atom grows and the bond gets longer and weaker.", "The name of the class depends on the carbon holding the halogen: alkyl, allylic, benzylic, vinylic, aryl.", "Two halogens on one carbon: geminal. On neighbouring carbons: vicinal."], {}, {1:["Weakest bond?", null, "The longest."]}],
rxprep: ["Making haloalkanes and haloarenes", ["Replace the OH of an alcohol by halogen. SOCl₂ is best: SO₂ and HCl escape as gases.", "Finkelstein: a chloride or bromide with NaI in acetone gives the iodide.", "Swarts: AgF gives the fluoride.", "Haloarene: benzene with Cl₂ and FeCl₃, or Sandmeyer from a diazonium salt."], {}, {1:["Why does the NaBr precipitate help?", ["Colour","Pushes equilibrium forward","Heat"], "Le Chatelier."]}],
sn2: ["SN2: attack from behind, umbrella flips", ["OH⁻ comes from exactly behind Br.", "One step: new bond made, old bond broken. The three H flip, like an umbrella in a strong wind.", "The rate depends on both.", "Now imagine three bulky groups on the carbon."], {}, {3:["Fastest SN2?", null, "Least crowded."]}],
sn1: ["SN1: break first, join later", ["In a 3° bromide C–Br breaks slowly on its own. This slow step sets the rate.", "A flat carbocation forms. The nucleophile can come from either face.", "So a chiral halide gives a racemic mixture. Rate = k[RX].", "The more stable the carbocation, the faster SN1: 3°, allylic and benzylic lead."], {}, {3:["Good solvent for SN1?", null, "It solvates the ions."]}],
elimin: ["Elimination: Saytzeff's rule", ["2-Bromobutane with alcoholic KOH. The base can take H from two places.", "H lost from the middle CH₂: but-2-ene, the main product.", "H lost from the end: but-1-ene, formed less.", "Remember: aqueous KOH substitutes, alcoholic KOH eliminates."], {}, {0:["Main alkene?", null, "The more substituted double bond."]}],
metals: ["Grignard and Wurtz", ["In dry ether Mg slips into the C–Br bond.", "Water turns it at once into an alkane. So everything must be dry.", "Wurtz: sodium joins two alkyl groups."], {}, {1:["Solvent for a Grignard reagent?", ["Water","Ethanol","Dry ether"], "It has no acidic H."]}],
arylx: ["Why chlorobenzene is stubborn", ["A lone pair on Cl enters the ring. C–Cl gets double-bond character.", "An sp² carbon, a short strong bond and an unstable phenyl cation. The nucleophile has no way in.", "To get phenol with NaOH: 623 K and 300 atm.", "An electrophile goes ortho/para, but slowly.", "Sodium can join two rings (Fittig), or a ring and an alkyl (Wurtz-Fittig)."], {}, {1:["Put NO₂ ortho or para. Then", ["Substitution gets easier","It gets harder"], "The carbanion is stabilised."]}],
polyx: ["Polyhalogen compounds: uses and harm", ["In air and light chloroform makes poisonous phosgene. So it is kept in dark, full bottles.", "Iodoform was once an antiseptic; the action came from free iodine.", "CCl₄ and freons destroy the ozone layer.", "DDT is a strong insecticide, but it builds up in fat and is toxic to fish."], {}, {2:["Formula of Freon-12?", null, "Dichlorodifluoromethane."]}]
});
Object.assign(EN_TOPICS, {
"hc-alkanes": ["Alkanes", ["LPG stays calm in its cylinder, yet burns at once in a flame. Why?", "The σ bonds of alkanes are strong and non-polar; only radicals or fire break them."], [["Ethane by Wurtz needs", null, "Two methyls join."], ["Most stable conformation?", null, "Least torsional strain."], ["First step of radical chlorination?", null, "Homolysis of Cl₂."], ["Highest boiling point?", null, "Less branching, more contact."]], [["General", "CₙH₂ₙ₊₂, sp³"], ["Preparation", "hydrogenation, Wurtz, decarboxylation, Kolbe"], ["Halogenation", "free radical; F > Cl > Br > I"], ["Conformation", "staggered stable, ΔE 12.5 kJ/mol"], ["Also", "combustion, isomerisation, aromatisation, pyrolysis"]]],
"hc-alkenes": ["Alkenes", ["Which gas ripens bananas, and what can its double bond do?", "Ethene. The π bond catches electrophiles."], [["Propene + HBr + peroxide gives", null, "Radical route."], ["Reagent for a cis alkene?", null, "Syn addition."], ["Loss of Br₂/CCl₄ colour shows", ["Unsaturation","Acidity","Aromaticity"], "Addition."], ["Ozonolysis gives 2 mol CH₃CHO from", null, "Symmetrical."]], [["General", "CₙH₂ₙ"], ["Preparation", "alkyne, R–X (alc. KOH), vic-dihalide (Zn), alcohol (H⁺)"], ["Markovnikov", "HX; HBr reverses with peroxide"], ["Oxidation", "Baeyer → diol; hot KMnO₄ → acid/ketone; O₃ → carbonyl"], ["Polymers", "polythene, polypropene"]]],
"hc-alkynes": ["Alkynes", ["Which gas gives the blue welding flame?", "Ethyne (acetylene) with oxygen."], [["Which reacts with Na?", null, "Terminal alkyne."], ["Ethyne + 2HBr gives", null, "Gem."], ["Hydration of ethyne gives", null, "Enol → aldehyde."], ["Ethyne to benzene needs", null, "Cyclic polymerisation."]], [["General", "CₙH₂ₙ₋₂, sp, linear"], ["Preparation", "CaC₂ + H₂O; vic-dihalide"], ["Acidity", "HC≡CH > CH₂=CH₂ > CH₃CH₃"], ["Addition", "twice, Markovnikov"], ["Hydration", "HgSO₄, 333 K"]]],
"hc-benzene": ["Benzene and aromaticity", ["Benzene has three double bonds. Why does it not decolourise bromine water?", "The electrons are delocalised; addition would destroy that stability."], [["Which is aromatic?", null, "6 π, planar."], ["Electrophile in nitration?", null, "Nitronium."], ["A meta director?", null, "It pulls electrons."], ["Effect of Cl on a ring?", ["Activating, meta","Deactivating, o/p"], "−I deactivates, +R directs."]], [["Structure", "6 π delocalised, 139 pm"], ["Hückel", "planar, (4n+2) π"], ["Preparation", "ethyne; sodium benzoate + soda lime; phenol + Zn"], ["EAS", "NO₂⁺, Cl⁺, SO₃, R⁺, RCO⁺"], ["Addition", "H₂/Ni → cyclohexane; Cl₂/UV → BHC"], ["Caution", "polynuclear hydrocarbons are carcinogenic"]]],
"rx-basics": ["Names, the C–X bond, preparation", ["What do an anaesthetic, a malaria drug and a thyroid hormone share?", "All three contain halogen."], [["Highest boiling point?", null, "Bigger halogen, stronger van der Waals forces."], ["For a pure alkyl chloride use", null, "Gaseous by-products."], ["Finkelstein gives", null, "NaI."], ["CH₂=CHCl is", null, "On an sp² carbon."]], [["Bond", "C–F strongest, C–I weakest"], ["Preparation", "alcohol (HX, PX₃, SOCl₂), alkene, Finkelstein, Swarts, Sandmeyer"], ["B.p.", "RI > RBr > RCl > RF; branching lowers"], ["Solubility", "very low in water"]]],
"rx-sn": ["SN1, SN2 and stereochemistry", ["How can one reaction follow two completely different routes?", "Crowding of the substrate and stability of the carbocation decide."], [["Stereochemistry of SN2?", null, "Attack from behind."], ["Fastest SN1?", null, "3° carbocation."], ["SN1 rate depends on", ["[RX]","[Nu]","Both"], "The first step."], ["Best leaving group?", null, "Weakest bond."]], [["SN2", "one step; CH₃ > 1° > 2° > 3°; inversion"], ["SN1", "two steps; 3° > 2° > 1°; racemisation; polar protic"], ["Leaving", "I > Br > Cl >> F"], ["Chiral", "enantiomers, racemic mixture"]]],
"rx-elim": ["Elimination and metals", ["The same KOH gives one product in water and another in alcohol. Why?", "In alcohol the alkoxide is a strong base and pulls off H."], [["Major product, 2-bromopentane + alc. KOH?", null, "Saytzeff."], ["For an alkene use", null, "Elimination."], ["RMgX + H₂O gives", null, "Acid–base."], ["Butane by Wurtz from", null, "Two ethyls."]], [["aq. KOH", "substitution"], ["alc. KOH", "elimination, Saytzeff"], ["Mg / dry ether", "Grignard"], ["Na / dry ether", "Wurtz"], ["Ambident", "KCN → nitrile, AgCN → isocyanide"]]],
"rx-aryl": ["Haloarenes", ["Ethyl chloride reacts easily with OH⁻, chlorobenzene does not. Why?", "Resonance makes its C–Cl bond stronger."], [["Reason for low reactivity?", ["Resonance","Higher mass","Colour"], "Partial double bond."], ["Chlorobenzene → phenol needs", ["NaOH at room temp.","623 K, 300 atm"], "Drastic."], ["Directing effect of Cl?", ["Meta","Ortho/para"], "+R."], ["2C₆H₅Cl + 2Na gives", null, "Fittig."]], [["Nucleophilic", "difficult: resonance, sp², phenyl cation, repulsion"], ["o/p NO₂", "raises reactivity"], ["EAS", "o/p, deactivating"], ["Metals", "Fittig, Wurtz-Fittig"]]],
"rx-poly": ["Polyhalogen compounds", ["How did fridge gas become the enemy of the ozone layer?", "Freons start radical chains in the stratosphere."], [["Why keep CHCl₃ in dark bottles?", ["To avoid phosgene","For colour"], "Light and air."], ["Which destroys ozone?", null, "A CFC."], ["The problem with DDT?", ["Breaks down fast","Builds up in fat"], "Persistent."], ["Antiseptic action of iodoform is due to", ["CHI₃","Free I₂"], "Iodine is released."]], [["CH₂Cl₂", "solvent, paint remover"], ["CHCl₃", "solvent; phosgene risk"], ["CHI₃", "old antiseptic"], ["CCl₄", "ozone, cancer"], ["Freons", "refrigerant, ozone"], ["DDT", "insecticide, persistent"]]]
});

// English text for Class 12, Units 8, 9 and 10
Object.assign(EN_LESSONS, {
costr: ["C=O: carbon δ+, oxygen δ−", ["The carbonyl carbon is sp²: flat, 120 degrees.", "Oxygen pulls the π electrons towards itself.", "So carbon is the electrophile and oxygen the nucleophile.", "Names: -al for aldehydes, -one for ketones. The CHO carbon is always number 1."], {}, {3:["Why do aldehydes and ketones boil lower than alcohols?", ["Lower mass","No H-bonds among themselves"], "They have no O–H."]}],
coprep: ["Named reactions that give aldehydes", ["Rosenmund: H₂ on an acid chloride with Pd and BaSO₄. It stops at the aldehyde.", "Stephen: a nitrile with SnCl₂ and HCl gives an imine, then water.", "Etard: toluene with chromyl chloride gives benzaldehyde.", "Gattermann-Koch: benzene with CO and HCl over AlCl₃.", "For ketones: dialkyl cadmium with an acid chloride, a nitrile with a Grignard reagent, or Friedel-Crafts acylation."], {2:"CrO₂Cl₂, then H₂O"}, {2:["Reagent of the Etard reaction?", null, "Chromyl chloride."]}],
nuadd: ["Nucleophilic addition: who is fastest", ["CN⁻ attacks the carbonyl carbon.", "An alkoxide forms and the carbon is now tetrahedral.", "It picks up H⁺: a cyanohydrin.", "In a ketone two groups crowd the carbon and also reduce its δ+."], {}, {3:["Most reactive?", null, "No crowding, no +I effect."]}],
derivs: ["NH₂–Z: from oxime to 2,4-DNP", ["The lone pair on nitrogen goes to the carbonyl carbon.", "Then water leaves and C=N forms.", "Change Z and the name changes: OH gives an oxime, NH₂ a hydrazone, DNP a yellow-red precipitate.", "With an alcohol and dry HCl an aldehyde gives an acetal."], {2:"2,4-DNP: test for carbonyl"}, {3:["How do you get the aldehyde back from an acetal?", null, "Hydrolysis."]}],
tests: ["Tollens, Fehling, iodoform", ["An aldehyde has H on its carbon and is easily oxidised.", "Tollens: silver ions turn into silver and coat the wall like a mirror.", "Fehling: blue Cu²⁺ gives red Cu₂O. Aromatic aldehydes do not respond.", "A CH₃CO group gives yellow iodoform with I₂ and NaOH."], {2:"reddish brown ppt"}, {2:["Will benzaldehyde give the Fehling test?", ["Yes","No"], "Resonance stabilises it."]}],
redox: ["Taking C=O all the way to CH₂", ["NaBH₄, LiAlH₄ or H₂ give an alcohol.", "Clemmensen: zinc amalgam with conc. HCl. The oxygen is removed completely.", "Wolff-Kishner: hydrazine, then heating with KOH in ethylene glycol. Nitrogen gas escapes."], {}, {2:["For an acid-sensitive compound use", null, "It runs in basic medium."]}],
aldol: ["Aldol: two aldehydes join", ["The alpha H of ethanal is acidic. The base pulls it off.", "A carbanion (enolate) forms and attacks the carbon of a second ethanal.", "A new C–C bond: 3-hydroxybutanal, an aldol.", "On heating, water leaves: but-2-enal."], {}, {3:["Which will not give aldol?", null, "No alpha H."]}],
canniz: ["Cannizzaro: one oxidised, one reduced", ["Formaldehyde has no alpha H. Add conc. NaOH.", "A hydride moves from one molecule to the other.", "One becomes formate, the other methanol. This is disproportionation.", "On the ring of aromatic aldehydes and ketones a new group goes meta."], {}, {2:["Which gives the Cannizzaro reaction?", null, "No alpha H."]}],
acidprep: ["Making carboxylic acids", ["Oxidise a 1° alcohol or an aldehyde strongly.", "The whole side chain on benzene, however long, becomes one COOH.", "A Grignard reagent with dry ice: one carbon more.", "Also by hydrolysis of nitriles, amides, esters, acid chlorides and anhydrides."], {2:"RMgX + CO₂, then H⁺"}, {1:["Will tert-butylbenzene be oxidised?", ["Yes","No"], "It has no benzylic H."]}],
acidity: ["Why carboxylic acids are acidic", ["The acid gives up H⁺ and a carboxylate remains.", "The charge is shared equally by two oxygens.", "A group like Cl pulls the charge further: a stronger acid.", "So the acid releases CO₂ even from NaHCO₃; phenol does not."], {1:"two equal structures", 2:"−I raises acidity", 3:"test for –COOH"}, {2:["Strongest?", null, "The greatest −I effect."]}],
acidrxn: ["Reactions of acids", ["SOCl₂ or PCl₅ put Cl in place of OH.", "NH₃ first gives a salt; strong heating gives the amide.", "LiAlH₄ or diborane give a 1° alcohol. NaBH₄ does not.", "Heating with soda lime removes CO₂: one carbon less.", "Br₂ with red phosphorus puts Br on the alpha carbon. This is the HVZ reaction."], {}, {4:["Will benzoic acid give HVZ?", ["Yes","No"], "No alpha H."]}],
amstr: ["Amines: replace the H of ammonia", ["Nitrogen has three bonds and one lone pair: a pyramid.", "Replace one H by ethyl: a 1° amine.", "Two replaced: 2°. All three: 3°.", "Here the degree counts the carbons on nitrogen."], {}, {3:["What kind of amine is (CH₃)₃CNH₂?", null, "Only one carbon on N."]}],
amprep: ["Six routes to amines", ["Reduce nitrobenzene with Fe and HCl: aniline.", "An alkyl halide with ammonia gives a mixture of 1°, 2° and 3°. A large excess of ammonia favours 1°.", "Reduce a nitrile or an amide with LiAlH₄.", "Gabriel phthalimide synthesis gives only pure 1° aliphatic amines.", "Hoffmann: amide with Br₂ and NaOH. The carbonyl carbon is lost, one carbon less."], {2:"CH₃CN → CH₃CH₂NH₂ (one carbon more)"}, {3:["Can aniline be made by Gabriel synthesis?", ["Yes","No"], "Aryl halides do not undergo that substitution."]}],
basic: ["Basicity: who takes H⁺ first", ["The lone pair of an amine catches H⁺.", "Alkyl groups push electrons, so aliphatic amines are stronger than ammonia.", "In water, solvation and crowding also act, so the order is not simple.", "In aniline the lone pair wanders into the ring, so it is a weak base.", "For methyl amines the order is: dimethylamine, methylamine, trimethylamine, ammonia."], {}, {3:["Strongest base?", null, "+I effect and a free lone pair."]}],
amtests: ["Telling 1°, 2° and 3° apart", ["Carbylamine: chloroform with alcoholic KOH, heated. Only 1° amines give the very foul smell.", "Hinsberg: the product of a 1° amine dissolves in alkali.", "The 2° product does not dissolve, and 3° does not react at all.", "Nitrous acid: a 1° aliphatic amine gives N₂ bubbles and an alcohol.", "Aniline gives white tribromoaniline at once with bromine water."], {2:"no N–H"}, {2:["Which does not react with Hinsberg reagent?", null, "No H on N."]}],
diazo: ["Diazonium salt: one compound, many routes", ["Aniline with NaNO₂ and HCl in ice, 273 to 278 kelvin.", "N₂ is an excellent leaving group. Cu(I) puts Cl, Br or CN: Sandmeyer.", "KI gives iodine; HBF₄ and heat give fluorine.", "Warm water gives phenol, H₃PO₂ gives benzene.", "Coupling with phenol keeps N=N and gives an orange dye."], {}, {3:["To get benzene from a diazonium salt use", null, "It is a reduction."]}],
glucose: ["How the structure of glucose was found", ["Formula C₆H₁₂O₆. Long heating with HI gives n-hexane: six carbons in a straight chain.", "An oxime with hydroxylamine and a cyanohydrin with HCN: there is a carbonyl group.", "Bromine water gives gluconic acid: the carbonyl is an aldehyde.", "Nitric acid turns both ends into acid: saccharic acid. So there is also a 1° alcohol group.", "Acetic anhydride gives a pentaacetate: five OH groups.", "Because the OH on C-5 adds to CHO and closes a ring. Two forms, α and β: anomers."], {1:"C=O present"}, {4:["Does glucose add NaHSO₃?", ["Yes","No"], "CHO is locked in the ring."]}],
sugars: ["How two sugars join", ["Two monosaccharides lose water and join through oxygen: a glycosidic linkage.", "In sucrose both reducing groups are used up in the link: non-reducing.", "On hydrolysis the rotation changes from dextro to laevo: invert sugar.", "Starch is built from alpha glucose, cellulose from beta glucose. Humans cannot digest cellulose.", "Amylopectin and glycogen branch through C1–C6."], {2:"+52.5° and −92.4°"}, {2:["Which is not a reducing sugar?", null, "It cannot form a free CHO."]}],
protein: ["From amino acid to protein", ["In water an amino acid is a zwitter ion: positive at one end, negative at the other.", "The COOH of one and the NH₂ of another lose water and make a peptide bond.", "The order of amino acids is the primary structure.", "Hydrogen bonds make a helix or a sheet: secondary structure.", "Heat or pH unfolds it: denaturation. The sequence survives.", "Enzymes are proteins too; they lower the activation energy and are very specific."], {}, {4:["What survives denaturation?", null, "The covalent peptide bonds do not break."]}],
vitamins: ["Vitamins: what a shortage causes", ["A, D, E and K dissolve in fat and are stored in the body.", "B group and C dissolve in water and are needed daily.", "Lack of A causes night blindness, of C scurvy, of D rickets.", "Lack of B₁ causes beri-beri, of B₁₂ pernicious anaemia, of K slow clotting."], {}, {1:["Which B vitamin is stored?", null, "It is the exception."]}],
dna: ["DNA, RNA and hormones", ["A nucleotide has three parts: base, sugar, phosphate.", "In the two DNA strands A pairs with T by two hydrogen bonds, G with C by three.", "RNA is single stranded: messenger, ribosomal, transfer.", "Hormones carry messages through blood. Insulin lowers sugar, glucagon raises it.", "Thyroxine contains iodine. A shortage causes goitre."], {}, {1:["What replaces T in RNA?", null, "U."]}]
});
Object.assign(EN_TOPICS, {
"co-basics": ["The carbonyl group and its preparation", ["Which group gives vanilla and cinnamon their smell?", "The aldehyde group."], [["Rosenmund reduction gives", null, "Poisoned Pd."], ["Nitrile + SnCl₂/HCl, then H₂O gives", null, "Stephen."], ["The carbonyl carbon is", null, "δ+."], ["Benzene + CO + HCl is", null, "Benzaldehyde forms."]], [["Structure", "sp², planar, polar"], ["Aldehydes", "oxidation, Rosenmund, Stephen, DIBAL-H, Etard, Gattermann-Koch"], ["Ketones", "R₂Cd, nitrile + RMgX, FC acylation"], ["B.p.", "alkane < ether < carbonyl < alcohol"]]],
"co-addition": ["Nucleophilic addition", ["Why is formaldehyde so reactive?", "Its carbon is the most open and the most δ+."], [["Least reactive?", null, "Crowding and resonance."], ["2,4-DNP tests for", null, "Yellow-red ppt."], ["NH₂OH gives", null, "C=N–OH."], ["Catalyst for HCN addition?", ["Acid","Base"], "It produces CN⁻."]], [["Mechanism", "Nu⁻ on C, alkoxide, H⁺"], ["Reactivity", "HCHO > RCHO > RCOR; ArCHO < alkyl CHO"], ["Reagents", "HCN, NaHSO₃, RMgX, ROH, NH₂–Z"], ["Test", "2,4-DNP"]]],
"co-redox": ["Tests, reduction, oxidation", ["Which chemical test is used to silver a mirror?", "Tollens: an aldehyde turns Ag⁺ into silver."], [["Which gives a silver mirror?", null, "An aldehyde."], ["Which gives iodoform?", null, "CH₃CO group."], ["Zn–Hg/HCl is", null, "Acidic."], ["The red Fehling precipitate is", null, "Cu(I)."]], [["Tollens", "aldehyde: mirror"], ["Fehling", "aliphatic aldehyde: red Cu₂O"], ["Iodoform", "CH₃CO– / CH₃CH(OH)–"], ["To alcohol", "NaBH₄, LiAlH₄, H₂"], ["To CH₂", "Clemmensen, Wolff-Kishner"]]],
"co-aldol": ["Aldol and Cannizzaro", ["How does one alpha hydrogen change the whole route?", "With alpha H you get aldol; without it, Cannizzaro."], [["Needed for aldol?", ["Alpha H","A ring","A halogen"], "To form the enolate."], ["2CH₃CHO, NaOH, heat gives", null, "Condensation."], ["C₆H₅CHO + conc. NaOH gives", ["Aldol","Benzyl alcohol + benzoate"], "Cannizzaro."], ["Products from a cross aldol (both with α H)?", null, "Four."]], [["Aldol", "α H, dil. base; heating gives α,β-unsaturated"], ["Cannizzaro", "no α H, conc. base"], ["Ring", "meta director"], ["Uses", "formalin, bakelite, solvents, perfume"]]],
"co-acids": ["Carboxylic acids: preparation and acidity", ["What do vinegar and an ant sting have in common?", "Carboxylic acids: ethanoic and methanoic."], [["RMgX + CO₂, then H⁺ gives", null, "One carbon more."], ["Most acidic?", null, "Resonance over two O."], ["Ethylbenzene + KMnO₄ gives", null, "The whole side chain."], ["Which gives CO₂ with NaHCO₃?", null, "Test for acids."]], [["Preparation", "oxidation, alkylbenzene, nitrile/amide, RMgX + CO₂, derivatives"], ["Acidity", "RCOOH > ArOH > H₂O > ROH"], ["EWG", "raises acidity"], ["B.p.", "H-bonded dimers"]]],
"co-acidrxn": ["Reactions of acids", ["How are soap and nylon connected to acids?", "Soap from fatty acids; nylon-6,6 from adipic acid."], [["–COOH → CH₂OH needs", null, "A strong hydride."], ["Decarboxylation needs", ["Soda lime","SOCl₂","Red P"], "CO₂ leaves."], ["HVZ substitutes at", ["α carbon","β carbon"], "Alpha."], ["Acid + SOCl₂ gives", ["Acid chloride","Alkyl chloride"], "RCOCl."]], [["PCl₅/SOCl₂", "acid chloride"], ["NH₃, heat", "amide"], ["LiAlH₄ / B₂H₆", "1° alcohol"], ["Soda lime", "R–H"], ["Br₂/red P", "α-bromo acid"], ["Ring", "meta; no Friedel-Crafts"]]],
"am-basics": ["Amines: structure and preparation", ["What kind of compound gives fish its smell?", "Small amines."], [["Shape of an amine?", ["Planar","Pyramidal","Linear"], "sp³ with a lone pair."], ["Propanamine by Hoffmann from", null, "One carbon less."], ["Method for a pure 1° amine?", ["Ammonolysis","Gabriel"], "No mixture."], ["Reduction of CH₃CN gives", null, "Both carbons stay."]], [["Structure", "pyramidal, lone pair"], ["Preparation", "nitro reduction, ammonolysis, nitrile, amide, Gabriel, Hoffmann"], ["B.p.", "1° > 2° > 3°"], ["Names", "alkanamine; N-substituents"]]],
"am-basicity": ["Basicity", ["Aniline also has NH₂. Why is it a weaker base than ammonia?", "The lone pair is busy in resonance with the ring."], [["Weakest?", null, "Delocalised."], ["Strongest ethyl amine in water?", null, "Balance of +I and solvation."], ["A small pKb means", ["Strong base","Weak base"], "Large Kb."], ["–NO₂ on aniline makes basicity", ["Rise","Fall"], "It pulls electrons."]], [["Gas phase", "3° > 2° > 1° > NH₃"], ["Ethyl (aq)", "2° > 3° > 1° > NH₃"], ["Methyl (aq)", "2° > 1° > 3° > NH₃"], ["Aniline", "pKb 9.38"], ["Substituents", "+I/+R raise; −I/−R lower"]]],
"am-tests": ["Reactions and tests", ["Three amine bottles without labels. How do you tell them apart?", "Hinsberg and carbylamine tests."], [["Carbylamine test is given by", null, "Needs two N–H."], ["Which sulphonamide dissolves in alkali?", ["From 1°","From 2°"], "Acidic N–H."], ["Which gives N₂ gas?", null, "1° aliphatic."], ["Aniline + bromine water gives", ["Mono","Tribromo"], "Highly activating."]], [["Carbylamine", "1° only"], ["Hinsberg", "1° soluble, 2° insoluble, 3° none"], ["HNO₂", "1° aliphatic N₂; aromatic diazonium"], ["Acylation", "1°, 2°"], ["Aniline ring", "Br₂ gives tribromo; no FC"]]],
"am-diazo": ["Diazonium salts", ["How are bright orange cloth dyes made?", "By azo coupling."], [["Temperature for diazotisation?", null, "Otherwise phenol forms."], ["Cu₂Br₂/HBr is", null, "Bromobenzene."], ["Fluorobenzene needs", ["KF","HBF₄, heat"], "Via fluoroborate."], ["In coupling, N₂", ["Is lost","Stays"], "Azo dye."]], [["Preparation", "ArNH₂ + NaNO₂ + 2HCl, 273–278 K"], ["Sandmeyer", "Cl, Br, CN"], ["KI / HBF₄", "I / F"], ["H₂O / H₃PO₂", "OH / H"], ["Coupling", "phenol orange, aniline yellow"]]],
"bio-carbs": ["Carbohydrates", ["Why does roti taste sweet if you chew it long?", "An enzyme in saliva breaks starch into small sugars."], [["Bromine water turns glucose into", null, "Only CHO."], ["α and β glucose are", null, "They differ at C1."], ["Units of sucrose?", null, "C1–C2."], ["Unit of cellulose?", null, "β."]], [["Mono", "glucose, fructose, ribose"], ["Di", "sucrose (non-reducing), maltose, lactose"], ["Poly", "starch, cellulose, glycogen"], ["Glucose evidence", "HI, NH₂OH, Br₂ water, Ac₂O, HNO₃"], ["Ring", "glucose pyranose, fructose furanose"]]],
"bio-protein": ["Proteins and enzymes", ["Why can a boiled egg never become raw again?", "Its protein is denatured."], [["The peptide bond is", null, "An amide."], ["Bond that holds secondary structure?", null, "H-bond."], ["Optically inactive amino acid?", null, "R = H."], ["An enzyme lowers", ["ΔH","Activation energy"], "A catalyst."]], [["Amino acid", "zwitter ion; essential vs non-essential"], ["Shape", "fibrous (keratin), globular (insulin)"], ["Levels", "1° sequence, 2° helix/sheet, 3° folding, 4° subunits"], ["Denaturation", "1° survives"], ["Enzyme", "specific biocatalyst"]]],
"bio-vitdna": ["Vitamins, nucleic acids, hormones", ["Why did old sailors get bleeding gums?", "Lack of vitamin C: scurvy."], [["Fat soluble?", null, "A, D, E, K."], ["Scurvy is due to lack of", null, "Ascorbic acid."], ["Not found in DNA?", null, "It is in RNA."], ["Hormone that lowers sugar?", null, "Insulin."]], [["Vitamins", "ADEK fat; B, C water"], ["Deficiency", "A night blindness, C scurvy, D rickets, K clotting"], ["DNA", "deoxyribose, ATGC, double helix"], ["RNA", "ribose, AUGC, single"], ["Hormones", "steroid, peptide, amino acid derivative"]]]
});

if (LANG === "en") applyEnglish();
const CH = {};
CH.hydrocarbons = (() => {
// Chapter: NCERT Class 11, Unit 9: Hydrocarbons
const HC = {
  ch4: { name: "Methane", f: "CH₄", sub: "CH₄, alkane", t: "ane" },
  c2h6: { name: "Ethane", f: "C₂H₆", sub: "C₂H₆, alkane", t: "ane" },
  isob: { name: "2-Methylpropane", f: "(CH₃)₃CH", sub: "3° H wala alkane", t: "ane" },
  c2h4: { name: "Ethene", f: "CH₂=CH₂", sub: "CH₂=CH₂, alkene", t: "ene" },
  prop: { name: "Propene", f: "CH₃CH=CH₂", sub: "unsymmetrical alkene", t: "ene" },
  but2: { name: "But-2-ene", f: "CH₃CH=CHCH₃", sub: "symmetrical alkene", t: "ene" },
  c2h2: { name: "Ethyne", f: "HC≡CH", sub: "C₂H₂, alkyne", t: "yne" },
  propy: { name: "Propyne", f: "CH₃C≡CH", sub: "terminal alkyne", t: "yne" },
  c6h6: { name: "Benzene", f: "C₆H₆", sub: "C₆H₆, aromatic", t: "arene" }
};

Object.assign(NAMES, {
  "CH₃Cl": "Chloromethane", "C₂H₅Cl": "Chloroethane", "(CH₃)₃CCl": "2-Chloro-2-methylpropane (mukhya)", "CH₃Br": "Bromomethane", "C₂H₅Br": "Bromoethane", "(CH₃)₃CBr": "2-Bromo-2-methylpropane (mukhya)",
  "(CH₃)₃COH": "2-Methylpropan-2-ol",
  "C₂H₆": "Ethane", "C₃H₈": "Propane", "C₄H₁₀": "Butane",
  "CH₂ClCH₂Cl": "1,2-Dichloroethane", "CH₃CHClCH₂Cl": "1,2-Dichloropropane", "CH₃CHClCHClCH₃": "2,3-Dichlorobutane",
  "CH₂BrCH₂Br": "1,2-Dibromoethane", "CH₃CHBrCH₂Br": "1,2-Dibromopropane", "CH₃CHBrCHBrCH₃": "2,3-Dibromobutane",
  "CH₃CHBrCH₃": "2-Bromopropane", "CH₃CH₂CH₂Br": "1-Bromopropane", "CH₃CH₂CHBrCH₃": "2-Bromobutane", "CH₃CHClCH₃": "2-Chloropropane", "CH₃CH₂CHClCH₃": "2-Chlorobutane",
  "C₂H₅OH": "Ethanol", "CH₃CH(OH)CH₃": "Propan-2-ol", "CH₃CH₂CH(OH)CH₃": "Butan-2-ol",
  "C₂H₅OSO₃H": "Ethyl hydrogensulphate", "(CH₃)₂CHOSO₃H": "Isopropyl hydrogensulphate", "CH₃CH₂CH(CH₃)OSO₃H": "sec-Butyl hydrogensulphate",
  "CH₂OHCH₂OH": "Ethane-1,2-diol (glycol)", "CH₃CHOHCH₂OH": "Propane-1,2-diol", "CH₃CHOHCHOHCH₃": "Butane-2,3-diol",
  "CH₃COOH": "Ethanoic acid", "HCHO": "Methanal", "CH₃CHO": "Ethanal",
  "(CH₂CH₂)ₙ": "Polythene", "(CH(CH₃)CH₂)ₙ": "Polypropene",
  "CHBr₂CHBr₂": "1,1,2,2-Tetrabromoethane", "CH₃CBr₂CHBr₂": "1,1,2,2-Tetrabromopropane", "CH₃CHBr₂": "1,1-Dibromoethane", "CH₃CBr₂CH₃": "2,2-Dibromopropane",
  "CH₃CHCl₂": "1,1-Dichloroethane", "CH₃CCl₂CH₃": "2,2-Dichloropropane", "CH₂=CHBr": "Bromoethene", "CH₃COCH₃": "Propanone",
  "(CHClCHCl)": "1,2-Dichloroethene", "CHCl₂CHCl₂": "1,1,2,2-Tetrachloroethane", "CH₃CCl₂CHCl₂": "1,1,2,2-Tetrachloropropane",
  "HC≡CNa": "Monosodium ethynide", "CH₃C≡CNa": "Sodium propynide", "HC≡CAg": "Silver acetylide", "CH₃C≡CAg": "Silver propynide", "AgC≡CAg": "Disilver acetylide, safed precipitate", "NH₄NO₃": "Ammonium nitrate",
  "C₆H₅Cl": "Chlorobenzene", "C₆H₅Br": "Bromobenzene", "C₆H₅NO₂": "Nitrobenzene", "C₆H₅SO₃H": "Benzenesulphonic acid", "C₆H₅CH₃": "Toluene", "C₆H₅COCH₃": "Acetophenone",
  "C₆H₁₂": "Cyclohexane", "ZnO": "Zinc oxide", "C₆H₆Cl₆": "Benzene hexachloride (BHC, gammaxane)", "C₆H₆": "Benzene", "(CH₃)₃C₆H₃": "1,3,5-Trimethylbenzene (mesitylene)"
});

const M = {
  ch4: ["c:CH₃@1,1 h:H@2,1", "c-h"], c2h6: ["a:CH₃@0,1 c:CH₂@1,1 h:H@2,1", "a-c c-h"], isob: ["a:CH₃@0,1 c:C@1,1 b:CH₃@1,0 d:CH₃@1,2 h:H@2,1", "a-c c-b c-d c-h"],
  c2h4: ["p:CH₂@1,1 q:CH₂@2,1", "p=q"], prop: ["m:CH₃@0,1 p:CH@1,1 q:CH₂@2,1", "m-p p=q"], but2: ["m:CH₃@0,1 p:CH@1,1 q:CH@2,1 n:CH₃@3,1", "m-p p=q q-n"],
  c2h2: ["p:CH@1,1 q:CH@2,1", "p#q"], propy: ["m:CH₃@0,1 p:C@1,1 q:CH@2,1", "m-p p#q"], c6h6: ["r:ring@1,1 h:H@2.3,1", "r-h"]
};
const hmol = id => mol(...M[id]);
// add groups x (on p) and y (on q), lower the bond order by one
const add = (id, x, y, plab, qlab, order = 1) => {
  const m = hmol(id);
  m.B.forEach(b => { if (b[0] === "p" && b[1] === "q") b[2] = order; });
  const [, px] = m.A.p, [, qx] = m.A.q;
  m.A.x = [x, px, 2]; m.A.y = [y, qx, 2]; m.B.push(["p", "x", 1], ["q", "y", 1]);
  if (plab) m.A.p[0] = plab;
  if (qlab) m.A.q[0] = qlab;
  return m;
};
const subH = (id, label) => { const m = hmol(id); m.A.h[0] = label; return m; };
const burnMol = () => mol("p:CO₂@0.7,1 w:H₂O@2.3,1");
const text = (...labels) => mol(labels.map((l, i) => `a${i}:${l}@${i * 2},1`).join(" "));

const ADD = "π bond tootta hai, dono carbon par ek-ek naya σ bond banta hai (addition).";
const SUBB = "C–H bond tootta hai, C par naya atom/group judta hai (substitution).";
const y = (eq, see, why, after, bond, extra) => yes(eq, see, why, after, { bond, ...extra });
const mix = (see, why) => ({ s: "mix", eq: "Ek saaf equation nahi: mixture banta hai", see, why: [].concat(why), bond: "Kai bond alag-alag tareeke se tootte hain." });
const alkaneNo = () => no(["Alkane mein sirf mazboot C–C aur C–H σ bonds hain.", "Yeh bonds lagbhag non-polar hain, isliye na electrophile attack karta hai na nucleophile."], "Cl₂ ya Br₂ ke saath UV light lo (free radical substitution), ya jalao.");
const arNo = why => () => no([why, "Benzene ke π electrons delocalised hain (resonance); addition se aromatic stability chali jati hai."], "Benzene electrophilic substitution deta hai: FeCl₃ ke saath Cl₂, nitrating mixture, ya Friedel-Crafts.");
const needPi = () => no(["Yeh addition reaction hai, jisme π bond chahiye.", "Is compound mein addition ke liye khula π bond nahi hai."], "Alkene ya alkyne lo.");
const noAcidH = () => no(["Acidic hone ke liye H ko sp carbon (≡C–H) par hona chahiye.", "sp³ aur sp² carbon kam electronegative hain, isliye H⁺ nahi chhodte."], "Ethyne ya propyne (terminal alkyne) lo.");
const noRing = () => no(["Yeh electrophilic aromatic substitution hai.", "Is compound mein benzene ring nahi hai."], "Benzene lo.");

// per-compound products for electrophilic addition: [formula, group on p, group on q, label p, label q]
const X2 = { c2h4: "CH₂{X}CH₂{X}", prop: "CH₃CH{X}CH₂{X}", but2: "CH₃CH{X}CH{X}CH₃" };
const HX = { c2h4: "C₂H₅{X}", prop: "CH₃CH{X}CH₃", but2: "CH₃CH₂CH{X}CH₃" };
const SAT = { c2h4: "C₂H₆", prop: "C₃H₈", but2: "C₄H₁₀", c2h2: "C₂H₆", propy: "C₃H₈" };
const HALIDE = { ch4: "CH₃", c2h6: "C₂H₅", isob: "(CH₃)₃C" };

function radical(c, id, X, h, col) {
  return y(`${c.f} + ${X}₂ → ${HALIDE[id]}${X} + H${X}`, "Halogen ka rang halka hota hai, HX nikalta hai.", ["Free radical chain: initiation, propagation, termination.", `UV light ${X}–${X} bond ko homolysis se todti hai.`, "H hatne ki aasani: 3° > 2° > 1°."], subH(id, X), SUBB,
    { gas: 1, cond: "UV light ya diffused sunlight, ya 573–773 K.", exam: X === "Cl" ? "Aage CH₂Cl₂, CHCl₃, CCl₄ bhi bante hain. Ethane byproduct do CH₃• ke judne se." : "Br₂ dheema aur zyada selective hai: 3° H pehle.", ...col });
}

const RUN = {
  cl2uv: (c, id, h) => c.t === "ane" ? radical(c, id, "Cl", h) : c.t === "arene" ? y("C₆H₆ + 3Cl₂ → C₆H₆Cl₆", "Safed solid BHC.", "UV light mein free radical addition; aromaticity chali jati hai.", mol("r:C₆H₆Cl₆@1,1"), ADD, { cond: "UV light, bina FeCl₃.", exam: "UV mein addition (BHC), FeCl₃ mein substitution (chlorobenzene)." }) : mix("Rang udta hai.", "Alkene/alkyne par addition aur allylic substitution dono ho sakte hain."),
  br2uv: (c, id, h) => c.t === "ane" ? radical(c, id, "Br", h) : c.t === "arene" ? mix("Dheere addition.", "UV mein Br₂ ka addition Cl₂ jitna aasan nahi.") : mix("Rang udta hai.", "Addition aur radical raaste dono."),
  br2: (c, id) => c.t === "ane" ? no(["Andhere mein Br₂ se Br• radical nahi bante.", "Alkane mein π bond bhi nahi hai."], "UV light do.", "Laal-bhoora rang waisa hi.")
    : c.t === "arene" ? no(["Benzene ke delocalised π electrons Br₂ ko polarise karne layak nahi.", "Addition se aromaticity khatam hoti, isliye nahi hota."], "FeBr₃ catalyst lo: bromobenzene banega.", "Rang waisa hi.")
    : c.t === "ene" ? y(`${c.f} + Br₂ → ${X2[id].replaceAll("{X}", "Br")}`, "Laal-bhoora rang gayab.", ["Electrophilic addition: cyclic bromonium ion banta hai.", "Br⁻ ulti taraf se judta hai."], add(id, "Br", "Br"), ADD, { from: "#b5451b", to: "#eef3f4", exam: "Unsaturation ka test." })
    : y(`${c.f} + 2Br₂ → ${id === "c2h2" ? "CHBr₂CHBr₂" : "CH₃CBr₂CHBr₂"}`, "Rang gayab.", "Alkyne mein do π bond hain, do molecule Br₂ judte hain.", add(id, "Br₂", "Br₂"), ADD, { from: "#b5451b", to: "#eef3f4" }),
  clfe: (c, id) => c.t === "arene" ? y("C₆H₆ + Cl₂ → C₆H₅Cl + HCl", "Chlorobenzene.", ["FeCl₃ Lewis acid Cl⁺ electrophile banata hai.", "Arenium ion banta hai, phir H⁺ nikal kar aromaticity wapas."], subH(id, "Cl"), SUBB, { exam: "Zyada Cl₂ se C₆Cl₆." })
    : c.t === "ane" ? alkaneNo() : mix("Addition.", "Alkene/alkyne par Cl₂ addition ho jata hai, catalyst ki zarurat nahi."),
  hbr: (c, id) => c.t === "ane" ? alkaneNo() : c.t === "arene" ? arNo("HBr benzene mein nahi judta.")()
    : c.t === "ene" ? y(`${c.f} + HBr → ${HX[id].replace("{X}", "Br")}`, "Alkyl bromide.", ["H⁺ pehle judta hai aur zyada stable carbocation banta hai.", id === "prop" ? "Markovnikov: Br us carbon par jata hai jis par kam H hain." : "Symmetrical alkene mein dono taraf same product."], add(id, "H", "Br"), ADD, { exam: "Reactivity HI > HBr > HCl." })
    : y(`${c.f} + 2HBr → ${id === "c2h2" ? "CH₃CHBr₂" : "CH₃CBr₂CH₃"}`, "Gem-dibromide.", ["Pehle vinyl bromide, phir Markovnikov se doosra HBr.", "Dono Br ek hi carbon par."], add(id, "H₂", "Br₂"), ADD),
  perox: (c, id) => id === "prop" ? y("CH₃CH=CH₂ + HBr → CH₃CH₂CH₂Br", "1-Bromopropane mukhya.", ["Peroxide (Kharasch) effect: free radical mechanism.", "Pehle Br• judta hai aur zyada stable 2° radical banta hai."], add(id, "H", "Br"), ADD, { exam: "Peroxide effect sirf HBr ke saath, HCl/HI nahi." })
    : c.t === "ene" ? y(`${c.f} + HBr → ${HX[id].replace("{X}", "Br")}`, "Alkyl bromide.", "Symmetrical alkene mein peroxide se product nahi badalta.", add(id, "H", "Br"), ADD)
    : c.t === "yne" ? mix("Radical addition.", "Alkyne par peroxide ke saath mixture ban sakta hai.") : c.t === "ane" ? alkaneNo() : arNo("Radical addition benzene par is condition mein nahi hota.")(),
  hcl: (c, id) => c.t === "ane" ? alkaneNo() : c.t === "arene" ? arNo("HCl benzene mein nahi judta.")()
    : c.t === "ene" ? y(`${c.f} + HCl → ${HX[id].replace("{X}", "Cl")}`, "Alkyl chloride.", "Electrophilic addition, Markovnikov rule.", add(id, "H", "Cl"), ADD)
    : y(`${c.f} + 2HCl → ${id === "c2h2" ? "CH₃CHCl₂" : "CH₃CCl₂CH₃"}`, "Gem-dichloride.", "Do baar Markovnikov addition.", add(id, "H₂", "Cl₂"), ADD),
  h2: (c, id, h) => c.t === "ane" ? needPi() : c.t === "arene" ? (h ? y("C₆H₆ + 3H₂ → C₆H₁₂", "Cyclohexane.", "Vigorous condition mein benzene ke teeno π bond hydrogenate hote hain.", mol("r:C₆H₁₂@1,1"), ADD, { cond: "Ni, high temperature aur pressure." }) : wait("Benzene ke liye high temperature aur pressure chahiye."))
    : y(`${c.f} + ${c.t === "yne" ? "2H₂" : "H₂"} → ${SAT[id]}`, "Alkane banta hai.", ["Ni/Pt/Pd ki satah H–H bond todti hai.", c.t === "yne" ? "Alkene beech mein banta hai, phir alkane." : "Dono H ek hi taraf se judte hain."], add(id, c.t === "yne" ? "H₂" : "H", c.t === "yne" ? "H₂" : "H"), ADD, { cond: "Ni, Pt ya Pd catalyst.", exam: c.t === "yne" ? "Alkene par rokna ho: Lindlar catalyst (cis) ya Na/liq. NH₃ (trans)." : undefined }),
  water: (c, id) => c.t === "ene" ? y(`${c.f} + H₂O → ${HX[id].replace("{X}", "(OH)").replace("C₂H₅(OH)", "C₂H₅OH")}`, "Alcohol.", ["Acid catalyst H⁺ deta hai, carbocation banta hai.", "Paani Markovnikov rule se judta hai."], add(id, "H", "OH"), ADD, { cond: "Thoda conc. H₂SO₄ (H⁺)." })
    : c.t === "yne" ? mix("Bina Hg²⁺ ke bahut dheere.", "Alkyne mein paani judne ke liye HgSO₄ catalyst chahiye.") : c.t === "ane" ? alkaneNo() : arNo("Paani benzene mein nahi judta.")(),
  hg: (c, id, h) => c.t === "yne" ? (h ? y(`${c.f} + H₂O → ${id === "c2h2" ? "CH₃CHO" : "CH₃COCH₃"}`, id === "c2h2" ? "Ethanal." : "Propanone.", ["Pehle enol banta hai (Markovnikov).", "Enol turant keto form mein badal jata hai (tautomerism)."], text(id === "c2h2" ? "CH₃CHO" : "CH₃COCH₃"), "C≡C ke do π bond jate hain, C=O banta hai.", { exam: "Sirf ethyne se aldehyde; baaki alkyne se ketone." }) : wait("HgSO₄/H₂SO₄ ke saath 333 K tak garam karo."))
    : c.t === "ene" ? mix("Hg²⁺ ke saath alag raasta.", "Alkene ka hydration yahan acid se hota hai; Hg salt wala raasta NCERT ke is unit mein nahi.") : c.t === "ane" ? alkaneNo() : arNo("Yeh catalyst benzene par addition nahi karata.")(),
  h2so4: (c, id) => c.t === "ene" ? y(`${c.f} + H₂SO₄ → ${{ c2h4: "C₂H₅OSO₃H", prop: "(CH₃)₂CHOSO₃H", but2: "CH₃CH₂CH(CH₃)OSO₃H" }[id]}`, "Alkene ghul jata hai.", "Thanda conc. H₂SO₄ Markovnikov rule se judta hai.", add(id, "H", "OSO₃H"), ADD, { cond: "Thanda conc. H₂SO₄." })
    : c.t === "arene" ? y("C₆H₆ + H₂SO₄ → C₆H₅SO₃H + H₂O", "Sulphonic acid.", "Electrophile SO₃ ring par judta hai.", subH(id, "SO₃H"), SUBB, { cond: "Fuming H₂SO₄ (oleum), heat." })
    : c.t === "ane" ? alkaneNo() : mix("Mixture.", "Alkyne conc. H₂SO₄ se dheere aur kai products deta hai."),
  baeyer: (c, id) => c.t === "ene" ? y(`${c.f} + H₂O + [O] → ${{ c2h4: "CH₂OHCH₂OH", prop: "CH₃CHOHCH₂OH", but2: "CH₃CHOHCHOHCH₃" }[id]}`, "Purple rang udta hai, bhoora MnO₂.", "Dono carbon par ek-ek –OH judta hai (syn addition).", add(id, "OH", "OH"), ADD, { cond: "Thanda, dilute, alkaline KMnO₄ (Baeyer's reagent).", from: "#8e24aa", to: "#8a6d4b", start: "#8e24aa", exam: "Unsaturation ka test." })
    : c.t === "yne" ? mix("Purple rang udta hai.", "Alkyne bhi Baeyer's reagent ko decolourise karta hai; products condition par depend karte hain.")
    : no(["Baeyer's reagent C=C ya C≡C ke π bond par kaam karta hai.", c.t === "arene" ? "Benzene ke delocalised π electrons itne reactive nahi." : "Alkane mein π bond nahi."], "Alkene lo.", "Purple rang waisa hi."),
  kmno4: (c, id, h) => c.t === "ene" ? (!h ? wait("Garam acidic KMnO₄ C=C ko poora todta hai. Heat do.")
      : id === "but2" ? y("CH₃CH=CHCH₃ + 4[O] → 2CH₃COOH", "Rang udta hai, acid.", "C=C poora tootta hai, har taraf se acid.", text("CH₃COOH", "CH₃COOH"), "C=C ke dono bond tootte hain.", { start: "#8e24aa", from: "#8e24aa", to: "#f3f6f8" })
      : id === "prop" ? y("CH₃CH=CH₂ + 5[O] → CH₃COOH + CO₂ + H₂O", "Rang udta hai, CO₂ bubbles.", ["=CH– wala hissa acid banta hai.", "=CH₂ wala hissa CO₂ + H₂O."], text("CH₃COOH", "CO₂"), "C=C poora tootta hai.", { start: "#8e24aa", from: "#8e24aa", to: "#f3f6f8", gas: 1 })
      : y("CH₂=CH₂ + 6[O] → 2CO₂ + 2H₂O", "Rang udta hai, CO₂.", "Dono =CH₂ hisse CO₂ ban jate hain.", burnMol(), "C=C aur C–H tootte hain.", { start: "#8e24aa", from: "#8e24aa", to: "#f3f6f8", gas: 1 }))
    : c.t === "yne" ? mix("Rang udta hai.", "C≡C toot kar carboxylic acids ya CO₂ banta hai.")
    : id === "isob" ? y("(CH₃)₃CH + [O] → (CH₃)₃COH", "3° alcohol banta hai.", ["Alkane aam taur par oxidise nahi hote.", "Exception: 3° H wala alkane KMnO₄ se 3° alcohol deta hai."], subH(id, "OH"), "3° C–H bond tootta hai, C–OH banta hai.", { cond: "KMnO₄ se oxidation (NCERT: 3° H wala alkane).", start: "#8e24aa" })
    : no(["Alkane aur benzene normal condition mein KMnO₄ se oxidise nahi hote.", "Inke bonds is oxidiser ke liye bahut stable hain."], "Alkene lo.", "Purple rang waisa hi."),
  o3: (c, id) => c.t === "ene" ? y(`${c.f} + O₃ + Zn → ${{ c2h4: "2HCHO", prop: "CH₃CHO + HCHO", but2: "2CH₃CHO" }[id]} + ZnO`, "Chhote carbonyl compounds.", ["Ozone C=C par judkar ozonide banata hai.", "Zn/H₂O ozonide todta hai. Zn bacha hua O le leta hai (ZnO)."], text(...{ c2h4: ["HCHO", "HCHO"], prop: ["CH₃CHO", "HCHO"], but2: ["CH₃CHO", "CH₃CHO"] }[id]), "C=C poora tootta hai, har carbon par C=O banta hai.", { cond: "O₃, phir Zn / H₂O.", exam: "Products dekh kar double bond ki jagah pata karte hain." })
    : c.t === "yne" ? mix("Ozonide tootta hai.", "Alkyne ozonolysis se dicarbonyl ya acid milte hain.") : c.t === "arene" ? mix("Teen ozonide.", "Benzene triozonide se teen glyoxal (OHC–CHO) milte hain.") : needPi(),
  poly: (c, id, h) => id === "c2h4" || id === "prop" ? (h ? y(`n${c.f} → ${id === "c2h4" ? "(CH₂CH₂)ₙ" : "(CH(CH₃)CH₂)ₙ"}`, "Lambi chain wala solid.", "Bahut saare monomer π bond kholkar jud jate hain.", add(id, "–", "–"), ADD, { cond: "High temperature, pressure aur catalyst." }) : wait("Polymerisation ke liye high temperature, pressure aur catalyst."))
    : id === "c2h2" ? (h ? y("3HC≡CH → C₆H₆", "Benzene.", "Cyclic polymerisation: aliphatic se aromatic ka raasta.", mol("r:ring@1.5,1"), "Teen π bond khulkar ring banti hai.", { cond: "Red hot iron tube, 873 K." }) : wait("Red hot iron tube (873 K) chahiye."))
    : id === "propy" ? (h ? y("3CH₃C≡CH → (CH₃)₃C₆H₃", "Mesitylene.", "Cyclic trimerisation.", mol("r:ring@1.5,1 a:CH₃@1.5,0 b:CH₃@0.6,2 d:CH₃@2.4,2", "r-a r-b r-d"), "Teen π bond khulkar ring banti hai.", { cond: "Red hot iron tube, 873 K." }) : wait("Red hot iron tube chahiye."))
    : mix("Saaf polymer nahi.", "Is compound ka simple addition polymer NCERT mein nahi padhaya jata."),
  na: (c, id) => c.t === "yne" ? y(`2${c.f} + 2Na → 2${id === "c2h2" ? "HC≡CNa" : "CH₃C≡CNa"} + H₂`, "H₂ ke bubbles.", ["sp carbon mein 50% s-character hai, woh zyada electronegative hai.", "Isliye ≡C–H ka H acidic hai."], add(id, "Na", "–", null, null, 3), "≡C–H bond tootta hai.", { gas: 1, exam: "Sirf terminal alkyne. But-2-yne yeh reaction nahi deta." }) : noAcidH(),
  nanh2: (c, id) => c.t === "yne" ? y(`${c.f} + NaNH₂ → ${id === "c2h2" ? "HC≡CNa" : "CH₃C≡CNa"} + NH₃`, "NH₃ gas.", "Amide ion strong base hai.", add(id, "Na", "–", null, null, 3), "≡C–H bond tootta hai.", { gas: 1 }) : noAcidH(),
  agno3: (c, id) => id === "c2h2" ? y("HC≡CH + 2AgNO₃ + 2NH₃ → AgC≡CAg↓ + 2NH₄NO₃", "Safed precipitate.", "Dono acidic H, Ag se badal jate hain.", add(id, "Ag", "Ag", null, null, 3), "≡C–H bonds tootte hain.", { ppt: "#ffffff", cond: "Ammoniacal AgNO₃ (Tollens)." })
    : id === "propy" ? y("CH₃C≡CH + AgNO₃ + NH₃ → CH₃C≡CAg↓ + NH₄NO₃", "Safed precipitate.", "Ek hi acidic H hai.", add(id, "Ag", "–", null, null, 3), "≡C–H bond tootta hai.", { ppt: "#ffffff", cond: "Ammoniacal AgNO₃." }) : noAcidH(),
  naoh: () => no(["Hydrocarbon ka C–H bond bahut kam acidic hai.", "Terminal alkyne bhi paani se kamzor acid hai, isliye OH⁻ uska H⁺ nahi le sakta."], "Terminal alkyne ke liye Na ya NaNH₂ lo."),
  hno3: (c, id) => c.t === "arene" ? y("C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O", "Peela, badam jaisi gandh wala tel.", ["H₂SO₄ acid aur HNO₃ base ki tarah, NO₂⁺ banta hai.", "NO₂⁺ ring par judta hai, phir H⁺ nikalta hai."], subH(id, "NO₂"), SUBB, { cond: "Conc. HNO₃ + conc. H₂SO₄, garam (lagbhag 323–333 K)." })
    : c.t === "ane" ? no(["Chhote alkane normal condition mein nitration nahi dete.", "C–H bond todne ke liye ionic electrophile kaafi nahi."], "Vapour phase mein high temperature par free radical nitration hota hai, jo NCERT ke is unit mein chhote alkane ke liye nahi maana jata.") : mix("Oxidation aur addition.", "Alkene/alkyne conc. acids se mixture dete hain."),
  mecl: (c, id) => c.t === "arene" ? y("C₆H₆ + CH₃Cl → C₆H₅CH₃ + HCl", "Toluene.", "AlCl₃ se CH₃⁺ banta hai.", subH(id, "CH₃"), SUBB, { exam: "1-Chloropropane se bhi isopropylbenzene milta hai (carbocation rearrangement)." }) : noRing(),
  accl: (c, id) => c.t === "arene" ? y("C₆H₆ + CH₃COCl → C₆H₅COCH₃ + HCl", "Acetophenone.", "Acylium ion CH₃CO⁺ electrophile hai.", subH(id, "COCH₃"), SUBB) : noRing(),
  o2: (c, id, h) => !h ? wait("Jalane ke liye aag chahiye.") : y({
    ch4: "CH₄ + 2O₂ → CO₂ + 2H₂O", c2h6: "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O", isob: "2(CH₃)₃CH + 13O₂ → 8CO₂ + 10H₂O", c2h4: "CH₂=CH₂ + 3O₂ → 2CO₂ + 2H₂O",
    prop: "2CH₃CH=CH₂ + 9O₂ → 6CO₂ + 6H₂O", but2: "CH₃CH=CHCH₃ + 6O₂ → 4CO₂ + 4H₂O", c2h2: "2HC≡CH + 5O₂ → 4CO₂ + 2H₂O", propy: "CH₃C≡CH + 4O₂ → 3CO₂ + 2H₂O", c6h6: "2C₆H₆ + 15O₂ → 12CO₂ + 6H₂O" }[id],
    c.t === "arene" || c.t === "yne" ? "Dhuen wali (sooty) lau." : "Lau aur garmi.", ["Poora combustion: bahut heat nikalti hai.", "O₂ kam ho to carbon (soot) ya CO banta hai."], burnMol(), "Saare C–C aur C–H bond tootte hain.", { gas: 1 })
};

const G1 = "Halogen", G2 = "Addition", G3 = "Oxidation aur polymer", G4 = "Acidic H aur ring wale";
const R = (id, g, n, need, cond) => ({ id, g, n, need, cond, run: (cid, hot) => RUN[id](HC[cid], cid, hot) });
const CHAPTER = {
  id: "hydrocarbons", title: "Hydrocarbons", ncert: "Class 11, Unit 9",
  intro: "Alkane, alkene, alkyne aur benzene: kaun judta hai, kaun badalta hai, kaun kuch nahi karta.",
  compounds: Object.fromEntries(Object.entries(HC).map(([id, c]) => [id, { name: c.name, sub: c.sub, mol: hmol(id) }])),
  reagents: [
    R("cl2uv", G1, "Cl₂ + UV light", "Compound, Cl₂ aur light.", "UV light."),
    R("br2uv", G1, "Br₂ + UV light", "Compound, Br₂ aur light.", "UV light."),
    R("br2", G1, "Br₂ in CCl₄", "Compound aur CCl₄ mein Br₂.", "Andhera, room temperature."),
    R("clfe", G1, "Cl₂ + FeCl₃", "Compound, Cl₂, anhydrous FeCl₃.", "Andhera."),
    R("hbr", G2, "HBr", "Compound aur HBr.", "Room temperature."),
    R("perox", G2, "HBr + peroxide", "Compound, HBr aur benzoyl peroxide.", "Peroxide zaroori."),
    R("hcl", G2, "HCl", "Compound aur HCl.", "Room temperature."),
    R("h2", G2, "H₂ + Ni", "Compound, H₂ gas, Ni.", "Ni catalyst."),
    R("water", G2, "H₂O + H⁺", "Compound, paani, thoda H₂SO₄.", "Acid catalyst."),
    R("hg", G2, "HgSO₄ + dil. H₂SO₄", "Compound, paani, HgSO₄, dilute H₂SO₄.", "333 K."),
    R("h2so4", G2, "Conc. H₂SO₄", "Compound aur conc. H₂SO₄.", "Alkene ke liye thanda."),
    R("baeyer", G3, "Baeyer's reagent", "Compound aur thanda dilute alkaline KMnO₄.", "Thanda."),
    R("kmno4", G3, "KMnO₄ + H⁺ (garam)", "Compound aur acidic KMnO₄.", "Heat."),
    R("o3", G3, "O₃, phir Zn/H₂O", "Compound, ozone, phir Zn aur paani.", "Kam temperature."),
    R("poly", G3, "Polymerisation", "Compound aur catalyst.", "High temperature/pressure."),
    R("o2", G3, "O₂ (jalao)", "Compound aur hawa.", "Aag."),
    R("na", G4, "Na", "Compound aur sodium.", "Garam."),
    R("nanh2", G4, "NaNH₂", "Compound aur sodamide.", "Liquid NH₃."),
    R("agno3", G4, "Ammoniacal AgNO₃", "Compound aur ammoniacal silver nitrate.", "Room temperature."),
    R("naoh", G4, "NaOH", "Compound aur NaOH solution.", "Room temperature."),
    R("hno3", G4, "Conc. HNO₃ + H₂SO₄", "Compound aur nitrating mixture.", "Garam."),
    R("mecl", G4, "CH₃Cl + AlCl₃", "Compound, chloromethane, anhydrous AlCl₃.", "Bina paani."),
    R("accl", G4, "CH₃COCl + AlCl₃", "Compound, ethanoyl chloride, anhydrous AlCl₃.", "Bina paani.")
  ],
  missions: [
    ["Bromine ka rang udao", (r, c, x) => x === "br2" && r.s === "yes"],
    ["Markovnikov ke ulta product banao", (r, c, x) => c === "prop" && x === "perox"],
    ["Ethyne se benzene banao", (r, c, x) => c === "c2h2" && x === "poly" && r.s === "yes"],
    ["Safed precipitate dene wala alkyne dhoondo", r => r.ppt === "#ffffff"],
    ["Ozonolysis se do alag carbonyl compound banao", (r, c, x) => c === "prop" && x === "o3"],
    ["Benzene se do alag product: UV aur FeCl₃", (r, c, x) => c === "c6h6" && x === "cl2uv"]
  ]
};

return CHAPTER;
})();
CH.haloalkanes = (() => {
// Chapter: NCERT Class 12, Unit 6: Haloalkanes and Haloarenes
const RX = {
  mebr: { MgBr: "Methylmagnesium bromide", name: "Bromomethane", sub: "CH₃Br, methyl halide", R: "CH₃", deg: 0, subs: ["H", "H", "H"],
    OH: "Methanol", OMe: "Methoxymethane (dimethyl ether)", I: "Iodomethane", F: "Fluoromethane", NH2: "Methanamine", CN: "Ethanenitrile", NC: "Methyl isocyanide", ONO: "Methyl nitrite", NO2: "Nitromethane", OAc: "Methyl ethanoate",
    H: ["CH₄", "Methane"], R2: ["CH₃CH₃", "Ethane"] },
  etbr: { MgBr: "Ethylmagnesium bromide", name: "Bromoethane", sub: "C₂H₅Br, 1° halide", R: "C₂H₅", deg: 1, subs: ["CH₃", "H", "H"],
    OH: "Ethanol", OMe: "Methoxyethane", I: "Iodoethane", F: "Fluoroethane", NH2: "Ethanamine", CN: "Propanenitrile", NC: "Ethyl isocyanide", ONO: "Ethyl nitrite", NO2: "Nitroethane", OAc: "Ethyl ethanoate",
    H: ["C₂H₆", "Ethane"], R2: ["C₂H₅C₂H₅", "Butane"], ene: ["CH₂=CH₂", "Ethene"] },
  ipbr: { MgBr: "Isopropylmagnesium bromide", name: "2-Bromopropane", sub: "(CH₃)₂CHBr, 2° halide", R: "(CH₃)₂CH", deg: 2, subs: ["CH₃", "CH₃", "H"],
    OH: "Propan-2-ol", OMe: "2-Methoxypropane", I: "2-Iodopropane", F: "2-Fluoropropane", NH2: "Propan-2-amine", CN: "2-Methylpropanenitrile", NC: "Isopropyl isocyanide", ONO: "Isopropyl nitrite", NO2: "2-Nitropropane", OAc: "Isopropyl ethanoate",
    H: ["C₃H₈", "Propane"], R2: ["(CH₃)₂CHCH(CH₃)₂", "2,3-Dimethylbutane"], ene: ["CH₃CH=CH₂", "Propene"] },
  secbr: { MgBr: "sec-Butylmagnesium bromide", name: "2-Bromobutane", sub: "chiral 2° halide", R: "CH₃CH₂CH(CH₃)", deg: 2, subs: ["C₂H₅", "CH₃", "H"], chiral: 1,
    OH: "Butan-2-ol", OMe: "2-Methoxybutane", I: "2-Iodobutane", F: "2-Fluorobutane", NH2: "Butan-2-amine", CN: "2-Methylbutanenitrile", NC: "sec-Butyl isocyanide", ONO: "sec-Butyl nitrite", NO2: "2-Nitrobutane", OAc: "sec-Butyl ethanoate",
    H: ["C₄H₁₀", "Butane"], R2: ["CH₃CH₂CH(CH₃)CH(CH₃)CH₂CH₃", "3,4-Dimethylhexane"], ene: ["CH₃CH=CHCH₃", "But-2-ene (mukhya, Saytzeff)"] },
  tbubr: { MgBr: "tert-Butylmagnesium bromide", name: "2-Bromo-2-methylpropane", sub: "(CH₃)₃CBr, 3° halide", R: "(CH₃)₃C", deg: 3, subs: ["CH₃", "CH₃", "CH₃"],
    OH: "2-Methylpropan-2-ol", I: "2-Iodo-2-methylpropane", F: "2-Fluoro-2-methylpropane",
    H: ["C₄H₁₀", "2-Methylpropane"], ene: ["(CH₃)₂C=CH₂", "2-Methylpropene"] }
};

const TAIL = { OH: "OH", OMe: "OCH₃", I: "I", F: "F", NH2: "NH₂", CN: "CN", NC: "NC", ONO: "ONO", NO2: "NO₂" };
Object.assign(NAMES, { "NH₄Br": "Ammonium bromide", "LiBr": "Lithium bromide", "AlBr₃": "Aluminium bromide", "AgBr": "Silver bromide (halka peela precipitate)",
  "HNO₃": "Nitric acid", "CH₃OH": "Methanol",
  "C₆H₅OK": "Potassium phenoxide", "C₆H₅MgCl": "Phenylmagnesium chloride", "C₆H₅C₆H₅": "Biphenyl (diphenyl)", "C₆H₅CH₃": "Toluene (methylbenzene)",
  "ClC₆H₄Cl": "1,4-Dichlorobenzene (mukhya) aur 1,2-isomer", "ClC₆H₄NO₂": "1-Chloro-4-nitrobenzene (mukhya) aur 2-isomer",
  "ClC₆H₄SO₃H": "4-Chlorobenzenesulphonic acid (mukhya) aur 2-isomer", "ClC₆H₄CH₃": "1-Chloro-4-methylbenzene (mukhya) aur 2-isomer",
  "ClC₆H₄COCH₃": "4-Chloroacetophenone (mukhya) aur 2-isomer" });
for (const c of Object.values(RX)) {
  for (const [k, t] of Object.entries(TAIL)) if (c[k]) NAMES[c.R + t] = c[k];
  if (c.OAc) NAMES["CH₃COO" + c.R] = c.OAc;
  NAMES[c.R + "MgBr"] = c.MgBr + " (Grignard reagent)";
  for (const k of ["H", "R2", "ene"]) if (c[k]) NAMES[c[k][0]] = c[k][1];
}
NAMES["CH₄"] = "Methane";

// ---------- structures ----------
const rxMol = c => mol(`c:C@1,1 s0:${c.subs[0]}@0,1 s1:${c.subs[1]}@1,0 s2:${c.subs[2]}@1,2 x:Br@2,1`, "c-s0 c-s1 c-s2 c-x");
const swap = (c, label) => { const m = rxMol(c); delete m.A.x; m.B = m.B.filter(b => b[1] !== "x"); m.A.g = [label, 2, 1]; m.A.x = ["Br⁻", 3.2, 1]; m.B.push(["c", "g", 1]); return m; };
const insertMg = c => { const m = rxMol(c); m.A.x = ["Br", 3, 1]; m.A.mg = ["Mg", 2, 1]; m.B = m.B.filter(b => b[1] !== "x").concat([["c", "mg", 1], ["mg", "x", 1]]); return m; };
const couple = c => { const m = mol(`c:C@1,1 s0:${c.subs[0]}@0,1 s1:${c.subs[1]}@1,0 s2:${c.subs[2]}@1,2 d:C@2,1 t0:${c.subs[0]}@3,1 t1:${c.subs[1]}@2,0 t2:${c.subs[2]}@2,2`, "c-s0 c-s1 c-s2 c-d d-t0 d-t1 d-t2"); return m; };
const eliminate = c => {
  const m = rxMol(c), i = c.subs.findIndex(s => s !== "H");
  delete m.A.x; m.B = m.B.filter(b => b[1] !== "x");
  m.A["s" + i][0] = { "CH₃": "CH₂", "C₂H₅": "CHCH₃" }[c.subs[i]];
  m.B.forEach(b => { if (b[1] === "s" + i) b[2] = 2; });
  m.A.x = ["Br⁻", 2.6, 1]; m.A.h = ["H₂O", 2.6, 2];
  return m;
};

const SUB = "C–Br bond tootta hai aur usi carbon par naya bond banta hai (nucleophilic substitution).";
const ELIM = "C–Br bond aur beta carbon ka C–H bond tootta hai. C=C double bond banta hai.";
const mech = c => c.deg === 3 ? "3° halide: SN1. Pehle C–Br tootkar stable 3° carbocation banta hai, phir nucleophile judta hai."
  : c.deg === 2 ? "2° halide: reagent aur solvent ke hisaab se SN2 ya SN1."
  : "Methyl aur 1° halide: SN2. Nucleophile Br ke ulti taraf se attack karta hai, ek hi step mein.";
const stereo = c => c.chiral ? { exam: "2-Bromobutane chiral hai: SN2 se configuration ulti (inversion), SN1 se racemic mixture." } : {};
const mix = (see, why) => ({ s: "mix", eq: "Ek saaf equation nahi: mixture banta hai", see, why: [].concat(why), bond: "Substitution aur elimination dono raaste chalte hain." });
const crowded = alt => mix("Mukhya taur par alkene (gas).", ["3° carbon teen CH₃ se ghira hai, isliye SN2 nahi ho sakta.", alt]);

// plain substitution: RBr + reagent → R<group> + salt
function sn(c, key, reagent, salt, see, why, extra = {}) {
  const g = TAIL[key];
  const product = key === "OAc" ? "CH₃COO" + c.R : c.R + g;
  return yes(`${c.R}Br + ${reagent} → ${product} + ${salt}`, see, [why, mech(c)], swap(c, key === "OAc" ? "OCOCH₃" : g), { bond: SUB, ...stereo(c), ...extra });
}
const elim = (c, base, byproducts, see, why, extra = {}) =>
  yes(`${c.R}Br + ${base} → ${c.ene[0]} + ${byproducts}`, see, why, eliminate(c), { bond: ELIM, gas: 1, ...extra });

// ---------- chlorobenzene ----------
const phcl = mol("r:ring@1,1 x:Cl@2.2,1", "r-x");
const arene = (pos, label) => { const m = structuredClone(phcl); const at = { p: [-.3, 1], o: [1.5, -.15] }[pos]; m.A[pos] = [label, ...at]; m.B.push(["r", pos, 1]); return m; };
const noSN = () => no([
  "Cl ka lone pair ring ke π electrons ke saath resonance karta hai, isliye C–Cl mein double bond jaisa character hai.",
  "Cl wala carbon sp² hai: bond chhota (169 pm) aur mazboot hai.",
  "SN1 nahi hota kyunki phenyl cation unstable hai.",
  "Electron-rich ring, electron-rich nucleophile ko door dhakelti hai, isliye SN2 bhi nahi."],
  "o- ya p- jagah par –NO₂ lagane se yeh reaction aasan hoti hai. Ya NaOH ke saath 623 K, 300 atm lagta hai.");
const eas = (eq, group, see, why) => yes(eq, see, [why, "Cl ortho/para director hai (resonance), par thoda deactivating (−I effect), isliye benzene se dheere react karta hai."], arene("p", group),
  { bond: "Ring ka para C–H bond tootta hai, naya group judta hai (electrophilic substitution).", exam: "Cl deactivating hai phir bhi o/p director: yeh favourite sawaal hai." });
const PHCL = {
  koh: h => h ? yes("C₆H₅Cl + 2KOH → C₆H₅OK + KCl + H₂O", "Phenoxide banta hai; acid daalne par phenol.", "Bahut drastic condition mein hi C–Cl bond tootta hai (Dow process).",
    mol("r:ring@1,1 o:O@2.2,1 k:K@3.1,1 x:Cl⁻@3.6,2", "r-o o-k"), { bond: "C–Cl bond tootta hai, C–O banta hai.", cond: "623 K aur 300 atm. Sirf test tube garam karne se nahi hoga." }) : wait("Normal condition mein bilkul nahi. 623 K aur 300 atm chahiye."),
  koha: () => no(["Elimination ke liye sp³ carbon par halogen aur padosi H chahiye.", "Chlorobenzene mein HCl nikalne se benzyne jaisa bahut unstable species banta."], "Alkyl halide lo: alcoholic KOH se alkene banega."),
  h2o: noSN, naome: noSN, nai: noSN, agf: noSN, nh3: noSN, kcn: noSN, agcn: noSN, kno2: noSN, agno2: noSN, acoag: noSN, lah: noSN,
  agno3: () => no(["AgCl ka precipitate tabhi banega jab Cl⁻ ion mile.", "Chlorobenzene ka C–Cl bond nahi tootta, isliye free Cl⁻ nahi milta."], "Alkyl halide lo: silver halide ka precipitate aayega.", "Koi precipitate nahi."),
  mg: () => yes("C₆H₅Cl + Mg → C₆H₅MgCl", "Mg ghulta hai, Grignard banta hai.", "Mg, C–Cl ke beech ghus jata hai.", mol("r:ring@1,1 mg:Mg@2.2,1 x:Cl@3.2,1", "r-mg mg-x"), { bond: "C–Cl bond tootta hai, C–Mg aur Mg–Cl bante hain.", cond: "Dry THF (aryl chloride ke liye ether se behtar), bina paani." }),
  na: () => yes("2C₆H₅Cl + 2Na → C₆H₅C₆H₅ + 2NaCl", "Biphenyl banta hai.", "Fittig reaction: do aryl group jud jate hain.", mol("r:ring@0.7,1 r2:ring@2,1", "r-r2"), { bond: "Dono C–Cl bond tootte hain, naya C–C bond banta hai." }),
  mecl_na: () => yes("C₆H₅Cl + CH₃Cl + 2Na → C₆H₅CH₃ + 2NaCl", "Toluene banta hai.", "Wurtz-Fittig reaction: aryl aur alkyl group judte hain.", mol("r:ring@1,1 me:CH₃@2.2,1", "r-me"), { bond: "C–Cl bonds tootte hain, aryl–CH₃ bond banta hai." }),
  cl2: () => eas("C₆H₅Cl + Cl₂ → ClC₆H₄Cl + HCl", "Cl", "1,4-Dichlorobenzene mukhya.", "FeCl₃ Cl⁺ electrophile banata hai."),
  hno3: () => eas("C₆H₅Cl + HNO₃ → ClC₆H₄NO₂ + H₂O", "NO₂", "Para-nitro mukhya.", "H₂SO₄, HNO₃ se NO₂⁺ banata hai."),
  so3: h => h ? eas("C₆H₅Cl + H₂SO₄ → ClC₆H₄SO₃H + H₂O", "SO₃H", "Sulphonic acid banta hai.", "Electrophile SO₃ hai.") : wait("Sulphonation ke liye garam conc. H₂SO₄."),
  mecl: () => eas("C₆H₅Cl + CH₃Cl → ClC₆H₄CH₃ + HCl", "CH₃", "Para product mukhya.", "Friedel-Crafts alkylation."),
  accl: () => eas("C₆H₅Cl + CH₃COCl → ClC₆H₄COCH₃ + HCl", "COCH₃", "Para product mukhya.", "Friedel-Crafts acylation.")
};

// ---------- haloalkanes ----------
const ringOnly = () => no(["Yeh reaction benzene ring par electrophilic substitution hai.", "Is haloalkane mein ring ya π electrons nahi hain."], "Chlorobenzene lo.");
const ALKYL = {
  koh: (c, h) => c.deg !== 3 && !h ? wait("Methyl, 1° aur 2° halide ko aqueous KOH ke saath garam karna padta hai.")
    : sn(c, "OH", "KOH", "KBr", "Alcohol banta hai.", "OH⁻ nucleophile hai. Paani wala solution substitution ko favour karta hai.", { exam: "Aqueous KOH: substitution. Alcoholic KOH: elimination." }),
  koha: (c, h) => !c.ene ? no(["Elimination ke liye beta carbon (padosi carbon) par H chahiye.", "CH₃Br mein sirf ek carbon hai: beta carbon hai hi nahi."], "Bromoethane ya usse bada halide lo.")
    : !h ? wait("Alcoholic KOH ke saath garam karo.")
    : elim(c, "KOH", "KBr + H₂O", "Alkene gas.", ["Alcohol mein C₂H₅O⁻ strong base banta hai, jo beta H kheenchta hai.", c.chiral ? "Saytzeff rule: zyada substituted alkene (but-2-ene) mukhya product; but-1-ene kam banta hai." : "β-Elimination (dehydrohalogenation)."], { exam: "Saytzeff: double bond wale carbons par zyada alkyl group wala alkene mukhya." }),
  h2o: (c, h) => c.deg !== 3 && !h ? wait("1° aur 2° halide paani se bahut dheere react karte hain. Heat do.")
    : sn(c, "OH", "H₂O", "HBr", c.deg === 3 ? "Aasani se alcohol." : "Dheere alcohol.", "Paani kamzor nucleophile hai."),
  naome: c => c.deg >= 2 ? elim(c, "CH₃ONa", "NaBr + CH₃OH", "Mukhya product alkene.", ["CH₃O⁻ nucleophile ke saath strong base bhi hai.", "2° aur 3° halide mein elimination, substitution par bhaari padta hai."], { exam: "Williamson synthesis ke liye halide 1° lo. 3° halide se sirf alkene." })
    : sn(c, "OMe", "CH₃ONa", "NaBr", "Ether banta hai.", "Williamson synthesis: alkoxide ion SN2 attack karta hai."),
  nai: c => c.deg === 3 ? mix("Bahut kam badlav.", "Finkelstein SN2 par chalta hai. 3° carbon bheed ki wajah se SN2 nahi deta.")
    : sn(c, "I", "NaI", "NaBr", "NaBr ka safed precipitate.", "Finkelstein reaction: NaBr acetone mein nahi ghulta, isliye equilibrium aage jata hai.", { ppt: "#ffffff" }),
  agf: (c, h) => h ? sn(c, "F", "AgF", "AgBr", "AgBr precipitate.", "Swarts reaction: alkyl fluoride banane ka tarika.", { ppt: "#eee8aa" }) : wait("Swarts reaction ke liye heat chahiye."),
  nh3: c => c.deg === 3 ? crowded("NH₃ base ki tarah beta H le leta hai.") : yes(`${c.R}Br + 2NH₃ → ${c.R}NH₂ + NH₄Br`, "1° amine banta hai.", ["Ammonolysis: NH₃ ka lone pair attack karta hai.", mech(c)], swap(c, "NH₂"), { bond: SUB, exam: "Bana amine bhi nucleophile hai, isliye 2°, 3° amine aur quaternary salt bhi bante hain. Zyada NH₃ se 1° amine zyada." }),
  kcn: c => c.deg === 3 ? crowded("CN⁻ base ki tarah kaam karke alkene deta hai.") : sn(c, "CN", "KCN", "KBr", "Nitrile banta hai.", "KCN ionic hai. CN⁻ carbon ki taraf se judta hai kyunki C–C bond zyada mazboot.", { exam: "KCN se nitrile (R–CN), AgCN se isocyanide (R–NC). Ek carbon badhane ka tarika: KCN." }),
  agcn: c => c.deg === 3 ? mix("Mila-jula product.", "3° halide mein carbocation aur elimination dono chalte hain.") : sn(c, "NC", "AgCN", "AgBr", "Isocyanide (bahut buri gandh).", "AgCN covalent hai, isliye N ka lone pair attack karta hai.", { ppt: "#eee8aa" }),
  kno2: c => c.deg === 3 ? crowded("NO₂⁻ ke saath mukhya raasta elimination hai.") : sn(c, "ONO", "KNO₂", "KBr", "Alkyl nitrite.", "NO₂⁻ ambident nucleophile hai. Ionic KNO₂ mein O se judta hai."),
  agno2: c => c.deg === 3 ? mix("Mila-jula product.", "3° halide ke saath nitrite aur nitro dono, aur alkene bhi.") : sn(c, "NO2", "AgNO₂", "AgBr", "Nitroalkane.", "AgNO₂ covalent hai, N se judta hai.", { ppt: "#eee8aa" }),
  acoag: c => c.deg === 3 ? mix("Ester kam, alkene zyada.", "3° halide elimination ki taraf jata hai.") : sn(c, "OAc", "CH₃COOAg", "AgBr", "Ester banta hai.", "Carboxylate ion nucleophile hai.", { ppt: "#eee8aa" }),
  lah: c => c.deg === 3 ? crowded("Hydride base ki tarah beta H le leta hai.") : yes(`4${c.R}Br + LiAlH₄ → 4${c.H[0]} + LiBr + AlBr₃`, "Alkane banta hai.", "H⁻ nucleophile Br ko hata deta hai (reduction).", swap(c, "H"), { bond: SUB, cond: "Dry ether." }),
  agno3: (c, h) => (c.deg === 3 || h) ? yes(`${c.R}Br + AgNO₃ + H₂O → ${c.R}OH + AgBr↓ + HNO₃`, c.deg === 3 ? "Turant halka peela precipitate." : "Garam karne par halka peela precipitate.", ["C–Br tootne se Br⁻ milta hai jo Ag⁺ se AgBr banata hai.", "Jitna stable carbocation, utni jaldi precipitate: 3° > 2° > 1°."], swap(c, "OH"), { bond: SUB, ppt: "#eee8aa", exam: "AgCl safed, AgBr halka peela, AgI peela: halogen ki pehchaan." })
    : wait("Room temperature par bahut dheere. Garam karo."),
  mg: c => yes(`${c.R}Br + Mg → ${c.R}MgBr`, "Mg ghul kar Grignard reagent banata hai.", ["Mg, C–Br bond ke beech ghus jata hai.", "Carbon par ab negative charge jaisa character aa jata hai (polarity ulti)."], insertMg(c), { bond: "C–Br bond tootta hai, C–Mg aur Mg–Br bante hain.", cond: "Dry ether. Zara sa paani bhi Grignard ko alkane bana dega." }),
  na: c => c.deg === 3 ? mix("Alkane aur alkene ka mixture.", "3° halide mein coupling ki jagah elimination jaise side reactions zyada hote hain.")
    : yes(`2${c.R}Br + 2Na → ${c.R2[0]} + 2NaBr`, "Doguna carbon wala alkane.", "Wurtz reaction: do alkyl group jud jate hain.", couple(c), { bond: "Dono C–Br bond tootte hain, naya C–C bond banta hai.", cond: "Dry ether.", exam: "Do alag halide mix karne par teen alkane ka mixture, isliye Wurtz symmetrical alkane ke liye." }),
  mecl_na: () => mix("Kai alkanes ka mixture.", "Do alag alkyl halide Wurtz mein teen tarah se judte hain. Saaf product nahi milta."),
  cl2: ringOnly, hno3: ringOnly, so3: ringOnly, mecl: ringOnly, accl: ringOnly
};

const G1 = "Nucleophile wale", G2 = "Base, metal aur reducing", G3 = "Ring wale (electrophilic)";
const R = (id, g, n, need, cond) => ({ id, g, n, need, cond,
  run: (cid, hot) => cid === "phcl" ? PHCL[id](hot) : ALKYL[id](RX[cid], hot) });
const CHAPTER = {
  id: "haloalkanes", title: "Haloalkanes aur Haloarenes", ncert: "Class 12, Unit 6",
  intro: "Halide chuno, reagent milao: substitution hoga, elimination hoga, ya kuch nahi?",
  compounds: { ...Object.fromEntries(Object.entries(RX).map(([id, c]) => [id, { name: c.name, sub: c.sub, mol: rxMol(c) }])),
    phcl: { name: "Chlorobenzene", sub: "C₆H₅Cl, haloarene", mol: phcl } },
  reagents: [
    R("koh", G1, "KOH (aqueous)", "Halide aur paani mein KOH.", "Garam (3° halide room temperature par bhi)."),
    R("h2o", G1, "H₂O", "Halide aur paani.", "Heat se tez."),
    R("naome", G1, "CH₃ONa", "Halide aur sodium methoxide (methanol mein).", "Halka garam."),
    R("nai", G1, "NaI in acetone", "Halide aur NaI.", "Dry acetone."),
    R("agf", G1, "AgF", "Halide aur AgF (ya Hg₂F₂, CoF₂, SbF₃).", "Heat."),
    R("nh3", G1, "NH₃ (alcoholic)", "Halide aur ethanol mein NH₃, zyada maatra mein.", "Sealed tube, 373 K."),
    R("kcn", G1, "KCN", "Halide aur alcoholic KCN.", "Reflux."),
    R("agcn", G1, "AgCN", "Halide aur AgCN.", "Alcohol mein garam."),
    R("kno2", G1, "KNO₂", "Halide aur KNO₂.", "Solvent mein halka garam."),
    R("agno2", G1, "AgNO₂", "Halide aur AgNO₂.", "Halka garam."),
    R("acoag", G1, "CH₃COOAg", "Halide aur silver ethanoate.", "Halka garam."),
    R("agno3", G1, "AgNO₃ (alcoholic)", "Halide aur ethanol-paani mein AgNO₃.", "Room temperature ya halka garam."),
    R("koha", G2, "KOH (alcoholic)", "Halide aur ethanol mein KOH.", "Reflux (heat)."),
    R("lah", G2, "LiAlH₄", "Halide aur LiAlH₄.", "Dry ether."),
    R("mg", G2, "Mg (dry ether)", "Halide, Mg turnings, dry ether.", "Bina paani."),
    R("na", G2, "Na (dry ether)", "Halide aur sodium.", "Dry ether."),
    R("mecl_na", G2, "CH₃Cl + Na", "Halide, chloromethane aur sodium.", "Dry ether."),
    R("cl2", G3, "Cl₂ + FeCl₃", "Compound, Cl₂ aur anhydrous FeCl₃.", "Andhere mein."),
    R("hno3", G3, "Conc. HNO₃ + H₂SO₄", "Compound aur nitrating mixture.", "Temperature control ke saath."),
    R("so3", G3, "Conc. H₂SO₄", "Compound aur conc. H₂SO₄.", "Heat."),
    R("mecl", G3, "CH₃Cl + AlCl₃", "Compound, chloromethane, anhydrous AlCl₃.", "Bina paani."),
    R("accl", G3, "CH₃COCl + AlCl₃", "Compound, ethanoyl chloride, anhydrous AlCl₃.", "Bina paani.")
  ],
  missions: [
    ["Bromoethane se alkene banao", (r, c, x) => c === "etbr" && x === "koha" && r.s === "yes"],
    ["Ek hi halide se nitrile aur isocyanide dono banao", (r, c, x) => x === "agcn" && r.s === "yes"],
    ["Turant AgBr precipitate dene wala halide dhoondo", (r, c, x) => c === "tbubr" && x === "agno3"],
    ["Carbon chain doguni karo", (r, c, x) => x === "na" && r.s === "yes"],
    ["Chlorobenzene se nucleophilic substitution karane ki koshish karo", (r, c, x) => c === "phcl" && r.s === "no"],
    ["Chlorobenzene se phenol ka raasta dhoondo", (r, c, x) => c === "phcl" && x === "koh" && r.s === "yes"]
  ]
};

return CHAPTER;
})();
CH.alcohols = (() => {
// Chapter: NCERT Class 12, Unit 7: Alcohols, Phenols and Ethers
// Rn = alkyl group, subs = the three groups on the alpha carbon.
const ALC = {
  meoh:{name:"Methanol",kind:"methyl alcohol",R:"CH₃",f:"CH₃OH",subs:["H","H","H"],ox:"methoxide",oxy:"methoxy",alkyl:"methyl",oR:"CH₃",halo:x=>x+"methane",ane:"CH₄",ether:"CH₃OCH₃",burn:"2CH₃OH + 3O₂ → 2CO₂ + 4H₂O",carbonyl:"HCHO",ene:null},
  etoh:{name:"Ethanol",kind:"1° alcohol",R:"C₂H₅",f:"C₂H₅OH",subs:["CH₃","H","H"],ox:"ethoxide",oxy:"ethoxy",alkyl:"ethyl",oR:"C₂H₅",halo:x=>x+"ethane",ane:"C₂H₆",ether:"C₂H₅OC₂H₅",burn:"C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O",carbonyl:"CH₃CHO",ene:"CH₂=CH₂"},
  ipa:{name:"Propan-2-ol",kind:"2° alcohol",R:"(CH₃)₂CH",f:"(CH₃)₂CHOH",subs:["CH₃","CH₃","H"],ox:"propan-2-oxide (isopropoxide)",oxy:"isopropoxy",alkyl:"propan-2-yl (isopropyl)",oR:"CH(CH₃)₂",halo:x=>"2-"+x+"propane",ane:"C₃H₈",ether:null,burn:"2C₃H₇OH + 9O₂ → 6CO₂ + 8H₂O",carbonyl:"CH₃COCH₃",ene:"CH₃CH=CH₂"},
  tbu:{name:"2-Methylpropan-2-ol",kind:"3° alcohol",R:"(CH₃)₃C",f:"(CH₃)₃COH",subs:["CH₃","CH₃","CH₃"],ox:"2-methylpropan-2-oxide (tert-butoxide)",oxy:"tert-butoxy",alkyl:"tert-butyl",oR:"C(CH₃)₃",halo:x=>"2-"+x+"-2-methylpropane",ane:"(CH₃)₃CH",ether:null,burn:"C₄H₉OH + 6O₂ → 4CO₂ + 5H₂O",carbonyl:null,ene:"(CH₃)₂C=CH₂"}
};

const ay = (a,eq,see,why,extra={}) => ({s:"yes",a,eq,see,why,...extra});
const acidity = " Raftaar: methanol > 1° > 2° > 3°, kyunki alkyl group O–H ko kam acidic banata hai.";

function metal(M,eq,speed){
  return ay("OH",eq,speed+" H₂ ke bubbles.","O–H bond tootta hai. Alcohol yahan acid ki tarah H deta hai."+acidity,{g:M,gas:1});
}
function halide(a,X,eq,see,why){ return ay("CO",eq,see,why,{g:X,...a}); }
const tert = a => a.kind[0]==="3";
const elimNote = a => tert(a) ? " 3° mein saath mein alkene (elimination) bhi ban sakta hai." : "";

function ester(a,other,by,see){
  return ay("OH",`${a.f} + ${other} → CH₃COO${a.oR} + ${by}`,see,
    "O–H ka H hatta hai aur CH₃CO (acetyl) group O se judta hai. Ester banta hai."+(tert(a)?" 3° mein bheed (steric hindrance) se yield bahut kam.":""),{g:"COCH₃"});
}

function oxidise(a,strong,colour){
  if(tert(a)) return no(["Alcohol oxidation mein O–H ka H aur alpha carbon ka H, dono hatte hain, tab C=O banta hai.",
     "3° alcohol ke alpha carbon par koi H nahi hai, teeno jagah CH₃ hai.",
     "C=O banane ke liye C–C bond todna padega, jo is condition mein nahi tootta.",
     ...(strong?["Dhyan do: bahut tez garam acidic condition mein pehle alkene banta hai, phir woh toot kar chhote carbonyl compounds deta hai."]:[])],
   "1° ya 2° alcohol lo. 3° ko Cu, 573 K par bhejo to alkene banega.","Rang wahi rehta hai.");
  const o={from:colour[0],to:colour[1]}, see=colour[2];
  if(a===ALC.meoh) return strong
    ? ay("burn","CH₃OH + 3[O] → CO₂ + 2H₂O",see+" CO₂ nikalti hai.","Pehle HCHO, phir HCOOH, aur HCOOH bhi oxidise hokar CO₂ ban jata hai.",{...o,gas:1})
    : ay("ox","CH₃OH + [O] → HCHO + H₂O",see,"O–H ka H aur alpha C–H ka H hatte hain, C=O banta hai.",o);
  if(a===ALC.etoh) return strong
    ? ay("acid","C₂H₅OH + 2[O] → CH₃COOH + H₂O",see+" Sirke jaisi gandh.","1° alcohol pehle aldehyde banta hai, phir strong oxidiser use acid bana deta hai.",o)
    : ay("ox","C₂H₅OH + [O] → CH₃CHO + H₂O",see,"1° alcohol se aldehyde.",o);
  return ay("ox",`(CH₃)₂CHOH + [O] → CH₃COCH₃ + H₂O`,see,"2° alcohol se ketone. Ketone aasani se aage oxidise nahi hota.",o);
}

function dehydrate(a,temp){
  if(!a.ene) return ay("CO",`CH₃OH + H₂SO₄ → CH₃OSO₃H + H₂O`,"Garam karne par naya compound.","Methanol mein beta carbon nahi hai, isliye alkene ban hi nahi sakta.",{g:"OSO₃H"});
  return ay("ene",`${a.f} → ${a.ene} + H₂O`,"Gas nikalti hai (alkene).",
    `OH aur padosi (beta) carbon ka H nikalte hain, C=C banta hai. Aasani: 3° > 2° > 1°, carbocation stability ki wajah se.${temp}`,{gas:1});
}

const BASE = [
 {id:"na",g:"Metals",n:"Na",run:a=>metal("Na",`2${a.f} + 2Na → 2${a.R}ONa + H₂`,tert(a)?"Dheere reaction.":"Reaction turant.")},
 {id:"k",g:"Metals",n:"K",run:a=>metal("K",`2${a.f} + 2K → 2${a.R}OK + H₂`,"Na se bhi tez.")},
 {id:"mg",g:"Metals",n:"Mg",run:(a,h)=>h?metal("Mg",`2${a.f} + Mg → (${a.R}O)₂Mg + H₂`,"Garam karne par dheere."):wait("Mg, Na jitna reactive nahi. Sookha alcohol, thoda I₂ aur heat chahiye.")},
 {id:"al",g:"Metals",n:"Al",run:(a,h)=>h?metal("Al",`6${a.f} + 2Al → 2(${a.R}O)₃Al + 3H₂`,"Garam karne par dheere."):wait("Al par oxide ki parat hoti hai. Heat chahiye.")},
 {id:"zn",g:"Metals",n:"Zn dust",run:()=>no([
   "Zn, Na, K aur Mg se kam reactive metal hai.",
   "Alcohol bahut kamzor acid hai (pKa lagbhag 16), isliye O–H se H⁺ bahut hi kam milta hai.",
   "Itne kam H⁺ se Zn H₂ nahi nikal pata."],
   "Na ya K lo: H₂ turant niklegi. Phenol ko Zn dust ke saath garam karo to benzene banta hai, par woh phenol ki reaction hai.")},
 {id:"cu",g:"Metals",n:"Cu, 573 K",run:(a,h)=>!h?wait("Cu catalyst 573 K par kaam karta hai."):tert(a)
   ?ay("ene",`${a.f} → ${a.ene} + H₂O`,"Gas nikalti hai.","3° mein alpha H nahi, isliye dehydrogenation ki jagah dehydration hota hai. JEE/NEET ka favourite.",{gas:1})
   :ay("ox",`${a.f} → ${a.carbonyl} + H₂`,"H₂ gas aur tez gandh.","Dehydrogenation: do H nikalte hain, C=O banta hai.",{gas:1})},

 {id:"naoh",g:"Bases",n:"NaOH (aq)",run:a=>no([
   "Reaction hoti to yeh banta: alcohol + OH⁻ ⇌ alkoxide + H₂O.",
   a===ALC.meoh?"Methanol aur paani ki acidity lagbhag barabar hai, isliye equilibrium poora aage nahi jata aur alag product nahi milta."
     :"Yeh alcohol paani se kamzor acid hai. Alkoxide, OH⁻ se strong base hai, isliye equilibrium peeche (reactant ki taraf) rehta hai.",
   "Alkyl group electron dhakelta hai (+I effect), jisse alkoxide ion aur kam stable hota hai."],
   "Alkoxide banana ho to Na, K ya NaH lo. Phenol NaOH se react karta hai, kyunki phenoxide ion resonance se stable hai.")},
 {id:"nahco3",g:"Bases",n:"NaHCO₃",run:()=>no([
   "NaHCO₃ se CO₂ wahi acid nikalta hai jo carbonic acid (pKa 6.4) se strong ho.",
   "Alcohol ka pKa lagbhag 16 hai, yaani woh carbonic acid se bahut hi kamzor hai.",
   "Isliye H⁺ HCO₃⁻ ko nahi milta."],
   "Carboxylic acid lo: CO₂ ke bubbles aayenge. Yahi alcohol aur acid mein fark karne ka test hai.","Koi bubble nahi.")},
 {id:"nah",g:"Bases",n:"NaH",run:a=>ay("OH",`${a.f} + NaH → ${a.R}ONa + H₂`,"H₂ ke bubbles.","H⁻ bahut strong base hai, O–H ka H kheench leta hai.",{g:"Na",gas:1})},
 {id:"grig",g:"Bases",n:"CH₃MgBr",run:a=>ay("OH",`${a.f} + CH₃MgBr → CH₄ + ${a.R}OMgBr`,"Methane ke bubbles.","Grignard pehle acidic H se react karta hai. Isliye Grignard reaction mein alcohol solvent nahi le sakte.",{g:"MgBr",gas:1})},

 {id:"lucas",g:"Halogen wale reagents",n:"HCl + ZnCl₂ (Lucas)",run:(a,h)=>{
   const eq=`${a.f} + HCl → ${a.R}Cl + H₂O`, why="C–O bond tootta hai. Carbocation jitna stable, reaction utni tez: 3° > 2° > 1°.";
   if(tert(a)) return halide({cloud:1},"Cl",eq,"Turant dhundhlapan (turbidity).",why);
   if(a===ALC.ipa) return halide({cloud:1},"Cl",eq,"Lagbhag 5 minute mein dhundhlapan.",why);
   return h?halide({cloud:1},"Cl",eq,"Garam karne par dhundhlapan.",why):wait("Room temperature par koi turbidity nahi. Lucas test mein yahi 1° ki pehchaan hai. Heat do.");}},
 {id:"hbr",g:"Halogen wale reagents",n:"HBr",run:(a,h)=>(h||tert(a))?halide({cloud:1},"Br",`${a.f} + HBr → ${a.R}Br + H₂O`,"Alag parat banti hai.","C–O bond tootta hai, Br judta hai."):wait("Methanol, 1° aur 2° ke liye heat chahiye.")},
 {id:"hip",g:"Halogen wale reagents",n:"HI + red P",run:(a,h)=>h?halide({},"H",`${a.f} + 2HI → ${a.ane} + I₂ + H₂O`,"Alkane banta hai.","Strong reduction: OH ki jagah H. Red P, I₂ ko wapas HI banata hai."):wait("Yeh reduction heat par hota hai.")},
 {id:"pcl5",g:"Halogen wale reagents",n:"PCl₅",run:a=>halide({gas:1},"Cl",`${a.f} + PCl₅ → ${a.R}Cl + POCl₃ + HCl`,"HCl ke safed dhuen.","OH ki jagah Cl."+elimNote(a))},
 {id:"pcl3",g:"Halogen wale reagents",n:"PCl₃",run:a=>halide({},"Cl",`3${a.f} + PCl₃ → 3${a.R}Cl + H₃PO₃`,"Naya compound banta hai.","OH ki jagah Cl."+elimNote(a))},
 {id:"pbr3",g:"Halogen wale reagents",n:"PBr₃",run:a=>halide({},"Br",`3${a.f} + PBr₃ → 3${a.R}Br + H₃PO₃`,"Naya compound banta hai.","OH ki jagah Br."+elimNote(a))},
 {id:"socl2",g:"Halogen wale reagents",n:"SOCl₂",run:a=>halide({gas:1},"Cl",`${a.f} + SOCl₂ → ${a.R}Cl + SO₂ + HCl`,"Do gas nikalti hain.","Best tarika: dono side product gas hain, to chloride shuddh milta hai."+elimNote(a))},
 {id:"br2",g:"Halogen wale reagents",n:"Br₂ water",run:()=>no([
   "Br₂ ka addition C=C ya C≡C par hota hai. Is alcohol mein sirf single bonds hain.",
   "Phenol jaisa electron-rich benzene ring bhi nahi hai, jahan substitution ho sake."],
   "Alkene (jaise ethene) ya phenol lo: Br₂ water ka rang udega. Phenol safed precipitate bhi deta hai.","Bromine ka bhoora-orange rang waisa hi.")},
 {id:"iodo",g:"Halogen wale reagents",n:"I₂ + NaOH",run:a=>{
   if(a!==ALC.etoh&&a!==ALC.ipa) return no(["Iodoform test ke liye CH₃–CH(OH)– group (ya CH₃CO– group) chahiye.",
     a===ALC.meoh?"Methanol mein alpha carbon par koi CH₃ nahi juda. Woh oxidise hokar HCHO banta hai, jisme CH₃CO– nahi hota."
       :"Is 3° alcohol mein CH₃ hain, par alpha carbon par H nahi hai. Isliye I₂ + NaOH use CH₃CO– mein oxidise nahi kar sakta."],
     "Ethanol, propan-2-ol, ethanal ya propanone lo: peela CHI₃ banega.","Koi peela precipitate nahi.");
   const salt=a===ALC.etoh?"HCOONa":"CH₃COONa";
   return ay("iodo",`${a.f} + 4I₂ + 6NaOH → CHI₃↓ + ${salt} + 5NaI + 5H₂O`,"Peela precipitate (iodoform).","CH₃–CH(OH)– pehle CH₃CO– banta hai, phir CH₃ wala hissa CHI₃ ban kar alag ho jata hai.",{ppt:"#e8c500"});}},

 {id:"s413",g:"Acid aur ester banane wale",n:"Conc. H₂SO₄, 413 K",run:a=>a.ether
   ?ay("OH",`2${a.f} → ${a.ether} + H₂O`,"Ether ki meethi gandh.","Do alcohol molecule judte hain (SN2). Ether banta hai.",{g:a.R,bond:"Ek molecule ka O–H aur doosre molecule ka C–O bond tootta hai. Dono ke beech naya C–O bond banta hai."})
   :dehydrate(a," 2° aur 3° mein ether ki jagah alkene mukhya product hai.")},
 {id:"s443",g:"Acid aur ester banane wale",n:"Conc. H₂SO₄, 443 K",run:a=>dehydrate(a,"")},
 {id:"acoh",g:"Acid aur ester banane wale",n:"CH₃COOH + H⁺",run:(a,h)=>h?ester(a,"CH₃COOH","H₂O","Phal jaisi meethi gandh."):wait("Esterification dheema hai. Conc. H₂SO₄ ke saath heat do.")},
 {id:"ac2o",g:"Acid aur ester banane wale",n:"(CH₃CO)₂O",run:a=>ester(a,"(CH₃CO)₂O","CH₃COOH","Meethi gandh.")},
 {id:"accl",g:"Acid aur ester banane wale",n:"CH₃COCl + pyridine",run:a=>ester(a,"CH₃COCl","HCl","Meethi gandh. Pyridine HCl ko sokh leta hai.")},

 {id:"pcc",g:"Oxidising aur reducing",n:"PCC",run:a=>oxidise(a,false,["#e8730c","#7a5230","Orange PCC bhoora ho jata hai."])},
 {id:"dichro",g:"Oxidising aur reducing",n:"K₂Cr₂O₇ + H⁺",run:a=>({...oxidise(a,true,["#e8730c","#2e8b57","Orange se hara rang."]),start:"#e8730c"})},
 {id:"kmno4",g:"Oxidising aur reducing",n:"KMnO₄ + H⁺",run:(a,h)=>({...(h?oxidise(a,true,["#8e24aa","#f3f6f8","Purple rang ud jata hai."]):wait("Yahan heat do.")),start:"#8e24aa"})},
 {id:"lah",g:"Oxidising aur reducing",n:"LiAlH₄",run:a=>ay("OH",`4${a.f} + LiAlH₄ → LiAl(O${a.oR})₄ + 4H₂`,"Tez H₂ bubbles.","Alcohol reduce nahi hota, par uska acidic H, hydride se H₂ banata hai. Isliye LiAlH₄ ko sookhe ether mein use karte hain.",{g:"Al",gas:1})},
 {id:"h2",g:"Oxidising aur reducing",n:"H₂ + Ni",run:()=>no(["H₂ + Ni, C=C, C≡C, C=O jaise multiple bonds mein H jodta hai.","Alcohol mein sirf single bonds hain, H jodne ki jagah hi nahi.","C–O single bond is catalytic hydrogenation mein nahi tootta."],
   "Aldehyde ya ketone lo: H₂ + Ni se alcohol banega. Alcohol ko alkane banana ho to HI + red P lo.")},

 {id:"water",g:"Common cheezein",n:"H₂O",run:()=>no(["Chhote alcohol paani mein har anupaat mein ghul jate hain, kyunki dono ke beech hydrogen bonding hoti hai.","Ghulna physical change hai, naya compound nahi banta.","H⁺ ki adla-badli hoti hai, par wapas wahi molecules milte hain."],
   "Alkene + H₂O (acid catalyst) se alcohol banta hai, yeh ulti disha ki reaction hai.","Saaf, ek hi parat wala mixture.")},
 {id:"o2",g:"Common cheezein",n:"O₂ (jalao)",run:(a,h)=>h?ay("burn",a.burn,"Neeli lau, CO₂ aur paani.","Poora combustion: saare C–C aur C–H bond tootte hain.",{gas:1}):wait("Jalne ke liye aag chahiye. Heat do.")}
];

// [what you take, conditions]
const INFO = {
 na:["Sookha alcohol aur sodium ka chhota tukda.","Room temperature. Paani bilkul nahi (Na paani se bahut tez react karta hai)."],
 k:["Sookha alcohol aur potassium.","Room temperature, paani aur hawa se bacha kar."],
 mg:["Sookha alcohol, Mg turnings aur thoda I₂ (activate karne ke liye).","Heat (reflux), bina paani."],
 al:["Sookha alcohol aur Al.","Heat. Al ki oxide parat hatni chahiye."],
 zn:["Alcohol aur Zn dust.","Room temperature ya garam, dono mein koi reaction nahi."],
 cu:["Alcohol ki bhaap aur garam copper.","Cu catalyst, 573 K."],
 naoh:["Alcohol aur NaOH ka aqueous solution.","Room temperature."],
 nahco3:["Alcohol aur NaHCO₃ solution.","Room temperature."],
 nah:["Sookha alcohol aur NaH.","Dry ether ya THF solvent, paani nahi."],
 grig:["Alcohol aur CH₃MgBr (methylmagnesium bromide).","Dry ether."],
 lucas:["Alcohol aur Lucas reagent (conc. HCl + anhydrous ZnCl₂).","3° aur 2°: room temperature. 1° aur methanol: heat. ZnCl₂ catalyst (Lewis acid) hai."],
 hbr:["Alcohol aur HBr (ya NaBr + conc. H₂SO₄).","3°: room temperature. Baaki: heat."],
 hip:["Alcohol, zyada HI aur red phosphorus.","Heat."],
 pcl5:["Sookha alcohol aur PCl₅.","Room temperature, bina paani."],
 pcl3:["Alcohol aur PCl₃ (3 : 1 mole).","Halka garam, bina paani."],
 pbr3:["Alcohol aur PBr₃ (3 : 1 mole). PBr₃ aksar red P + Br₂ se wahin banaya jata hai.","Bina paani."],
 socl2:["Alcohol aur SOCl₂ (thionyl chloride).","Aksar pyridine ke saath, reflux."],
 br2:["Alcohol aur bromine water.","Room temperature."],
 iodo:["Alcohol, I₂ aur NaOH solution (ya NaOI).","Halka garam (lagbhag 333 K)."],
 s413:["Zyada alcohol aur conc. H₂SO₄.","413 K."],
 s443:["Alcohol aur zyada conc. H₂SO₄.","443 K."],
 acoh:["Alcohol, ethanoic acid aur kuch boond conc. H₂SO₄.","Heat. Reaction reversible (⇌) hai, paani hataate rehne se ester zyada milta hai."],
 ac2o:["Alcohol aur ethanoic anhydride.","Thoda acid ya pyridine catalyst."],
 accl:["Alcohol, ethanoyl chloride aur pyridine.","Room temperature, bina paani."],
 pcc:["Alcohol aur PCC (pyridinium chlorochromate).","CH₂Cl₂ solvent, bina paani. Isi wajah se aldehyde aage acid nahi banta."],
 dichro:["Alcohol, K₂Cr₂O₇ aur dilute H₂SO₄.","Garam karne se tez hoti hai. Orange Cr₂O₇²⁻ se hara Cr³⁺ banta hai."],
 kmno4:["Alcohol, KMnO₄ aur dilute H₂SO₄.","Heat. Purple MnO₄⁻ se lagbhag berang Mn²⁺ banta hai."],
 lah:["LiAlH₄ aur alcohol (yeh galti se mix hone wala case hai).","Room temperature. LiAlH₄ hamesha dry ether mein rakhte hain."],
 h2:["Alcohol, H₂ gas aur Ni.","Ni catalyst, heat ya pressure se bhi kuch nahi."],
 water:["Alcohol aur paani.","Room temperature."],
 o2:["Alcohol aur hawa (O₂).","Aag. Poora combustion tabhi jab O₂ kaafi ho."]
};
function condition(a,id){
  if((id==="s443"||id==="s413") && a===ALC.ipa) return "Conc. H₂SO₄, heat. NCERT: 85% H₃PO₄, 440 K par bhi yahi alkene.";
  if((id==="s443"||id==="s413") && a===ALC.tbu) return "3° alcohol halki condition mein hi dehydrate ho jata hai. NCERT: 20% H₃PO₄, 358 K.";
  return INFO[id][1];
}

const BONDS = {
  OH:"O–H bond tootta hai. O par naya group judta hai.",
  CO:"C–O bond tootta hai. Carbon par naya atom ya group judta hai.",
  ox:"O–H aur alpha C–H bond tootte hain. C=O double bond banta hai.",
  acid:"O–H aur alpha C–H bond tootte hain, C=O banta hai. Phir us carbon par ek aur OH judta hai: –COOH.",
  ene:"C–O bond aur padosi carbon ka C–H bond tootta hai. C=C double bond banta hai.",
  iodo:"Carbon–carbon bond tootta hai: CH₃ wala hissa CHI₃ banta hai, bacha hissa sodium salt.",
  burn:"Saare C–H, C–C aur C–O bond tootte hain. CO₂ aur H₂O bante hain.",
  none:"Koi bond na tootta hai, na banta hai."
};

const cap = t => t.replace(/^(tert-)?([^a-z]*)([a-z])/,(_,p="",q,c)=>p+q+c.toUpperCase());
function alcoholNames(a){
  const R=a.R, m={
    "H₂":"Hydrogen gas","H₂O":"Water (paani)","HCl":"Hydrogen chloride","CH₄":"Methane","CO₂":"Carbon dioxide","SO₂":"Sulphur dioxide",
    "I₂":"Iodine","POCl₃":"Phosphoryl chloride (phosphorus oxychloride)","H₃PO₃":"Phosphorous acid","NaI":"Sodium iodide",
    "CHI₃":"Triiodomethane (iodoform), peela precipitate","HCOONa":"Sodium methanoate (sodium formate)","CH₃COONa":"Sodium ethanoate (sodium acetate)",
    "CH₃COOH":"Ethanoic acid (acetic acid)","HCHO":"Methanal (formaldehyde)","CH₃CHO":"Ethanal (acetaldehyde)","CH₃COCH₃":"Propanone (acetone)",
    "CH₂=CH₂":"Ethene","CH₃CH=CH₂":"Propene","(CH₃)₂C=CH₂":"2-Methylpropene","C₂H₆":"Ethane","C₃H₈":"Propane","(CH₃)₃CH":"2-Methylpropane",
    "CH₃OCH₃":"Methoxymethane (dimethyl ether)","C₂H₅OC₂H₅":"Ethoxyethane (diethyl ether)","CH₃OSO₃H":"Methyl hydrogensulphate"
  };
  m[R+"ONa"]="Sodium "+a.ox; m[R+"OK"]="Potassium "+a.ox;
  m["("+R+"O)₂Mg"]="Magnesium "+a.ox; m["("+R+"O)₃Al"]="Aluminium "+a.ox;
  m[R+"OMgBr"]=cap(a.oxy)+"magnesium bromide";
  m["LiAl(O"+a.oR+")₄"]="Lithium tetra"+(a.oxy.includes("-")||a===ALC.ipa?"kis("+a.oxy+")":a.oxy)+"aluminate";
  m[R+"Cl"]=cap(a.halo("chloro")); m[R+"Br"]=cap(a.halo("bromo"));
  m["CH₃COO"+a.oR]=cap(a.alkyl)+" ethanoate (ester)";
  Object.assign(NAMES,m);
}
Object.values(ALC).forEach(alcoholNames);

// ---------- structures ----------
const alcMol = a => mol(`c:C@1,1 s0:${a.subs[0]}@0,1 s1:${a.subs[1]}@1,0 s2:${a.subs[2]}@1,2 o:O@2,1 h:H@3,1`, "c-s0 c-s1 c-s2 c-o o-h");
function alcAfter(a, r) {
  const m = structuredClone(alcMol(a)), A = m.A;
  const k = a.subs.indexOf("H"), me = a.subs.indexOf("CH₃");
  const drop = (...ids) => { ids.forEach(i => delete A[i]); m.B = m.B.filter(([p, q]) => !ids.includes(p) && !ids.includes(q)); };
  const dbl = (p, q) => m.B.forEach(b => { if (b[0] === p && b[1] === q) b[2] = 2; });
  if (r.a === "OH") { drop("h"); A.g = [r.g, 3, 1]; m.B.push(["o", "g", 1]); }
  if (r.a === "CO") { drop("o", "h"); A.g = [r.g, 2, 1]; m.B.push(["c", "g", 1]); }
  if (r.a === "ox" || r.a === "acid") {
    drop("h", "s" + k); dbl("c", "o");
    if (r.a === "acid") A["s" + a.subs.lastIndexOf("H")][0] = "OH";
  }
  if (r.a === "ene") { drop("o", "h"); A["s" + me][0] = "CH₂"; dbl("c", "s" + me); A.w = ["H₂O", 3, 2]; }
  if (r.a === "iodo") {
    const [, x, y] = A["s" + me];
    drop("s" + me, "h"); if (k >= 0) drop("s" + k); dbl("c", "o");
    A.na = ["ONa", x, y]; m.B.push(["c", "na", 1]); A.chi = ["CHI₃", 0, 2];
  }
  if (r.a === "burn") return mol("p:CO₂@0.7,1 w:H₂O@2.3,1");
  return m;
}

const RING = "r:ring@1,1";
const phenol = mol(RING + " o:O@2.2,1 h:H@3.1,1", "r-o o-h");
const ether = mol("c1:CH₃@0,1 c2:CH₂@1,1 o:O@2,1 c3:CH₂@3,1 c4:CH₃@4,1", "c1-c2 c2-o o-c3 c3-c4");
const anisole = mol(RING + " o:O@2.2,1 me:CH₃@3.2,1", "r-o o-me");
const ph = (extra, bonds = "") => mol(RING + " " + extra, bonds);
const phO = g => ph(`o:O@2.2,1 g:${g}@3.2,1`, "r-o o-g");
const ringSub = (base, ...subs) => {           // base molecule + groups on the ring
  const m = structuredClone(base), where = { p: [-.3, 1], o: [1.5, -.15], o2: [1.5, 2.15] };
  subs.forEach(([pos, label]) => { m.A[pos] = [label, ...where[pos]]; m.B.push(["r", pos, 1]); });
  return m;
};

Object.assign(NAMES, {
  "C₆H₆": "Benzene", "ZnO": "Zinc oxide", "C₆H₅ONa": "Sodium phenoxide", "C₆H₅OK": "Potassium phenoxide",
  "(C₆H₅O)₂Mg": "Magnesium phenoxide", "(C₆H₅O)₃Al": "Aluminium phenoxide", "C₆H₅OMgBr": "Phenoxymagnesium bromide",
  "LiAl(OC₆H₅)₄": "Lithium tetraphenoxyaluminate", "C₆H₂Br₃OH": "2,4,6-Tribromophenol, safed precipitate",
  "HOC₆H₄SO₃H": "Hydroxybenzenesulphonic acid (o- ya p-)", "C₆H₅OCOCH₃": "Phenyl ethanoate (ester)", "C₆H₄O₂": "p-Benzoquinone",
  "C₆H₁₁OH": "Cyclohexanol", "HOC₆H₄NO₂": "o-Nitrophenol aur p-Nitrophenol", "C₆H₂(NO₂)₃OH": "2,4,6-Trinitrophenol (picric acid)",
  "HOC₆H₄Br": "o-Bromophenol aur p-Bromophenol (para zyada)", "HOC₆H₄CHO": "2-Hydroxybenzaldehyde (salicylaldehyde)",
  "HOC₆H₄COOH": "2-Hydroxybenzoic acid (salicylic acid)", "H₃[Fe(OC₆H₅)₆]": "Iron-phenol complex, baingani (violet) rang",
  "C₆H₅OCH₃": "Methoxybenzene (anisole)", "C₆H₅OH": "Phenol", "CH₃Br": "Bromomethane", "CH₃I": "Iodomethane",
  "C₂H₅I": "Iodoethane", "C₂H₅Br": "Bromoethane", "C₂H₅Cl": "Chloroethane", "(CH₃)₂CHI": "2-Iodopropane", "(CH₃)₃CI": "2-Iodo-2-methylpropane",
  "CH₃OC₆H₄NO₂": "o-Nitroanisole aur p-Nitroanisole", "CH₃OC₆H₄Br": "p-Bromoanisole (mukhya)",
  "CH₃OC₆H₄CH₃": "4-Methylanisole (mukhya) aur 2-methylanisole", "CH₃OC₆H₄COCH₃": "4-Methoxyacetophenone (mukhya) aur ortho isomer"
});

const mix = (see, why, extra = {}) => ({ s: "mix", eq: "Ek saaf equation nahi: mixture banta hai", see, why: [].concat(why), bond: "Kai jagah bond tootte aur bante hain, isliye ek product nahi milta.", ...extra });
const phy = (eq, see, why, after, bond, extra = {}) => yes(eq, see, why, after, { bond, ...extra });
const OHB = "Phenol ka O–H bond tootta hai.";
const RINGB = "Benzene ring ka C–H bond tootta hai, us carbon par naya group judta hai (electrophilic substitution).";
const phMetal = (M, eq) => phy(eq, "H₂ ke bubbles.", ["Phenol, alcohol se zyada acidic hai.", "Phenoxide ion ka negative charge ring mein resonance se phail jata hai, isliye woh stable hai."], phO(M), OHB, { gas: 1 });
const phNoCO = () => no(["Phenol mein O, benzene ring ke sp² carbon se juda hai.", "O ka lone pair ring ke saath resonance karta hai, isliye C–O bond mein double bond jaisa character hai.", "Yeh bond aasani se nahi tootta, aur phenyl cation bahut unstable hai."],
  "Phenol ka C–O bond sirf Zn dust ke saath garam karne par hatta hai (benzene banta hai).");

// ---------- phenol with each reagent ----------
const PHENOL = {
  na: () => phMetal("Na", "2C₆H₅OH + 2Na → 2C₆H₅ONa + H₂"),
  k: () => phMetal("K", "2C₆H₅OH + 2K → 2C₆H₅OK + H₂"),
  mg: h => h ? phMetal("Mg", "2C₆H₅OH + Mg → (C₆H₅O)₂Mg + H₂") : wait("Mg ke saath heat chahiye."),
  al: h => h ? phMetal("Al", "6C₆H₅OH + 2Al → 2(C₆H₅O)₃Al + 3H₂") : wait("Al ke saath heat chahiye."),
  zn: h => h ? phy("C₆H₅OH + Zn → C₆H₆ + ZnO", "Benzene banta hai.", "Zn, phenol se oxygen nikal leta hai (reduction).", ph("h:H@2.2,1 z:ZnO@3.2,2", "r-h"), "C–O bond tootta hai, ring par H aa jata hai.") : wait("Zn dust ke saath garam karna padta hai."),
  cu: () => no(["Cu, 573 K wala dehydrogenation alpha carbon ke H par depend karta hai.", "Phenol ke OH wale carbon par koi H nahi hai."], "1° ya 2° alcohol lo."),
  naoh: () => phy("C₆H₅OH + NaOH → C₆H₅ONa + H₂O", "Phenol ghul kar saaf solution banata hai.", ["Phenol (pKa 10) paani (pKa 15.7) se strong acid hai.", "Phenoxide ion resonance se stable hai."], phO("Na"), OHB, { exam: "Alcohol NaOH se react nahi karta, phenol karta hai. Fark karne ka sawaal yahin se banta hai." }),
  nahco3: () => no(["Phenol (pKa 10), carbonic acid (pKa 6.4) se kamzor acid hai.", "Isliye woh HCO₃⁻ ko H⁺ dekar CO₂ nahi nikal sakta."], "Carboxylic acid ya picric acid lo: CO₂ niklegi.", "Koi bubble nahi."),
  nah: () => phy("C₆H₅OH + NaH → C₆H₅ONa + H₂", "H₂ ke bubbles.", "H⁻ strong base hai.", phO("Na"), OHB, { gas: 1 }),
  grig: () => phy("C₆H₅OH + CH₃MgBr → CH₄ + C₆H₅OMgBr", "Methane ke bubbles.", "Grignard phenol ke acidic H se react karta hai.", phO("MgBr"), OHB, { gas: 1 }),
  lucas: phNoCO, hbr: phNoCO, hip: phNoCO, hi: phNoCO, pcl5: () => no(["Phenol ka C–O bond partial double bond hai, Cl use aasani se nahi hata pata.", "PCl₅ ke saath chlorobenzene bahut kam banta hai; mukhya product triphenyl phosphate hota hai."], "Chlorobenzene banana ho to benzene + Cl₂ / FeCl₃, ya diazonium salt + CuCl lo."),
  pcl3: phNoCO, pbr3: phNoCO, socl2: phNoCO,
  br2: () => phy("C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr", "Bromine water ka rang udta hai aur safed precipitate banta hai.", ["–OH ring ko bahut activate karta hai.", "Paani mein phenoxide ion banta hai, jo aur bhi reactive hai. Ortho, ortho aur para teeno jagah Br lagta hai."], ringSub(phenol, ["o", "Br"], ["o2", "Br"], ["p", "Br"]), RINGB, { ppt: "#ffffff", from: "#d9822b", to: "#eef3f4", exam: "Br₂ water mein tribromo, par CS₂ ya CHCl₃ mein kam temperature par monobromo." }),
  iodo: () => no(["Iodoform banne ke liye CH₃CO– ya CH₃CH(OH)– group chahiye.", "Phenol mein koi CH₃ group nahi hai."], "Ethanol, propan-2-ol, propanone ya acetophenone lo.", "Peela CHI₃ nahi banta."),
  s413: () => phy("C₆H₅OH + H₂SO₄ → HOC₆H₄SO₃H + H₂O", "Phenol sulphonate ho jata hai.", ["Phenol dehydrate nahi hota: ring se H₂O nikalne ka raasta nahi.", "Conc. H₂SO₄ ring par sulphonation karta hai."], ringSub(phenol, ["p", "SO₃H"]), RINGB),
  acoh: h => h ? phy("C₆H₅OH + CH₃COOH → C₆H₅OCOCH₃ + H₂O", "Ester banta hai (dheere).", "Phenol ka O, acyl group par attack karta hai. Acid chloride ya anhydride se yeh behtar hota hai.", phO("COCH₃"), OHB) : wait("Conc. H₂SO₄ ke saath heat chahiye."),
  ac2o: () => phy("C₆H₅OH + (CH₃CO)₂O → C₆H₅OCOCH₃ + CH₃COOH", "Meethi gandh wala ester.", "Acetylation: O–H ka H hatta hai, CH₃CO judta hai.", phO("COCH₃"), OHB, { exam: "Salicylic acid ka acetylation aspirin deta hai." }),
  accl: () => phy("C₆H₅OH + CH₃COCl → C₆H₅OCOCH₃ + HCl", "Ester banta hai.", "Pyridine HCl ko hata kar reaction aage dhakelta hai.", phO("COCH₃"), OHB),
  pcc: () => no(["PCC 1° aur 2° alcohol ke alpha C–H ko oxidise karta hai.", "Phenol ke OH wale carbon par koi H nahi hai."], "Phenol ko chromic acid se oxidise karo: benzoquinone banta hai."),
  dichro: () => phy("C₆H₅OH + 2[O] → C₆H₄O₂ + H₂O", "Orange rang badal kar gehra ho jata hai.", "Chromic acid phenol ko conjugated diketone, benzoquinone, mein oxidise karta hai.", ph("o:O@2.2,1 o4:O@-0.3,1", "r=o r=o4"), "O–H aur para C–H bond tootte hain, do C=O bante hain.", { from: "#e8730c", to: "#8a6d1d" }),
  kmno4: () => mix("Purple rang udta hai.", "Strong oxidiser ring ko hi todne lagta hai.", { start: "#8e24aa" }),
  lah: () => phy("4C₆H₅OH + LiAlH₄ → LiAl(OC₆H₅)₄ + 4H₂", "H₂ ke bubbles.", "Acidic O–H hydride se H₂ banata hai. Ring reduce nahi hoti.", phO("Al"), OHB, { gas: 1 }),
  h2: h => h ? phy("C₆H₅OH + 3H₂ → C₆H₁₁OH", "Cyclohexanol banta hai.", "Ni par high temperature aur pressure mein aromatic ring bhi hydrogenate hoti hai.", mol("r:C₆H₁₁@1,1 o:O@2.2,1 h:H@3.1,1", "r-o o-h"), "Ring ke teen C=C mein H judta hai.", { cond: "Ni, lagbhag 433 K, pressure." }) : wait("Ring ko hydrogenate karne ke liye heat aur pressure chahiye."),
  water: () => no(["Phenol paani mein sirf thoda ghulta hai: bada benzene ring paani se hydrogen bond nahi banata.", "Bahut thoda ionise hota hai, par naya stable compound nahi banta."], "NaOH daalo: phenol sodium phenoxide ban kar poora ghul jayega.", "Dhundhla mixture."),
  o2: h => h ? phy("C₆H₅OH + 7O₂ → 6CO₂ + 3H₂O", "Dhuen wali (sooty) lau.", "Poora combustion. Hawa kam ho to carbon ka dhuan.", mol("p:CO₂@0.7,1 w:H₂O@2.3,1"), "Saare bond tootte hain.", { gas: 1 }) : mix("Hawa mein dheere-dheere gulabi ya bhoora rang.", "Hawa ka O₂ phenol ko dheere oxidise karke rangeen quinones ka mixture banata hai."),
  hno3d: () => phy("C₆H₅OH + HNO₃ → HOC₆H₄NO₂ + H₂O", "Peele-bhoore o- aur p-nitrophenol.", "–OH ortho aur para jagah electron badhata hai.", ringSub(phenol, ["p", "NO₂"]), RINGB, { cond: "Dilute HNO₃, 298 K.", exam: "o-Nitrophenol steam volatile hai (intramolecular H-bond). p-isomer nahi (intermolecular H-bond)." }),
  hno3c: () => phy("C₆H₅OH + 3HNO₃ → C₆H₂(NO₂)₃OH + 3H₂O", "Peela picric acid.", "Conc. HNO₃ teeno activated jagah nitrate karta hai. Yield kam hoti hai.", ringSub(phenol, ["o", "NO₂"], ["o2", "NO₂"], ["p", "NO₂"]), RINGB, { ppt: "#e8c500" }),
  br2cs2: () => phy("C₆H₅OH + Br₂ → HOC₆H₄Br + HBr", "Monobromophenol banta hai.", "Kam polar solvent mein phenoxide ion nahi banta, isliye sirf ek Br lagta hai. Lewis acid ki zarurat nahi.", ringSub(phenol, ["p", "Br"]), RINGB, { from: "#d9822b", to: "#f0d9a8" }),
  rt: () => phy("C₆H₅OH + CHCl₃ + 3NaOH → HOC₆H₄CHO + 3NaCl + 2H₂O", "Salicylaldehyde (acid daalne ke baad).", ["Reimer-Tiemann reaction.", "CHCl₃ + NaOH se :CCl₂ (dichlorocarbene) electrophile banta hai, jo ortho jagah attack karta hai."], ringSub(phenol, ["o", "CHO"]), RINGB, { exam: "Electrophile :CCl₂ hai. CCl₄ lene par salicylic acid milta hai." }),
  kolbe: () => phy("C₆H₅OH + NaOH + CO₂ + HCl → HOC₆H₄COOH + NaCl + H₂O", "Salicylic acid.", ["Kolbe reaction.", "Phenoxide ion phenol se zyada reactive hai, isliye kamzor electrophile CO₂ bhi attack kar leta hai."], ringSub(phenol, ["o", "COOH"]), RINGB),
  fecl3: () => phy("6C₆H₅OH + FeCl₃ → H₃[Fe(OC₆H₅)₆] + 3HCl", "Baingani (violet) rang.", "Phenol Fe³⁺ ke saath rangeen complex banata hai. Yeh phenol ka pehchaan test hai.", phO("Fe"), OHB, { from: "#e7c66b", to: "#6a2c91" }),
  mei: () => phy("C₆H₅OH + NaOH + CH₃I → C₆H₅OCH₃ + NaI + H₂O", "Anisole banta hai.", ["Williamson synthesis.", "Phenoxide ion CH₃I par SN2 attack karta hai."], anisole, "O–H aur C–I bond tootte hain, naya O–CH₃ bond banta hai."),
  mecl: () => mix("Product kam aur mila-jula.", "AlCl₃ phenol ke O se coordinate ho jata hai, isliye Friedel-Crafts achha nahi chalta."),
  accl_al: () => mix("Product mila-jula.", "AlCl₃ ke saath phenyl ester aur ring acylation dono ho sakte hain.")
};

// ---------- ethers ----------
const noOH = alt => () => no(["Ether mein O–H bond nahi hai: oxygen dono taraf carbon se juda hai.", "Isliye dene layak acidic H nahi hai.", "C–O bond mazboot hai, yeh reagent use nahi tod pata."], alt || "Ether ko todna ho to garam conc. HI ya HBr lo.");
const inert = (why, alt) => () => no(["Ether sabse kam reactive functional groups mein se ek hai.", why], alt || "Garam conc. HI ya HBr se ether ka C–O bond tootta hai.");
const cleave = (c, X, h) => !h ? wait("Ether ka C–O bond todne ke liye conc. acid aur high temperature chahiye.") : c === "ether"
  ? phy(`C₂H₅OC₂H₅ + 2H${X} → 2C₂H₅${X} + H₂O`, "Do alkyl halide ban kar alag parat.", ["O protonate hota hai, phir X⁻ carbon par attack karta hai (SN2).", "Zyada HX aur heat mein bana ethanol bhi halide ban jata hai."], mol(`c1:CH₃@0,1 c2:CH₂@1,1 x:${X}@2,1 y:${X}@2.7,2 c3:CH₂@3.7,2 c4:CH₃@4.7,2`, "c1-c2 c2-x y-c3 c3-c4"), "Dono C–O bond tootte hain, do C–X bond bante hain.")
  : phy(`C₆H₅OCH₃ + H${X} → C₆H₅OH + CH₃${X}`, `Phenol aur CH₃${X}.`, ["Aryl–O bond mein partial double bond character hai, isliye O–CH₃ bond tootta hai.", "X⁻ chhote CH₃ par SN2 attack karta hai."], ph(`o:O@2.2,1 h:H@3,1 me:CH₃@3.2,2 x:${X}@4.2,2`, "r-o o-h me-x"), "O–CH₃ bond tootta hai, aryl–O bond bacha rehta hai.", { exam: `Yahan C₆H₅${X} kabhi nahi banta. Yeh sabse zyada pucha jane wala trap hai.` });
const ETHER = {
  na: noOH(), k: noOH(), mg: noOH(), al: noOH(), zn: noOH(), nah: noOH(), naoh: noOH(), nahco3: noOH(), lah: noOH(),
  grig: () => no(["Ether mein acidic H nahi hai.", "Ether ka O lone pair dekar Mg ko stabilise karta hai, isliye Grignard reagent ether mein hi banate hain."], "Alcohol, paani ya carbonyl compound lo: Grignard react karega.", "Saaf solution."),
  cu: inert("Dehydrogenation ke liye O–H aur alpha C–H dono chahiye."),
  lucas: inert("HCl, HI aur HBr se bahut kam reactive hai (HI > HBr > HCl).", "HCl ki jagah garam conc. HI lo."),
  hbr: (h, c) => cleave(c, "Br", h), hi: (h, c) => cleave(c, "I", h),
  hip: h => h ? mix("Ether tootta hai, aage reduction.", "HI C–O bond todta hai, phir red P/HI bane iodide ko aur reduce kar sakta hai.") : wait("Heat chahiye."),
  pcl5: (h, c) => c === "anisole" ? no(["Anisole mein aryl–O bond bahut mazboot hai.", "PCl₅ normal condition mein ise nahi todta."], "Garam conc. HI lo.") : h ? phy("C₂H₅OC₂H₅ + PCl₅ → 2C₂H₅Cl + POCl₃", "Do chloroethane.", "Garam PCl₅ ether ka C–O bond tod deta hai.", mol("c1:CH₃@0,1 c2:CH₂@1,1 x:Cl@2,1 y:Cl@2.7,2 c3:CH₂@3.7,2 c4:CH₃@4.7,2", "c1-c2 c2-x y-c3 c3-c4"), "C–O bond tootte hain, C–Cl bante hain.") : wait("Heat chahiye."),
  pcl3: inert("PCl₃ ko replace karne ke liye –OH group chahiye."), pbr3: inert("PBr₃ ko –OH group chahiye."), socl2: inert("SOCl₂ ko –OH group chahiye."),
  br2: (h, c) => c === "anisole" ? mix("Bromine ka rang udta hai.", "–OCH₃ ring ko activate karta hai, bromination hota hai. Saaf product ke liye Br₂ in CH₃COOH lete hain.") : no(["Ether mein C=C ya activated ring nahi hai.", "Br₂ ke paas attack karne ki jagah nahi."], "Anisole ya phenol lo."),
  iodo: inert("Iodoform ke liye CH₃CO– ya CH₃CH(OH)– group chahiye."),
  s413: (h, c) => c === "anisole" ? mix("Sulphonation hota hai.", "Activated ring par o- aur p-sulphonic acid ka mixture.") : no(["Ether conc. H₂SO₄ mein ghul kar oxonium salt banata hai.", "Paani daalne par wahi ether wapas mil jata hai, naya compound nahi."], "Garam conc. HI se C–O bond todo."),
  acoh: noOH("Ester ke liye alcohol ya phenol lo."), ac2o: noOH("Ester ke liye alcohol ya phenol lo."), accl: noOH("Ester ke liye alcohol ya phenol lo. Anisole par ring acylation ke liye AlCl₃ chahiye."),
  pcc: inert("Ether ke liye PCC koi aasan oxidation raasta nahi deta."), dichro: inert("Normal condition mein ether oxidise nahi hota."), kmno4: inert("Normal condition mein ether oxidise nahi hota."),
  h2: inert("C–O single bond catalytic hydrogenation mein nahi tootta."),
  water: () => no(["Ether paani se thoda hydrogen bond banata hai aur thoda ghulta hai.", "Normal condition mein C–O bond paani se nahi tootta."], "Dilute acid, pressure aur heat se ether dheere hydrolyse hota hai.", "Zyadatar alag parat."),
  o2: (h, c) => !h ? mix("Dikhta kuch nahi, par khatra.", "Hawa aur roshni mein ether dheere explosive peroxide banata hai. Isliye ether band, gehri bottle mein rakhte hain.") : c === "ether"
    ? phy("C₂H₅OC₂H₅ + 6O₂ → 4CO₂ + 5H₂O", "Tez lau.", "Ether bahut jwalansheel hai.", mol("p:CO₂@0.7,1 w:H₂O@2.3,1"), "Saare bond tootte hain.", { gas: 1 })
    : phy("2C₆H₅OCH₃ + 17O₂ → 14CO₂ + 8H₂O", "Dhuen wali lau.", "Poora combustion.", mol("p:CO₂@0.7,1 w:H₂O@2.3,1"), "Saare bond tootte hain.", { gas: 1 }),
  hno3d: (h, c) => c === "anisole" ? mix("Dheere nitration.", "Anisole ke saaf nitration ke liye conc. HNO₃ + H₂SO₄ lete hain.") : inert("Dilute HNO₃ ether se react nahi karta.")(),
  hno3c: (h, c) => c === "anisole" ? phy("C₆H₅OCH₃ + HNO₃ → CH₃OC₆H₄NO₂ + H₂O", "o- aur p-nitroanisole.", "–OCH₃ ortho/para director hai.", ringSub(anisole, ["p", "NO₂"]), RINGB) : mix("Tez, khatarnak oxidation.", "Conc. nitrating mixture ether ko oxidise karta hai."),
  br2cs2: (h, c) => c === "anisole" ? phy("C₆H₅OCH₃ + Br₂ → CH₃OC₆H₄Br + HBr", "Mukhya product para isomer.", "–OCH₃ ring ko itna activate karta hai ki FeBr₃ ki zarurat nahi.", ringSub(anisole, ["p", "Br"]), RINGB, { cond: "Br₂ in ethanoic acid, bina FeBr₃.", from: "#d9822b", to: "#f0d9a8", exam: "NCERT: para isomer lagbhag 90%." }) : inert("Br₂ ko attack karne ke liye C=C ya activated ring chahiye.")(),
  rt: noOH("Reimer-Tiemann ke liye phenol lo (free –OH chahiye)."), kolbe: noOH("Kolbe reaction ke liye phenol lo."), fecl3: noOH("FeCl₃ test phenol deta hai."), mei: noOH("Williamson ke liye alkoxide ya phenoxide chahiye."),
  mecl: (h, c) => c === "anisole" ? phy("C₆H₅OCH₃ + CH₃Cl → CH₃OC₆H₄CH₃ + HCl", "Mukhya para-methylanisole.", "Friedel-Crafts alkylation: AlCl₃, CH₃⁺ electrophile banata hai.", ringSub(anisole, ["p", "CH₃"]), RINGB) : inert("Friedel-Crafts ke liye aromatic ring chahiye.")(),
  accl_al: (h, c) => c === "anisole" ? phy("C₆H₅OCH₃ + CH₃COCl → CH₃OC₆H₄COCH₃ + HCl", "Mukhya para product.", "Friedel-Crafts acylation: CH₃CO⁺ electrophile.", ringSub(anisole, ["p", "COCH₃"]), RINGB) : inert("Friedel-Crafts ke liye aromatic ring chahiye.")()
};

// ---------- reagents that only phenol and ethers use much ----------
const onlyAromatic = (why, alt) => () => no(["Yeh reaction benzene ring ya phenoxide ion par hoti hai.", why], alt);
const EXTRA = [
  { id: "hi", g: "Halogen wale reagents", n: "Conc. HI", need: "Compound aur conc. hydroiodic acid.", cond: "Alcohol: room temperature se halka garam. Ether: high temperature.",
    run: a => ay("CO", `${a.f} + HI → ${a.R}I + H₂O`, "Alkyl iodide ki alag parat.", "C–O bond tootta hai, I judta hai. HI sabse reactive hydrogen halide hai.", { g: "I", cloud: 1 }) },
  { id: "br2cs2", g: "Phenol aur ring wale", n: "Br₂ in CS₂", need: "Compound aur CS₂ (ya CHCl₃) mein Br₂.", cond: "Kam temperature (273 K).", run: onlyAromatic("Is alcohol mein ring hi nahi hai.", "Phenol ya anisole lo.") },
  { id: "hno3d", g: "Phenol aur ring wale", n: "Dilute HNO₃", need: "Compound aur dilute nitric acid.", cond: "298 K.", run: onlyAromatic("Alcohol dilute HNO₃ se is temperature par saaf reaction nahi deta.", "Phenol lo.") },
  { id: "hno3c", g: "Phenol aur ring wale", n: "Conc. HNO₃ + H₂SO₄", need: "Compound, conc. HNO₃ aur conc. H₂SO₄.", cond: "Nitrating mixture, temperature control ke saath.", run: () => mix("Tez, khatarnak reaction.", "Alcohol conc. HNO₃ se oxidise hota hai aur nitrate ester bhi bana sakta hai. Lab mein yeh nahi karte.") },
  { id: "rt", g: "Phenol aur ring wale", n: "CHCl₃ + NaOH", need: "Compound, chloroform aur aqueous NaOH; baad mein dilute acid.", cond: "Lagbhag 340 K, phir H⁺.", run: onlyAromatic("Alcohol mein ring nahi, isliye –CHO lagne ki jagah nahi.", "Phenol lo: salicylaldehyde banega.") },
  { id: "kolbe", g: "Phenol aur ring wale", n: "NaOH, CO₂, phir H⁺", need: "Compound, NaOH, CO₂ gas aur dilute acid.", cond: "Lagbhag 400 K aur 4–7 atm, phir H⁺.", run: onlyAromatic("Alcohol NaOH se phenoxide jaisa ion nahi banata.", "Phenol lo: salicylic acid banega.") },
  { id: "fecl3", g: "Phenol aur ring wale", n: "Neutral FeCl₃", need: "Compound aur neutral FeCl₃ solution.", cond: "Room temperature.", run: () => no(["Violet rang ke liye phenol jaisa (enol) –OH chahiye.", "Alcohol ka alkoxide Fe³⁺ ke saath aisa stable rangeen complex nahi banata."], "Phenol lo: baingani rang aayega.", "Rang halka peela hi rehta hai.") },
  { id: "mei", g: "Phenol aur ring wale", n: "NaOH + CH₃I", need: "Compound, NaOH aur iodomethane.", cond: "Halka garam.", run: () => no(["Alcohol itna acidic nahi ki aqueous NaOH use alkoxide bana de.", "Alkoxide ke bina SN2 wala Williamson step nahi hota."], "Pehle Na se alkoxide banao, phir CH₃I daalo (Williamson synthesis).") },
  { id: "mecl", g: "Phenol aur ring wale", n: "CH₃Cl + AlCl₃", need: "Compound, chloromethane aur anhydrous AlCl₃.", cond: "Bina paani.", run: onlyAromatic("Friedel-Crafts ke liye aromatic ring chahiye. AlCl₃ alcohol se complex bana leta hai.", "Anisole ya benzene lo.") },
  { id: "accl_al", g: "Phenol aur ring wale", n: "CH₃COCl + AlCl₃", need: "Compound, ethanoyl chloride aur anhydrous AlCl₃.", cond: "Bina paani.", run: onlyAromatic("Friedel-Crafts ke liye aromatic ring chahiye.", "Anisole ya benzene lo.") }
];

const REAGENTS = [
  ...BASE.map(g => ({ ...g, need: INFO[g.id][0], cond: INFO[g.id][1] })),
  ...EXTRA
].map(g => ({
  id: g.id, g: g.g, n: g.n, need: g.need, cond: g.cond,
  run(cid, hot) {
    if (cid === "phenol") return { ...PHENOL[g.id === "s443" ? "s413" : g.id](hot) };
    if (cid === "ether" || cid === "anisole") return { ...ETHER[g.id === "s443" ? "s413" : g.id](hot, cid) };
    const a = ALC[cid], r = g.run(a, hot);
    if (!r.a) return r;                                   // already a finished result
    const out = { ...r, why: [].concat(r.why) };
    if (r.s === "yes") { out.after = alcAfter(a, r); out.bond = r.bond || BONDS[r.a]; }
    if (["s443", "s413"].includes(g.id)) out.cond = condition(a, g.id);
    return out;
  }
}));

const CHAPTER = {
  id: "alcohols", title: "Alcohols, Phenols aur Ethers", ncert: "Class 12, Unit 7",
  intro: "Compound chuno, kuch bhi milao, aur dekho kaunsa bond tootta hai.",
  compounds: {
    ...Object.fromEntries(Object.entries(ALC).map(([id, a]) => [id, { name: a.name, sub: `${a.f}, ${a.kind}`, mol: alcMol(a) }])),
    phenol: { name: "Phenol", sub: "C₆H₅OH", mol: phenol },
    ether: { name: "Ethoxyethane", sub: "C₂H₅OC₂H₅, ether", mol: ether },
    anisole: { name: "Anisole", sub: "C₆H₅OCH₃, aryl ether", mol: anisole }
  },
  reagents: REAGENTS,
  missions: [
    ["Peela precipitate banao", r => r.ppt === "#e8c500"],
    ["Safed precipitate banao", r => r.ppt === "#ffffff"],
    ["Baingani rang wala test dhoondo", (r, c, x) => c === "phenol" && x === "fecl3"],
    ["3° alcohol ko oxidise karne ki koshish karo aur dekho kya hota hai", (r, c, x) => c === "tbu" && ["pcc", "dichro", "kmno4"].includes(x)],
    ["Ethanol se ether banao", (r, c, x) => c === "etoh" && x === "s413"],
    ["Anisole ko HI se todo", (r, c, x) => c === "anisole" && x === "hi" && r.s === "yes"]
  ]
};

return CHAPTER;
})();
CH.carbonyl = (() => {
// Chapter: NCERT Class 12, Unit 8: Aldehydes, Ketones and Carboxylic Acids

// pre = carbonyl carbon with its groups, written before =N-Z or (OH)...
const CO = {
  hcho: { name: "Methanal", f: "HCHO", sub: "HCHO, aldehyde", a: "H", b: "H", pre: "CH₂", aH: 0, ald: 1, aryl: 0,
    acid: ["HCOOH", "Methanoic acid"], ion: ["HCOO⁻", "Methanoate ion"], alc: ["CH₃OH", "Methanol"], ane: ["CH₄", "Methane"], grig: ["C₂H₅OH", "Ethanol"] },
  etal: { name: "Ethanal", f: "CH₃CHO", sub: "CH₃CHO, aldehyde", a: "CH₃", b: "H", pre: "CH₃CH", aH: 1, ald: 1, aryl: 0,
    acid: ["CH₃COOH", "Ethanoic acid"], ion: ["CH₃COO⁻", "Ethanoate ion"], alc: ["C₂H₅OH", "Ethanol"], ane: ["C₂H₆", "Ethane"], grig: ["(CH₃)₂CHOH", "Propan-2-ol"], methyl: "HCOONa" },
  bzal: { name: "Benzaldehyde", f: "C₆H₅CHO", sub: "C₆H₅CHO, aromatic aldehyde", a: "ring", b: "H", pre: "C₆H₅CH", aH: 0, ald: 1, aryl: 1,
    acid: ["C₆H₅COOH", "Benzoic acid"], ion: ["C₆H₅COO⁻", "Benzoate ion"], alc: ["C₆H₅CH₂OH", "Phenylmethanol (benzyl alcohol)"], ane: ["C₆H₅CH₃", "Toluene"], grig: ["C₆H₅CH(OH)CH₃", "1-Phenylethanol"] },
  prone: { name: "Propanone", f: "CH₃COCH₃", sub: "CH₃COCH₃, ketone", a: "CH₃", b: "CH₃", pre: "(CH₃)₂C", aH: 1, ald: 0, aryl: 0,
    alc: ["(CH₃)₂CHOH", "Propan-2-ol"], ane: ["C₃H₈", "Propane"], grig: ["(CH₃)₃COH", "2-Methylpropan-2-ol"], methyl: "CH₃COONa" },
  acph: { name: "Acetophenone", f: "C₆H₅COCH₃", sub: "C₆H₅COCH₃, aromatic ketone", a: "ring", b: "CH₃", pre: "C₆H₅(CH₃)C", aH: 1, ald: 0, aryl: 1,
    alc: ["C₆H₅CH(OH)CH₃", "1-Phenylethanol"], ane: ["C₆H₅C₂H₅", "Ethylbenzene"], grig: ["C₆H₅(CH₃)₂COH", "2-Phenylpropan-2-ol"], methyl: "C₆H₅COONa" }
};
const AC = {
  meacid: { name: "Ethanoic acid", sub: "CH₃COOH, carboxylic acid", R: "CH₃", n: "ethan", bz: 0 },
  bzacid: { name: "Benzoic acid", sub: "C₆H₅COOH, aromatic acid", R: "C₆H₅", n: "benz", bz: 1 }
};

Object.assign(NAMES, {
  "Ag": "Silver metal (chandi ka aaina)", "Cu₂O": "Copper(I) oxide, laal-bhoora precipitate", "CHI₃": "Triiodomethane (iodoform), peela precipitate",
  "HCOONa": "Sodium methanoate", "CH₃COONa": "Sodium ethanoate", "C₆H₅COONa": "Sodium benzoate", "Na₂CO₃": "Sodium carbonate",
  "Mg(OH)Br": "Magnesium hydroxybromide", "(CH₂)₆N₄": "Hexamethylenetetramine (urotropine)",
  "CH₃CH=CHCHO": "But-2-enal (aldol condensation product)", "CH₃CH(OH)CH₂CHO": "3-Hydroxybutanal (aldol)",
  "(CH₃)₂C=CHCOCH₃": "4-Methylpent-3-en-2-one (mesityl oxide)", "(CH₃)₂C(OH)CH₂COCH₃": "4-Hydroxy-4-methylpentan-2-one (ketol)",
  "C₆H₅C(CH₃)=CHCOC₆H₅": "1,3-Diphenylbut-2-en-1-one", "C₆H₅CH₂OH": "Phenylmethanol (benzyl alcohol)", "CH₃OH": "Methanol",
  "m-NO₂C₆H₄CHO": "3-Nitrobenzaldehyde", "m-NO₂C₆H₄COCH₃": "3-Nitroacetophenone", "m-NO₂C₆H₄COOH": "3-Nitrobenzoic acid",
  "BrCH₂COOH": "2-Bromoethanoic acid", "(CH₃CO)₂O": "Ethanoic anhydride", "(C₆H₅CO)₂O": "Benzoic anhydride",
  "C₆H₆": "Benzene", "C₂H₅OH": "Ethanol", "C₆H₅COOH": "Benzoic acid"
});
const Z = { dnp: ["NNHC₆H₃(NO₂)₂", "2,4-dinitrophenylhydrazone", "NNH–DNP"], oxime: ["NOH", "oxime", "NOH"], hydz: ["NNH₂", "hydrazone", "NNH₂"], phz: ["NNHC₆H₅", "phenylhydrazone", "NNH–Ph"] };
for (const c of Object.values(CO)) {
  for (const [f, n] of Object.values(Z)) NAMES[c.pre + "=" + f] = `${c.name} ${n}`;
  NAMES[c.pre + "(OH)CN"] = `${c.name} cyanohydrin`;
  NAMES[c.pre + "(OH)SO₃Na"] = `${c.name} sodium hydrogensulphite addition product (safed crystal)`;
  if (c.ald) NAMES[c.pre + "(OC₂H₅)₂"] = `${c.name} diethyl acetal`;
  for (const k of ["acid", "ion", "alc", "ane", "grig"]) if (c[k]) NAMES[c[k][0]] = NAMES[c[k][0]] || c[k][1];
}
for (const a of Object.values(AC)) {
  const R = a.R, N = a.bz ? "benzoate" : "ethanoate";
  Object.assign(NAMES, {
    [R + "COONa"]: "Sodium " + N, [R + "COONH₄"]: "Ammonium " + N, [R + "COOC₂H₅"]: "Ethyl " + N + " (ester)",
    [R + "COCl"]: a.bz ? "Benzoyl chloride" : "Ethanoyl chloride", [R + "CONH₂"]: a.bz ? "Benzamide" : "Ethanamide",
    [R + "COOMgBr"]: "Bromomagnesium " + N, [R + "CH₂OH"]: a.bz ? "Phenylmethanol (benzyl alcohol)" : "Ethanol"
  });
}

// ---------- structures ----------
const group = l => l;
const coMol = c => mol(`c:C@1,1 o:O@1,0 a:${group(c.a)}@0,1 b:${c.b}@2,1`, "c=o c-a c-b");
const acMol = a => mol(`c:C@1,1 o:O@1,0 a:${a.bz ? "ring" : "CH₃"}@0,1 b:O@2,1 h:H@3,1`, "c=o c-a c-b b-h");
const edit = (base, atoms, bonds) => {
  const m = structuredClone(base);
  for (const [id, v] of Object.entries(atoms)) {
    if (v === null) { delete m.A[id]; m.B = m.B.filter(x => x[0] !== id && x[1] !== id); }
    else m.A[id] = v;
  }
  for (const [p, q, n] of bonds || []) { m.B = m.B.filter(x => !(x[0] === p && x[1] === q)); if (n) m.B.push([p, q, n]); }
  return m;
};
// C=O becomes C=N-Z
const toCN = (c, z) => edit(coMol(c), { o: [z, 1, 0], w: ["H₂O", 2.6, 0] });
// nucleophile on C, O becomes OH
const addition = (c, nu, o = "OH") => edit(coMol(c), { o: [o, 1, 0], n: [nu, 1, 2] }, [["c", "o", 1], ["c", "n", 1]]);

const NA = "C=O ka π bond tootta hai. Carbon par nucleophile aur oxygen par H judta hai (nucleophilic addition).";
const NAE = "C=O poora tootta hai (O paani ban kar nikalta hai), aur C=N double bond banta hai.";
const OHB = "O–H bond tootta hai.";
const ACYL = "C–OH bond tootta hai, acyl carbon par naya group judta hai.";
const mix = (see, why) => ({ s: "mix", eq: "Ek saaf equation nahi: mixture banta hai", see, why: [].concat(why), bond: "Kai raaste ek saath chalte hain." });
const y = (eq, see, why, after, bond, extra) => yes(eq, see, why, after, { bond, ...extra });
const whyNA = c => c.ald ? "Aldehyde ka carbonyl carbon kam bheed wala aur zyada δ+ hai, isliye ketone se tez react karta hai." : "Do alkyl/aryl group bheed badhate hain aur δ+ charge kam karte hain, isliye ketone aldehyde se dheere react karta hai.";
const notCarbonyl = (what, alt) => () => no([what, "Aldehyde/ketone mein O–H group nahi hai, aur yeh reagent C=O se is tarah react nahi karta."], alt);
const derivative = (key, reagentF, see, extra) => c => {
  const [f, , short] = Z[key];
  return y(`${c.f} + ${reagentF} → ${c.pre}=${f} + H₂O`, see, ["N ka lone pair carbonyl carbon par attack karta hai, phir paani nikalta hai (addition-elimination).", whyNA(c)], toCN(c, short), NAE, extra);
};

const CARB = {
  tollens: c => c.ald ? y(`${c.f} + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → ${c.ion[0]} + 2Ag↓ + 4NH₃ + 2H₂O`, "Test tube ki deewar par chandi ka aaina.", ["Aldehyde aasani se oxidise hota hai: carbonyl carbon par H hai.", "Ag⁺ khud Ag metal mein reduce ho jata hai."], edit(coMol(c), { b: ["O⁻", 2, 1] }), "Aldehyde ka C–H bond tootta hai, C–O⁻ banta hai.", { mirror: 1, cond: "Taaza Tollens reagent, halka garam (water bath)." })
    : no(["Ketone ke carbonyl carbon par H nahi hai.", "Oxidise karne ke liye C–C bond todna padega, jo Tollens jaisa mild oxidiser nahi kar sakta."], "Aldehyde lo. Ketone ke liye iodoform (methyl ketone) ya 2,4-DNP test karo.", "Koi silver mirror nahi."),
  fehling: (c, h) => !c.ald ? no(["Ketone mein carbonyl carbon par H nahi hai.", "Mild oxidiser Cu²⁺ ketone ko oxidise nahi kar sakta."], "Aliphatic aldehyde lo.", "Neela rang waisa hi.")
    : c.aryl ? no(["Aromatic aldehyde mein ring ka resonance C=O ko stable karta hai.", "Fehling jaisa kamzor oxidiser use oxidise nahi kar pata."], "Benzaldehyde Tollens test deta hai, Fehling nahi.", "Neela rang waisa hi.")
    : !h ? wait("Fehling test mein garam karna zaroori hai.") : y(`${c.f} + 2Cu²⁺ + 5OH⁻ → ${c.ion[0]} + Cu₂O↓ + 3H₂O`, "Laal-bhoora precipitate.", ["Aldehyde oxidise hota hai, Cu²⁺ se Cu⁺ banta hai.", "Cu₂O paani mein nahi ghulta."], edit(coMol(c), { b: ["O⁻", 2, 1] }), "C–H bond tootta hai, C–O⁻ banta hai.", { from: "#2f6fd6", to: "#9fc2ee", ppt: "#a0391f" }),
  dnp: derivative("dnp", "H₂NNHC₆H₃(NO₂)₂", "Peela-orange-laal precipitate.", { ppt: "#e8730c" }),
  nh2oh: derivative("oxime", "NH₂OH", "Oxime banta hai."),
  n2h4: derivative("hydz", "NH₂NH₂", "Hydrazone banta hai."),
  phnhnh2: derivative("phz", "C₆H₅NHNH₂", "Phenylhydrazone banta hai."),
  hcn: c => y(`${c.f} + HCN → ${c.pre}(OH)CN`, "Cyanohydrin banta hai.", ["CN⁻ nucleophile hai. Thoda base daalne se CN⁻ zyada milta hai aur reaction tez hoti hai.", whyNA(c)], addition(c, "CN"), NA, { exam: "HCN addition base-catalysed hai. Product mein ek carbon badh jata hai." }),
  nahso3: c => c === CO.acph ? no(["Phenyl aur CH₃ dono milkar carbonyl carbon ke paas bahut bheed karte hain.", "SO₃Na bada group hai, isliye equilibrium reactant ki taraf rehta hai."], "Aldehyde ya propanone lo: safed crystalline addition product milega.")
    : y(`${c.f} + NaHSO₃ → ${c.pre}(OH)SO₃Na`, "Safed crystals.", ["Hydrogensulphite ion carbonyl carbon par judta hai.", whyNA(c)], addition(c, "SO₃Na"), NA, { ppt: "#ffffff", exam: "Dilute acid ya alkali se carbonyl compound wapas milta hai: purification ka tarika." }),
  grig: c => y(`${c.f} + CH₃MgBr + H₂O → ${c.grig[0]} + Mg(OH)Br`, "Alcohol banta hai.", ["CH₃⁻ jaisa carbon carbonyl carbon par attack karta hai.", "Paani daalne par O⁻ ko H milta hai."], addition(c, "CH₃"), NA, { cond: "Pehle dry ether mein Grignard, phir H₂O/H⁺.", exam: "HCHO se 1°, doosre aldehyde se 2°, ketone se 3° alcohol." }),
  acetal: c => c.ald ? y(`${c.f} + 2C₂H₅OH → ${c.pre}(OC₂H₅)₂ + H₂O`, "Acetal banta hai.", ["Dry HCl oxygen ko protonate karke carbon ko aur δ+ banata hai.", "Pehle hemiacetal, phir doosra alcohol judkar acetal."], addition(c, "OC₂H₅", "OC₂H₅"), "C=O ki jagah do C–O single bond bante hain.")
    : no(["Ketone monohydric alcohol ke saath ketal bahut kam banata hai.", "Bheed aur equilibrium dono reactant ki taraf hain."], "Ethylene glycol + dry HCl lo: cyclic ketal banta hai."),
  nabh4: c => y(`${c.f} + 2[H] → ${c.alc[0]}`, "Alcohol banta hai.", ["Hydride (H⁻) carbonyl carbon par judta hai.", c.ald ? "Aldehyde se 1° alcohol." : "Ketone se 2° alcohol."], addition(c, "H"), NA),
  lah: c => CARB.nabh4(c),
  h2: c => y(`${c.f} + H₂ → ${c.alc[0]}`, "Alcohol banta hai.", "Ni ki satah par H₂, C=O mein judta hai.", addition(c, "H"), NA),
  clem: c => y(`${c.f} + 4[H] → ${c.ane[0]} + H₂O`, "Hydrocarbon banta hai.", ["Clemmensen reduction: C=O seedha CH₂ ban jata hai."], edit(coMol(c), { o: null, h1: ["H", 1, 0], h2: ["H", 1, 2] }, [["c", "h1", 1], ["c", "h2", 1]]), "C=O poora tootta hai, do C–H bond bante hain.", { exam: "Acid-sensitive compound ke liye Clemmensen ki jagah Wolff-Kishner." }),
  wk: (c, h) => h ? y(`${c.f} + NH₂NH₂ → ${c.ane[0]} + N₂ + H₂O`, "N₂ ke bubbles aur hydrocarbon.", ["Wolff-Kishner reduction.", "Pehle hydrazone, phir base aur heat se N₂ nikalta hai."], edit(coMol(c), { o: null, h1: ["H", 1, 0], h2: ["H", 1, 2] }, [["c", "h1", 1], ["c", "h2", 1]]), "C=O tootta hai, CH₂ banta hai.", { gas: 1 }) : wait("KOH, ethylene glycol aur heat chahiye."),
  kmno4: (c, h) => {
    const col = { start: "#8e24aa", from: "#8e24aa", to: "#f3f6f8" };
    if (c === CO.hcho) return y("HCHO + 2[O] → CO₂ + H₂O", "Rang udta hai, CO₂.", "Methanal pehle methanoic acid, phir CO₂ tak oxidise hota hai.", mol("p:CO₂@0.7,1 w:H₂O@2.3,1"), "C–H bonds tootte hain.", { ...col, gas: 1 });
    if (c.ald) return y(`${c.f} + [O] → ${c.acid[0]}`, "Purple rang udta hai.", "Aldehyde aasani se carboxylic acid banta hai.", edit(coMol(c), { b: ["OH", 2, 1] }), "C–H bond tootta hai, C–OH banta hai.", col);
    if (!h) return no(["Ketone ke carbonyl carbon par H nahi hai.", "Thande mein C–C bond nahi tootta."], "Garam, tez oxidiser se C–C bond tootta hai.", "Purple rang waisa hi.");
    if (c === CO.acph) return y("C₆H₅COCH₃ + 4[O] → C₆H₅COOH + CO₂ + H₂O", "Benzoic acid.", "Vigorous oxidation mein side chain C–C bond tootta hai; ring bachi rehti hai.", edit(coMol(c), { b: ["OH", 2, 1], p: ["CO₂", 2.5, 0] }), "C–C bond tootta hai.", col);
    return mix("Rang dheere udta hai.", "Ketone ka C–C bond tootta hai aur kam carbon wale acids ka mixture banta hai.");
  },
  iodo: c => c.methyl ? y(`${c.f} + 3I₂ + 4NaOH → CHI₃↓ + ${c.methyl} + 3NaI + 3H₂O`, "Peela precipitate.", ["CH₃CO– group hai.", "CH₃ ke teeno H iodine se badalte hain, phir CI₃ wala hissa CHI₃ ban kar toot jata hai."], edit(coMol(c), { [c.b === "CH₃" ? "b" : "a"]: ["ONa", c.b === "CH₃" ? 2 : 0, 1], chi: ["CHI₃", c.b === "CH₃" ? 3 : -1, 2] }), "C–C bond tootta hai.", { ppt: "#e8c500", exam: c === CO.etal ? "Ethanal akela aldehyde hai jo iodoform deta hai." : "Methyl ketone pehchaanne ka test." })
    : no(["Iodoform ke liye carbonyl carbon se CH₃ juda hona chahiye (CH₃CO–).", `${c.name} mein CH₃CO– group nahi hai.`], "Ethanal, propanone ya acetophenone lo.", "Peela precipitate nahi."),
  aldol: (c, h) => {
    if (!c.aH) return no(["Aldol ke liye alpha carbon par H chahiye.", `${c.name} mein alpha H nahi hai, isliye enolate ion nahi banta.`], "Conc. NaOH lo: Cannizzaro reaction hogi.");
    const after = mol("c:C@1,1 o:O@1,0 a:CH₃@0,1 b:CH@2,1 d:C@3,1 e:O@3,0", "c=o c-a c-b b=d d-e");
    if (c === CO.etal) return h ? y("2CH₃CHO → CH₃CH=CHCHO + H₂O", "But-2-enal.", ["Aldol condensation: pehle aldol, phir garam karne par paani nikalta hai.", "Alpha H acidic hai, base use kheench kar enolate banata hai."], mol("a:CH₃@0,1 b:CH@1,1 c:CH@2,1 d:CHO@3,1", "a-b b=c c-d"), "Alpha C–H tootta hai, naya C–C aur phir C=C banta hai.")
      : y("2CH₃CHO → CH₃CH(OH)CH₂CHO", "3-Hydroxybutanal (aldol).", "Ek molecule ka enolate doosre ke C=O par attack karta hai.", mol("a:CH₃@0,1 b:CH@1,1 o:OH@1,0 c:CH₂@2,1 d:CHO@3,1", "a-b b-o b-c c-d"), "Alpha C–H aur C=O π bond tootte hain, naya C–C bond banta hai.", { exam: "Thande dilute NaOH se aldol; garam karne par aldol condensation product." });
    if (c === CO.prone) return h ? y("2CH₃COCH₃ → (CH₃)₂C=CHCOCH₃ + H₂O", "Mesityl oxide.", "Ketol se paani nikalta hai.", mol("a:(CH₃)₂C@0,1 b:CH@1.4,1 c:COCH₃@2.6,1", "a=b b-c"), "Naya C=C banta hai.")
      : y("2CH₃COCH₃ → (CH₃)₂C(OH)CH₂COCH₃", "Ketol.", ["Ketone ka bhi aldol hota hai, par dheere.", "Base alpha H kheenchta hai."], mol("a:(CH₃)₂C@0,1 o:OH@0,0 b:CH₂@1.4,1 c:COCH₃@2.6,1", "a-o a-b b-c"), "Naya C–C bond banta hai.");
    return h ? y("2C₆H₅COCH₃ → C₆H₅C(CH₃)=CHCOC₆H₅ + H₂O", "Condensation product.", "Alpha CH₃ se enolate banta hai.", mol("a:C₆H₅CCH₃@0,1 b:CH@1.6,1 c:COC₆H₅@3,1", "a=b b-c"), "Naya C=C banta hai.") : mix("Bahut dheere.", "Bade groups ki wajah se thande mein ketol bahut kam banta hai. Heat do.");
  },
  canniz: c => !c.aH && c.ald ? y(c === CO.hcho ? "2HCHO + NaOH → CH₃OH + HCOONa" : "2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa", "Ek molecule alcohol, doosra acid ka salt.", ["Cannizzaro reaction: alpha H nahi hai.", "Hydride ek molecule se doosre par jata hai: ek oxidise, ek reduce (disproportionation)."], c === CO.hcho ? mol("a:CH₃OH@0.7,1 b:HCOONa@2.5,1") : mol("a:C₆H₅CH₂OH@0.5,1 b:C₆H₅COONa@2.7,1"), "Ek ka C–H bond tootta hai, doosre par C–H banta hai.", { cond: "Conc. (50%) NaOH, heat.", exam: "Alpha H wale aldehyde Cannizzaro nahi, aldol dete hain." })
    : c.ald ? mix("Aldol aur resin jaisa mixture.", "Alpha H hai, isliye Cannizzaro ki jagah aldol type reactions hote hain.")
    : no(["Cannizzaro ke liye aldehyde chahiye jisse hydride transfer ho sake.", "Ketone ke carbonyl carbon par H hi nahi hai."], "HCHO ya benzaldehyde lo."),
  na: notCarbonyl("Na se H₂ nikalne ke liye O–H jaisa acidic H chahiye.", "Alcohol ya carboxylic acid lo."),
  nahco3: notCarbonyl("CO₂ nikalne ke liye carbonic acid se strong acid chahiye.", "Carboxylic acid lo."),
  ester: c => CARB.acetal(c),
  pcl5: () => mix("Dheere reaction.", "PCl₅ carbonyl oxygen ko do Cl se badal sakta hai (gem-dichloride). NCERT is unit mein iski equation nahi deta."),
  socl2: () => no(["SOCl₂ –OH group ko Cl se badalta hai.", "Aldehyde aur ketone mein –OH group nahi hai."], "Alcohol ya carboxylic acid lo."),
  nh3: c => c === CO.hcho ? y("6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O", "Urotropine (safed solid).", "Methanal ammonia ke saath ring jaisa pinjra banata hai.", mol("a:(CH₂)₆N₄@1.5,1"), NAE) : mix("Imine, jo aasani se toot jata hai.", ["NH₃ addition-elimination se imine banta hai (>C=NH).", "Simple imine unstable hota hai aur aage react karta hai."]),
  p2o5: notCarbonyl("Anhydride banane ke liye do –COOH group chahiye.", "Carboxylic acid lo."),
  soda: notCarbonyl("Decarboxylation ke liye –COOH ya uska salt chahiye.", "Carboxylic acid lo."),
  hvz: c => c.aH ? mix("Br₂ ka rang udta hai.", "Alpha H bromine se badalte hain, kitne badlenge yeh condition par hai. HVZ naam sirf carboxylic acid wali reaction ka hai.") : no(["Alpha halogenation ke liye alpha H chahiye.", `${c.name} mein alpha H nahi hai.`], "Alpha H wala carboxylic acid lo (HVZ)."),
  hno3: c => c.aryl ? y(`${c.f} + HNO₃ → m-NO₂C₆H₄${c === CO.bzal ? "CHO" : "COCH₃"} + H₂O`, "Meta-nitro product.", ["C=O ring se electron kheenchta hai: deactivating aur meta-directing.", "Electrophile NO₂⁺ meta jagah par judta hai."], edit(coMol(c), { n: ["NO₂", -.7, 2] }, [["a", "n", 1]]), "Ring ka meta C–H tootta hai.", { cond: "Conc. HNO₃ + conc. H₂SO₄, 273–283 K.", exam: "Aldehyde group oxidise bhi ho sakta hai, isliye temperature kam rakhte hain." }) : mix("Oxidation.", "Conc. HNO₃ aliphatic carbonyl compound ko oxidise karta hai.")
};

// ---------- carboxylic acids ----------
const salt = (a, label) => edit(acMol(a), { h: [label, 3, 1] });
const acyl = (a, label) => edit(acMol(a), { h: null, b: [label, 2, 1] });
const noCarbonylAdd = () => no(["Carboxylic acid mein –OH ka lone pair C=O ke saath resonance karta hai.", "Isliye carbonyl carbon kam δ+ hai aur >C=O wale test nahi deta."], "Aldehyde ya ketone lo.");
const salty = (a, eq, see, why, label, extra) => y(eq, see, why, salt(a, label), OHB, extra);
const ACID = {
  tollens: () => no(["Carboxylic acid pehle hi oxidised stage par hai.", "Is mein carbonyl carbon par aldehyde wala H nahi hai."], "Aldehyde lo. (Methanoic acid exception hai: usme H hota hai.)", "Koi silver mirror nahi."),
  fehling: () => no(["Carboxylic acid aage mild oxidiser se oxidise nahi hota.", "Aldehyde wala C–H group nahi hai."], "Aliphatic aldehyde lo.", "Neela rang waisa hi."),
  dnp: noCarbonylAdd, nh2oh: noCarbonylAdd, n2h4: noCarbonylAdd, phnhnh2: noCarbonylAdd, hcn: noCarbonylAdd, nahso3: noCarbonylAdd, acetal: noCarbonylAdd, aldol: a => ACID.naoh(a), canniz: a => ACID.naoh(a),
  grig: a => y(`${a.R}COOH + CH₃MgBr → CH₄ + ${a.R}COOMgBr`, "Methane ke bubbles.", ["Acid ka H bahut acidic hai.", "Grignard pehle acid-base reaction karta hai, C=O par attack nahi."], salt(a, "MgBr"), OHB, { gas: 1 }),
  naoh: a => salty(a, `${a.R}COOH + NaOH → ${a.R}COONa + H₂O`, "Salt aur paani.", ["Neutralisation.", "Carboxylate ion do barabar resonance structures se stable hai."], "Na"),
  na: a => salty(a, `2${a.R}COOH + 2Na → 2${a.R}COONa + H₂`, "H₂ ke bubbles.", "Acid ka O–H H⁺ deta hai.", "Na", { gas: 1 }),
  nahco3: a => salty(a, `${a.R}COOH + NaHCO₃ → ${a.R}COONa + H₂O + CO₂`, "CO₂ ke tez bubbles (effervescence).", ["Carboxylic acid carbonic acid se strong hai.", "Carboxylate ion resonance se stable hai."], "Na", { gas: 1, exam: "Phenol aur alcohol se carboxylic acid pehchaanne ka sabse aasan test." }),
  nabh4: () => no(["NaBH₄ mild reducing agent hai.", "Acid ka carbonyl carbon resonance ki wajah se kam δ+ hai, aur NaBH₄ pehle acidic H se hi uljhta hai."], "LiAlH₄ ya B₂H₆ lo: 1° alcohol banega."),
  lah: a => y(`${a.R}COOH + 4[H] → ${a.R}CH₂OH + H₂O`, "1° alcohol.", "LiAlH₄ strong hydride donor hai.", edit(acMol(a), { o: null, h1: ["H", 1, 0] }, [["c", "h1", 1]]), "C=O tootta hai, CH₂OH banta hai.", { cond: "Dry ether, phir H₃O⁺." }),
  h2: () => no(["Acid ka C=O resonance se stable hai.", "Normal Ni catalyst par hydrogenation nahi hota."], "LiAlH₄ ya B₂H₆ lo."),
  clem: () => no(["Clemmensen aldehyde aur ketone ke C=O ke liye hai.", "–COOH ka carbonyl is se reduce nahi hota."], "Aldehyde ya ketone lo."),
  wk: () => no(["Basic condition mein acid carboxylate ion ban jata hai.", "Carboxylate par hydrazine attack nahi karta."], "Aldehyde ya ketone lo."),
  kmno4: () => no(["–COOH pehle hi oxidation ki oonchi stage par hai.", "Normal condition mein acid aur benzene ring dono KMnO₄ se nahi tootte."], "Aldehyde ya 1° alcohol lo: acid banega.", "Purple rang waisa hi."),
  iodo: () => no(["–COCH₃ jaisa dikhne ke bawajood –COOH wala CH₃ iodoform nahi deta.", "Base mein turant carboxylate ban jata hai, jiske alpha H bahut kam acidic hain."], "Methyl ketone lo.", "Peela precipitate nahi."),
  ester: (a, h) => h ? y(`${a.R}COOH + C₂H₅OH → ${a.R}COOC₂H₅ + H₂O`, "Phal jaisi gandh wala ester.", ["Fischer esterification: H⁺ carbonyl oxygen ko protonate karta hai.", "Alcohol attack karta hai aur paani nikalta hai."], acyl(a, "OC₂H₅"), ACYL, { exam: "Reversible hai. Acid ka OH aur alcohol ka H paani banate hain." }) : wait("Conc. H₂SO₄ ke saath heat chahiye."),
  pcl5: a => y(`${a.R}COOH + PCl₅ → ${a.R}COCl + POCl₃ + HCl`, "HCl ke dhuen.", "–OH ki jagah Cl.", acyl(a, "Cl"), ACYL, { gas: 1 }),
  socl2: a => y(`${a.R}COOH + SOCl₂ → ${a.R}COCl + SO₂ + HCl`, "Do gas nikalti hain.", ["–OH ki jagah Cl.", "Side products gas hain, isliye SOCl₂ best hai."], acyl(a, "Cl"), ACYL, { gas: 1 }),
  nh3: (a, h) => h ? y(`${a.R}COOH + NH₃ → ${a.R}CONH₂ + H₂O`, "Amide banta hai.", "Pehle ammonium salt, phir tez garam karne par paani nikalta hai.", acyl(a, "NH₂"), ACYL, { cond: "Ammonia, high temperature." })
    : y(`${a.R}COOH + NH₃ → ${a.R}COONH₄`, "Ammonium salt.", "Room temperature par sirf acid-base reaction.", salt(a, "NH₄"), OHB, { cond: "Room temperature. Garam karne par amide." }),
  p2o5: (a, h) => h ? y(`2${a.R}COOH → (${a.R}CO)₂O + H₂O`, "Anhydride.", "Do acid molecules se ek paani nikalta hai.", mol(`a:${a.R}CO@0.5,1 o:O@1.7,1 b:CO${a.R}@2.9,1`, "a-o o-b"), "Ek ka O–H aur doosre ka C–OH tootta hai.") : wait("P₂O₅ ke saath garam karo."),
  soda: (a, h) => h ? y(`${a.R}COOH + 2NaOH → ${a.bz ? "C₆H₆" : "CH₄"} + Na₂CO₃ + H₂O`, a.bz ? "Benzene." : "Methane gas.", ["Decarboxylation: CO₂ nikal jata hai.", "Sodalime = NaOH + CaO."], edit(acMol(a), { o: null, c: ["Na₂CO₃", 2.3, 1], b: null, h: ["H", 1, 1] }, [["a", "h", 1]]), "Ring/CH₃ aur –COOH ke beech C–C bond tootta hai.", { gas: !a.bz, exam: "Product mein ek carbon kam." }) : wait("Sodalime ke saath tez garam karo."),
  hvz: a => a.bz ? no(["HVZ ke liye alpha carbon par H chahiye.", "Benzoic acid mein –COOH seedha ring se juda hai; alpha H nahi."], "Ethanoic ya propanoic acid lo.")
    : y("CH₃COOH + Br₂ → BrCH₂COOH + HBr", "Alpha-bromo acid.", ["Hell-Volhard-Zelinsky reaction.", "Red P se PBr₃ banta hai jo acyl bromide ke raaste alpha bromination karata hai."], edit(acMol(a), { a: ["CH₂Br", 0, 1] }), "Alpha C–H tootta hai, C–Br banta hai.", { cond: "Br₂ aur thoda red phosphorus, phir H₂O.", exam: "Sirf alpha carbon par halogen." }),
  hno3: a => a.bz ? y("C₆H₅COOH + HNO₃ → m-NO₂C₆H₄COOH + H₂O", "Meta-nitrobenzoic acid.", ["–COOH meta-directing aur deactivating hai.", "NO₂⁺ meta jagah judta hai."], edit(acMol(a), { n: ["NO₂", -.7, 2] }, [["a", "n", 1]]), "Ring ka meta C–H tootta hai.", { cond: "Conc. HNO₃ + conc. H₂SO₄.", exam: "Benzoic acid Friedel-Crafts nahi deta." })
    : no(["Ethanoic acid mein aromatic ring nahi hai.", "Oxidation ke liye bhi yeh bahut resistant hai."], "Benzoic acid lo.")
};

const G1 = "Pehchaan ke test", G2 = "Addition (C=O par)", G3 = "Reduction aur oxidation", G4 = "Base, acid aur doosre";
const R = (id, g, n, need, cond) => ({ id, g, n, need, cond, run: (cid, hot) => CO[cid] ? CARB[id](CO[cid], hot) : ACID[id](AC[cid], hot) });
const CHAPTER = {
  id: "carbonyl", title: "Aldehydes, Ketones aur Carboxylic Acids", ncert: "Class 12, Unit 8",
  intro: "C=O wale compounds: kaun silver mirror dega, kaun CO₂ nikalega, aur kyun?",
  compounds: { ...Object.fromEntries(Object.entries(CO).map(([id, c]) => [id, { name: c.name, sub: c.sub, mol: coMol(c) }])),
    ...Object.fromEntries(Object.entries(AC).map(([id, a]) => [id, { name: a.name, sub: a.sub, mol: acMol(a) }])) },
  reagents: [
    R("tollens", G1, "Tollens reagent", "Compound aur ammoniacal AgNO₃.", "Halka garam."),
    R("fehling", G1, "Fehling solution", "Compound, Fehling A (CuSO₄) aur B (Rochelle salt + NaOH).", "Garam."),
    R("dnp", G1, "2,4-DNP", "Compound aur 2,4-dinitrophenylhydrazine.", "Halka acidic medium."),
    R("iodo", G1, "I₂ + NaOH", "Compound, I₂ aur NaOH.", "Halka garam."),
    R("nahco3", G1, "NaHCO₃", "Compound aur NaHCO₃ solution.", "Room temperature."),
    R("hcn", G2, "HCN (base catalyst)", "Compound, HCN aur thoda base. HCN bahut zehrila hai.", "Basic medium."),
    R("nahso3", G2, "NaHSO₃", "Compound aur saturated sodium hydrogensulphite.", "Room temperature."),
    R("grig", G2, "CH₃MgBr, phir H₂O", "Compound, Grignard reagent, baad mein paani.", "Dry ether."),
    R("acetal", G2, "C₂H₅OH + dry HCl", "Compound, do equivalent ethanol, dry HCl gas.", "Bina paani."),
    R("nh3", G2, "NH₃", "Compound aur ammonia.", "Room temperature."),
    R("nh2oh", G2, "NH₂OH", "Compound aur hydroxylamine.", "pH lagbhag 4–5."),
    R("n2h4", G2, "NH₂NH₂", "Compound aur hydrazine.", "Halka acidic medium."),
    R("phnhnh2", G2, "C₆H₅NHNH₂", "Compound aur phenylhydrazine.", "Halka acidic medium."),
    R("nabh4", G3, "NaBH₄", "Compound aur NaBH₄.", "Methanol ya ethanol mein."),
    R("lah", G3, "LiAlH₄", "Compound aur LiAlH₄.", "Dry ether, phir H₃O⁺."),
    R("h2", G3, "H₂ + Ni", "Compound, H₂ gas aur Ni.", "Ni catalyst."),
    R("clem", G3, "Zn–Hg + HCl", "Compound, zinc amalgam aur conc. HCl.", "Heat."),
    R("wk", G3, "NH₂NH₂, KOH", "Compound, hydrazine, KOH, ethylene glycol.", "Heat."),
    R("kmno4", G3, "KMnO₄", "Compound aur KMnO₄.", "Acidic ya alkaline, zarurat par heat."),
    R("aldol", G4, "Dilute NaOH", "Compound aur dilute NaOH.", "Thanda: aldol. Garam: condensation."),
    R("canniz", G4, "Conc. NaOH", "Compound aur 50% NaOH.", "Heat."),
    R("na", G4, "Na", "Compound aur sodium.", "Room temperature, bina paani."),
    R("ester", G4, "C₂H₅OH + H₂SO₄", "Compound, ethanol aur conc. H₂SO₄.", "Heat."),
    R("pcl5", G4, "PCl₅", "Compound aur PCl₅.", "Bina paani."),
    R("socl2", G4, "SOCl₂", "Compound aur thionyl chloride.", "Reflux."),
    R("p2o5", G4, "P₂O₅", "Compound aur P₂O₅.", "Heat."),
    R("soda", G4, "Sodalime", "Compound, NaOH aur CaO (3 : 1).", "Tez heat."),
    R("hvz", G4, "Br₂ + red P", "Compound, Br₂ aur red phosphorus.", "Phir paani."),
    R("hno3", G4, "Conc. HNO₃ + H₂SO₄", "Compound aur nitrating mixture.", "Temperature control ke saath.")
  ],
  missions: [
    ["Silver mirror banao", r => r.mirror],
    ["Laal-bhoora precipitate banao", r => r.ppt === "#a0391f"],
    ["CO₂ nikalne wala combination dhoondo (NaHCO₃)", (r, c, x) => x === "nahco3" && r.s === "yes"],
    ["Cannizzaro reaction dhoondo", (r, c, x) => x === "canniz" && r.s === "yes" && (c === "hcho" || c === "bzal")],
    ["Ketone se Tollens test karke dekho", (r, c, x) => c === "prone" && x === "tollens"],
    ["Benzoic acid se benzene banao", (r, c, x) => c === "bzacid" && x === "soda" && r.s === "yes"]
  ]
};

return CHAPTER;
})();
CH.amines = (() => {
// Chapter: NCERT Class 12, Unit 9: Amines
const AM = {
  et1: { name: "Ethanamine", sub: "C₂H₅NH₂, 1° amine", f: "C₂H₅NH₂", deg: 1 },
  et2: { name: "N-Ethylethanamine", sub: "(C₂H₅)₂NH, 2° amine", f: "(C₂H₅)₂NH", deg: 2 },
  et3: { name: "N,N-Diethylethanamine", sub: "(C₂H₅)₃N, 3° amine", f: "(C₂H₅)₃N", deg: 3 },
  ani: { name: "Aniline", sub: "C₆H₅NH₂, aromatic amine", f: "C₆H₅NH₂", deg: 1, ar: 1 },
  diaz: { name: "Benzenediazonium chloride", sub: "C₆H₅N₂⁺Cl⁻, diazonium salt", f: "C₆H₅N₂Cl" }
};

Object.assign(NAMES, {
  "C₂H₅NH₃Cl": "Ethylammonium chloride", "(C₂H₅)₂NH₂Cl": "Diethylammonium chloride", "(C₂H₅)₃NHCl": "Triethylammonium chloride", "C₆H₅NH₃Cl": "Anilinium chloride",
  "C₂H₅NHCH₃": "N-Methylethanamine", "(C₂H₅)₂NCH₃": "N-Ethyl-N-methylethanamine", "(C₂H₅)₃NCH₃I": "Triethylmethylammonium iodide (quaternary salt)", "C₆H₅NHCH₃": "N-Methylaniline",
  "C₂H₅NHCOCH₃": "N-Ethylethanamide", "(C₂H₅)₂NCOCH₃": "N,N-Diethylethanamide", "C₆H₅NHCOCH₃": "N-Phenylethanamide (acetanilide)",
  "C₂H₅NHCOC₆H₅": "N-Ethylbenzamide", "(C₂H₅)₂NCOC₆H₅": "N,N-Diethylbenzamide", "C₆H₅NHCOC₆H₅": "N-Phenylbenzamide (benzanilide)", "CH₃COOH": "Ethanoic acid",
  "C₂H₅NH₃OOCCH₃": "Ethylammonium ethanoate", "(C₂H₅)₂NH₂OOCCH₃": "Diethylammonium ethanoate", "(C₂H₅)₃NHOOCCH₃": "Triethylammonium ethanoate", "C₆H₅NH₃OOCCH₃": "Anilinium ethanoate",
  "C₆H₅SO₂NHC₂H₅": "N-Ethylbenzenesulphonamide (alkali mein ghulta hai)", "C₆H₅SO₂N(C₂H₅)₂": "N,N-Diethylbenzenesulphonamide (alkali mein nahi ghulta)", "C₆H₅SO₂NHC₆H₅": "N-Phenylbenzenesulphonamide",
  "C₂H₅NC": "Ethyl isocyanide (bahut buri gandh)", "C₆H₅NC": "Phenyl isocyanide (bahut buri gandh)",
  "C₂H₅OH": "Ethanol", "(C₂H₅)₂NNO": "N-Nitrosodiethylamine (peela tel jaisa)", "(C₂H₅)₃NHNO₂": "Triethylammonium nitrite",
  "C₆H₅N₂Cl": "Benzenediazonium chloride", "C₆H₂Br₃NH₂": "2,4,6-Tribromoaniline, safed precipitate",
  "C₆H₅NH₃HSO₄": "Anilinium hydrogensulphate", "H₂NC₆H₄SO₃H": "4-Aminobenzenesulphonic acid (sulphanilic acid)",
  "C₆H₅Cl": "Chlorobenzene", "C₆H₅Br": "Bromobenzene", "C₆H₅CN": "Benzonitrile (cyanobenzene)", "C₆H₅I": "Iodobenzene", "C₆H₅F": "Fluorobenzene", "BF₃": "Boron trifluoride", "C₆H₆": "Benzene",
  "CH₃CHO": "Ethanal", "C₆H₅OH": "Phenol", "C₆H₅N₂C₆H₄OH": "4-Hydroxyazobenzene (orange rang ka dye)", "C₆H₅N₂C₆H₄NH₂": "4-Aminoazobenzene (peela dye)"
});

const alk = { et1: "a:C₂H₅@0,1 n:N@1,1 h:H@2,1 k:H@1,2", et2: "a:C₂H₅@0,1 n:N@1,1 h:H@2,1 k:C₂H₅@1,2", et3: "a:C₂H₅@0,1 n:N@1,1 h:C₂H₅@2,1 k:C₂H₅@1,2" };
const amMol = id => id === "ani" ? mol("a:ring@0,1 n:N@1.2,1 h:H@2.2,1 k:H@1.2,2", "a-n n-h n-k")
  : id === "diaz" ? mol("a:ring@0,1 n:N⁺@1.2,1 m:N@2.2,1 x:Cl⁻@3.3,1", "a-n n#m")
  : mol(alk[id], "a-n n-h n-k");
// N-H (or the lone pair side) gets a new group
const onN = (id, label, extra = {}) => {
  const m = amMol(id), c = AM[id];
  if (c.deg < 3) m.A.h = [label, 2, 1]; else { m.A.g = [label, 1, 0]; m.B.push(["n", "g", 1]); }
  Object.assign(m.A, extra);
  return m;
};
const salt = (id, anion) => { const m = amMol(id); m.A.n = ["N⁺", ...m.A.n.slice(1)]; m.A.g = ["H", 1, 0]; m.B.push(["n", "g", 1]); m.A.x = [anion, 3.1, 1]; return m; };
const arMol = (...subs) => {
  const m = amMol("ani"), where = { p: [-1.2, 1], o: [.5, -.2], o2: [.5, 2.2] };
  for (const [pos, l] of subs) { m.A[pos] = [l, ...where[pos]]; m.B.push(["a", pos, 1]); }
  return m;
};
const isocyanide = id => { const m = amMol(id); delete m.A.h; delete m.A.k; m.B = [["a", "n", 1], ["n", "c", 3]]; m.A.c = ["C", 2.2, 1]; return m; };
const repl = label => mol(`a:ring@0,1 g:${label}@1.2,1 p:N₂@2.6,0`, "a-g");

const NB = "N ke lone pair se naya bond banta hai.";
const NH = "N–H bond tootta hai, N par naya group judta hai.";
const EAS = "Ring ka C–H bond tootta hai, naya group judta hai (electrophilic substitution).";
const DZ = "C–N bond tootta hai, N₂ gas nikalti hai aur ring par naya group judta hai.";
const y = (eq, see, why, after, bond, extra) => yes(eq, see, why, after, { bond, ...extra });
const mix = (see, why) => ({ s: "mix", eq: "Ek saaf equation nahi: mixture banta hai", see, why: [].concat(why), bond: "Kai raaste ek saath chalte hain." });
const needDz = () => no(["Yeh reaction diazonium group (–N₂⁺) ko hatane ya use karne wali hai.", "Is amine mein diazonium group nahi hai."], "Pehle aniline ko NaNO₂ + HCl (273–278 K) se diazonium salt banao, phir yeh reagent daalo.");
const no3 = (why) => () => no(["3° amine mein N par koi H nahi hai.", why], "1° ya 2° amine lo.");

const AMINE = {
  hcl: id => y(`${AM[id].f} + HCl → ${{ et1: "C₂H₅NH₃Cl", et2: "(C₂H₅)₂NH₂Cl", et3: "(C₂H₅)₃NHCl", ani: "C₆H₅NH₃Cl" }[id]}`, "Paani mein ghulne wala salt.", ["Amine base hai: N ka lone pair H⁺ le leta hai.", id === "ani" ? "Aniline kamzor base hai (lone pair ring mein delocalised), phir bhi HCl se salt banata hai." : "Alkyl group +I effect se N par electron badhate hain."], salt(id, "Cl⁻"), NB, { exam: "NaOH daalne par amine wapas mil jata hai: separation ka tarika." }),
  acoh: id => y(`${AM[id].f} + CH₃COOH → ${{ et1: "C₂H₅NH₃OOCCH₃", et2: "(C₂H₅)₂NH₂OOCCH₃", et3: "(C₂H₅)₃NHOOCCH₃", ani: "C₆H₅NH₃OOCCH₃" }[id]}`, "Salt.", "Room temperature par acid-base reaction hoti hai, amide nahi.", salt(id, "CH₃COO⁻"), NB),
  mei: id => id === "et3" ? y("(C₂H₅)₃N + CH₃I → (C₂H₅)₃NCH₃I", "Quaternary ammonium salt.", ["N ka lone pair CH₃ par SN2 attack karta hai.", "Ab N par positive charge hai."], onN(id, "CH₃", { x: ["I⁻", 3, 1] }), NB)
    : y(`${AM[id].f} + CH₃I → ${{ et1: "C₂H₅NHCH₃", et2: "(C₂H₅)₂NCH₃", ani: "C₆H₅NHCH₃" }[id]} + HI`, "N-alkyl amine.", ["Amine nucleophile hai, alkyl halide par SN2 attack karta hai."], onN(id, "CH₃", { x: ["HI", 3.2, 2] }), NH, { exam: "Alkylation aage badhta rehta hai: 2°, 3° aur quaternary salt tak. HI doosre amine se salt banata hai." }),
  accl: id => AM[id].deg === 3 ? no3("Acylation mein N–H ka H nikalna zaroori hai.")()
    : y(`${AM[id].f} + CH₃COCl → ${{ et1: "C₂H₅NHCOCH₃", et2: "(C₂H₅)₂NCOCH₃", ani: "C₆H₅NHCOCH₃" }[id]} + HCl`, "Amide banta hai.", ["Acylation: N–H ka H, acetyl group se badal jata hai.", "Pyridine HCl ko hata kar reaction aage badhata hai."], onN(id, "COCH₃", { x: ["HCl", 3.3, 2] }), NH),
  ac2o: id => AM[id].deg === 3 ? no3("Acylation mein N–H ka H nikalna zaroori hai.")()
    : y(`${AM[id].f} + (CH₃CO)₂O → ${{ et1: "C₂H₅NHCOCH₃", et2: "(C₂H₅)₂NCOCH₃", ani: "C₆H₅NHCOCH₃" }[id]} + CH₃COOH`, "Amide.", "Acetylation.", onN(id, "COCH₃"), NH, { exam: "Aniline ko pehle acetylate karke –NH₂ ki activating power kam karte hain." }),
  bzcl: id => AM[id].deg === 3 ? no3("Benzoylation mein bhi N–H chahiye.")()
    : y(`${AM[id].f} + C₆H₅COCl → ${{ et1: "C₂H₅NHCOC₆H₅", et2: "(C₂H₅)₂NCOC₆H₅", ani: "C₆H₅NHCOC₆H₅" }[id]} + HCl`, "Benzamide derivative.", "Benzoylation.", onN(id, "COC₆H₅"), NH),
  hins: id => id === "et3" ? no3("Sulphonamide banane ke liye N–H chahiye.")()
    : y(`${AM[id].f} + C₆H₅SO₂Cl → ${{ et1: "C₆H₅SO₂NHC₂H₅", et2: "C₆H₅SO₂N(C₂H₅)₂", ani: "C₆H₅SO₂NHC₆H₅" }[id]} + HCl`, AM[id].deg === 1 ? "Product alkali mein ghul jata hai." : "Product alkali mein nahi ghulta.", ["Hinsberg test.", AM[id].deg === 1 ? "Sulphonamide ke N par bacha H acidic hai, isliye alkali mein ghulta hai." : "N par koi H nahi bacha, isliye acidic nahi aur alkali mein nahi ghulta."], onN(id, "SO₂C₆H₅"), NH, { exam: "1°: alkali soluble. 2°: insoluble. 3°: reaction hi nahi." }),
  carbyl: (id, h) => AM[id].deg !== 1 ? no(["Carbylamine test ke liye N par do H chahiye.", `${AM[id].deg}° amine mein do H nahi hain, isliye isocyanide nahi ban sakta.`], "1° amine lo.", "Koi buri gandh nahi.")
    : !h ? wait("Ethanolic KOH ke saath garam karna padta hai.")
    : y(`${AM[id].f} + CHCl₃ + 3KOH → ${id === "ani" ? "C₆H₅NC" : "C₂H₅NC"} + 3KCl + 3H₂O`, "Bahut buri gandh (isocyanide).", ["Carbylamine reaction.", "CHCl₃ + KOH se :CCl₂ banta hai jo N par attack karta hai."], isocyanide(id), "Do N–H tootte hain, N≡C banta hai.", { exam: "Sirf 1° amine (aliphatic aur aromatic dono)." }),
  hno2: id => id === "et1" ? y("C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O", "N₂ ke tez bubbles.", ["Aliphatic diazonium salt bahut unstable hai.", "Turant N₂ nikal kar alcohol banta hai."], mol("a:C₂H₅@0,1 o:OH@1,1 p:N₂@2.6,0", "a-o"), "C–N bond tootta hai, C–OH banta hai.", { gas: 1, exam: "N₂ ki maatra se amino acids ka estimation." })
    : id === "ani" ? y("C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂Cl + NaCl + 2H₂O", "Diazonium salt ka solution.", ["Diazotisation.", "Aromatic diazonium ion resonance se thodi der stable rehta hai."], amMol("diaz"), "N–H bonds tootte hain, N≡N banta hai.", { cond: "273–278 K (barf). Isse upar phenol ban jata hai.", exam: "Temperature 273–278 K sabse important." })
    : id === "et2" ? y("(C₂H₅)₂NH + HNO₂ → (C₂H₅)₂NNO + H₂O", "Peela tel jaisa nitrosamine.", "2° amine N-nitroso compound deta hai, N₂ nahi.", onN(id, "NO"), NH)
    : y("(C₂H₅)₃N + HNO₂ → (C₂H₅)₃NHNO₂", "Salt, koi gas nahi.", "3° amine ke N par H nahi, sirf salt banta hai.", salt(id, "NO₂⁻"), NB),
  br2: id => id === "ani" ? y("C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ + 3HBr", "Safed precipitate.", ["–NH₂ ring ko bahut activate karta hai.", "Do ortho aur ek para jagah Br lagta hai."], arMol(["o", "Br"], ["o2", "Br"], ["p", "Br"]), EAS, { ppt: "#ffffff", from: "#d9822b", to: "#eef3f4", exam: "Sirf ek Br chahiye to pehle acetylation karo." })
    : no(["Aliphatic amine mein aromatic ring ya C=C nahi hai.", "Br₂ water ke paas substitution ki jagah nahi."], "Aniline lo: safed precipitate."),
  hno3: id => id === "ani" ? mix("Kaala tar jaisa oxidation product, saath mein nitro compounds.", ["Direct nitration mein aniline oxidise ho jata hai.", "Strong acid mein anilinium ion banta hai jo meta-directing hai, isliye meta product bhi kaafi."]) : mix("Salt aur oxidation.", "Amine pehle acid se salt banata hai; aage oxidation ho sakta hai."),
  h2so4: (id, h) => id === "ani" ? (h ? y("C₆H₅NH₂ + H₂SO₄ → H₂NC₆H₄SO₃H + H₂O", "Sulphanilic acid.", ["Pehle anilinium hydrogensulphate.", "453–473 K par rearrange hokar para-sulphonic acid."], arMol(["p", "SO₃H"]), EAS, { cond: "453–473 K." }) : y("C₆H₅NH₂ + H₂SO₄ → C₆H₅NH₃HSO₄", "Safed salt.", "Thande mein sirf acid-base reaction.", salt(id, "HSO₄⁻"), NB)) : mix("Salt banta hai.", "Aliphatic amine H₂SO₄ se ammonium sulphate type salt banata hai."),
  fc: id => id === "ani" ? no(["AlCl₃ Lewis acid hai aur aniline base.", "N, AlCl₃ se salt banata hai aur us par positive charge aa jata hai.", "Yeh group ring ko bahut deactivate karta hai."], "Pehle acetylation karke –NH₂ ko protect karo.")
    : no(["Friedel-Crafts aromatic ring par hota hai.", "Is amine mein ring nahi, aur N AlCl₃ ko pakad leta hai."], "Benzene lo."),
  naoh: () => no(["Amine khud base hai.", "NaOH bhi base hai, do bases ke beech koi acid-base reaction nahi."], "HCl lo: salt banega."),
  h2o: () => no(["Amine paani se H⁺ lekar thoda ionise hota hai (equilibrium), solution basic ho jata hai.", "Koi naya stable compound alag nahi kiya ja sakta."], "Acid daalo: pakka salt banega.", "Solution thoda basic (laal litmus neela)."),
  cucl: needDz, cubr: needDz, cucn: needDz, cu: needDz, ki: needDz, hbf4: needDz, h3po2: needDz, etoh: needDz, phoh: needDz, aniline: needDz
};

const sand = (X, eq, see, why, extra) => y(eq, see, why, repl(X), DZ, { gas: 1, ...extra });
const dzNo = () => no(["Diazonium salt mein N par koi H nahi aur lone pair bhi bandha hua hai.", "Isliye woh amine jaisa base ya nucleophile nahi raha."], "Diazonium salt ke liye Sandmeyer, KI, H₃PO₂ ya coupling reagents try karo.");
const DIAZ = {
  hcl: dzNo, acoh: dzNo, mei: dzNo, accl: dzNo, ac2o: dzNo, bzcl: dzNo, hins: dzNo, carbyl: dzNo, hno2: dzNo, fc: dzNo,
  br2: () => mix("Br ring par ya N₂ ki jagah.", "NCERT is combination ki equation nahi deta. Saaf bromobenzene ke liye CuBr/HBr lo."),
  hno3: dzNo, h2so4: () => mix("Anion badal sakta hai.", "Garam karne par diazonium salt toot kar phenol jaisa mixture deta hai."),
  naoh: () => mix("Rang badalta hai.", "Alkali mein diazonium ion diazotate banata hai. Coupling ke liye halka alkaline medium chahiye."),
  h2o: (id, h) => h ? sand("OH", "C₆H₅N₂Cl + H₂O → C₆H₅OH + N₂ + HCl", "N₂ ke bubbles, phenol.", "283 K se upar diazonium salt hydrolyse ho jata hai.", { cond: "283 K se upar garam." }) : wait("Barf-jaise temperature par salt stable hai. Garam karo."),
  cucl: () => sand("Cl", "C₆H₅N₂Cl → C₆H₅Cl + N₂", "Chlorobenzene, N₂ gas.", "Sandmeyer reaction: Cu(I) ki madad se Cl judta hai.", { exam: "Cu₂Cl₂/HCl: Sandmeyer. Cu powder/HCl: Gattermann. Sandmeyer ki yield behtar." }),
  cubr: () => sand("Br", "C₆H₅N₂Cl + HBr → C₆H₅Br + N₂ + HCl", "Bromobenzene.", "Sandmeyer reaction."),
  cucn: () => sand("CN", "C₆H₅N₂Cl + KCN → C₆H₅CN + KCl + N₂", "Benzonitrile.", "Sandmeyer reaction. Chlorobenzene se seedha yeh nahi banta."),
  cu: () => sand("Cl", "C₆H₅N₂Cl → C₆H₅Cl + N₂", "Chlorobenzene.", "Gattermann reaction: copper powder."),
  ki: () => sand("I", "C₆H₅N₂Cl + KI → C₆H₅I + KCl + N₂", "Iodobenzene.", "I⁻ ko Cu ki zarurat nahi.", { exam: "Direct iodination mushkil hai, isliye yeh raasta." }),
  hbf4: (id, h) => h ? sand("F", "C₆H₅N₂Cl + HBF₄ → C₆H₅F + BF₃ + N₂ + HCl", "Fluorobenzene.", ["Pehle diazonium fluoroborate ka precipitate.", "Garam karne par aryl fluoride."], { exam: "Balz-Schiemann reaction." }) : wait("Pehle fluoroborate banta hai; fluorobenzene ke liye garam karo."),
  h3po2: () => sand("H", "C₆H₅N₂Cl + H₃PO₂ + H₂O → C₆H₆ + N₂ + H₃PO₃ + HCl", "Benzene.", "H₃PO₂ mild reducing agent hai; khud H₃PO₃ banta hai."),
  etoh: () => sand("H", "C₆H₅N₂Cl + C₂H₅OH → C₆H₆ + N₂ + CH₃CHO + HCl", "Benzene aur ethanal.", "Ethanol reduce karta hai aur khud oxidise hota hai."),
  phoh: () => y("C₆H₅N₂Cl + C₆H₅OH → C₆H₅N₂C₆H₄OH + HCl", "Orange dye.", ["Coupling reaction: diazonium ion kamzor electrophile hai.", "Phenol ke para carbon par judta hai. N₂ nahi nikalti."], mol("a:ring@0,1 n:N@1.2,1 m:N@2.2,1 r:ring@3.4,1 o:OH@4.6,1", "a-n n=m m-r r-o"), "Phenol ka para C–H tootta hai, naya C–N bond banta hai.", { cond: "Halka alkaline medium (pH 9–10), 273–278 K.", from: "#eef3f4", to: "#e8730c" }),
  aniline: () => y("C₆H₅N₂Cl + C₆H₅NH₂ → C₆H₅N₂C₆H₄NH₂ + HCl", "Peela dye.", "Aniline ke para carbon par coupling.", mol("a:ring@0,1 n:N@1.2,1 m:N@2.2,1 r:ring@3.4,1 o:NH₂@4.6,1", "a-n n=m m-r r-o"), "Para C–H tootta hai, C–N banta hai.", { cond: "Halka acidic medium (pH 4–5), 273–278 K.", from: "#eef3f4", to: "#e8c500" })
};

const G1 = "Acid, base aur alkyl/acyl", G2 = "Test", G3 = "Ring wale", G4 = "Diazonium wale";
const R = (id, g, n, need, cond) => ({ id, g, n, need, cond, run: (cid, hot) => cid === "diaz" ? DIAZ[id](cid, hot) : AMINE[id](cid, hot) });
const CHAPTER = {
  id: "amines", title: "Amines aur Diazonium Salts", ncert: "Class 12, Unit 9",
  intro: "N ka lone pair kya-kya karta hai? 1°, 2°, 3° ko test se alag pehchaano.",
  compounds: Object.fromEntries(Object.entries(AM).map(([id, c]) => [id, { name: c.name, sub: c.sub, mol: amMol(id) }])),
  reagents: [
    R("hcl", G1, "HCl", "Compound aur hydrochloric acid.", "Room temperature."),
    R("acoh", G1, "CH₃COOH", "Compound aur ethanoic acid.", "Room temperature."),
    R("naoh", G1, "NaOH", "Compound aur NaOH solution.", "Room temperature."),
    R("h2o", G1, "H₂O", "Compound aur paani.", "Room temperature."),
    R("mei", G1, "CH₃I", "Compound aur iodomethane.", "Halka garam."),
    R("accl", G1, "CH₃COCl + pyridine", "Compound, ethanoyl chloride, pyridine.", "Bina paani."),
    R("ac2o", G1, "(CH₃CO)₂O", "Compound aur ethanoic anhydride.", "Pyridine ke saath."),
    R("bzcl", G1, "C₆H₅COCl", "Compound aur benzoyl chloride.", "Base ke saath."),
    R("hins", G2, "Hinsberg (C₆H₅SO₂Cl)", "Compound, benzenesulphonyl chloride aur KOH.", "Room temperature."),
    R("carbyl", G2, "CHCl₃ + KOH", "Compound, chloroform, ethanolic KOH.", "Heat."),
    R("hno2", G2, "NaNO₂ + HCl", "Compound, NaNO₂ aur dilute HCl (HNO₂ wahin banta hai).", "273–278 K."),
    R("br2", G3, "Br₂ water", "Compound aur bromine water.", "Room temperature."),
    R("hno3", G3, "Conc. HNO₃ + H₂SO₄", "Compound aur nitrating mixture.", "Kam temperature."),
    R("h2so4", G3, "Conc. H₂SO₄", "Compound aur conc. H₂SO₄.", "Heat se sulphonation."),
    R("fc", G3, "CH₃Cl + AlCl₃", "Compound, chloromethane, AlCl₃.", "Bina paani."),
    R("cucl", G4, "Cu₂Cl₂ + HCl", "Compound aur Cu₂Cl₂ in HCl.", "Thanda se halka garam."),
    R("cubr", G4, "Cu₂Br₂ + HBr", "Compound aur Cu₂Br₂ in HBr.", "Thanda se halka garam."),
    R("cucn", G4, "CuCN + KCN", "Compound, CuCN aur KCN.", "Halka garam."),
    R("cu", G4, "Cu powder + HCl", "Compound, copper powder aur HCl.", "Room temperature."),
    R("ki", G4, "KI", "Compound aur KI solution.", "Halka garam."),
    R("hbf4", G4, "HBF₄, phir heat", "Compound aur fluoroboric acid.", "Heat."),
    R("h3po2", G4, "H₃PO₂ + H₂O", "Compound aur hypophosphorous acid.", "Thanda."),
    R("etoh", G4, "C₂H₅OH", "Compound aur ethanol.", "Halka garam."),
    R("phoh", G4, "Phenol (alkaline)", "Compound aur alkaline phenol.", "273–278 K."),
    R("aniline", G4, "Aniline", "Compound aur aniline.", "273–278 K.")
  ],
  missions: [
    ["Buri gandh wala test (isocyanide) karo", (r, c, x) => x === "carbyl" && r.s === "yes"],
    ["Aniline se diazonium salt banao", (r, c, x) => c === "ani" && x === "hno2"],
    ["Orange azo dye banao", (r, c, x) => c === "diaz" && x === "phoh"],
    ["Hinsberg se 3° amine pehchaano", (r, c, x) => c === "et3" && x === "hins"],
    ["Diazonium salt se benzene banao", (r, c, x) => c === "diaz" && (x === "h3po2" || x === "etoh")],
    ["Safed precipitate banao", r => r.ppt === "#ffffff"]
  ]
};

return CHAPTER;
})();
CH.biomolecules = (() => {
// Chapter: NCERT Class 12, Unit 10: Biomolecules
const BIO = {
  glu: { name: "Glucose", sub: "aldohexose, reducing sugar", mol: ["a:CHO@0,1 b:(CHOH)₄@1.4,1 c:CH₂OH@2.8,1", "a-b b-c"] },
  fru: { name: "Fructose", sub: "ketohexose", mol: ["a:HOCH₂@0,1 k:CO@1.2,1 b:(CHOH)₃@2.5,1 c:CH₂OH@3.9,1", "a-k k-b b-c"] },
  suc: { name: "Sucrose", sub: "glucose + fructose, non-reducing", mol: ["a:Glucose@0.5,1 o:O@1.8,1 b:Fructose@3.1,1", "a-o o-b"] },
  mal: { name: "Maltose", sub: "glucose + glucose, reducing", mol: ["a:Glucose@0.5,1 o:O@1.8,1 b:Glucose@3.1,1", "a-o o-b"] },
  lac: { name: "Lactose", sub: "galactose + glucose, reducing", mol: ["a:Galactose@0.5,1 o:O@1.8,1 b:Glucose@3.1,1", "a-o o-b"] },
  starch: { name: "Starch", sub: "α-glucose ka polymer", mol: ["a:Glc@0,1 b:Glc@1.2,1 c:Glc@2.4,1 d:Glc@3.6,1", "a-b b-c c-d"] },
  cell: { name: "Cellulose", sub: "β-glucose ka polymer", mol: ["a:β-Glc@0,1 b:β-Glc@1.3,1 c:β-Glc@2.6,1 d:β-Glc@3.9,1", "a-b b-c c-d"] },
  gly: { name: "Glycine", sub: "H₂NCH₂COOH, amino acid", mol: ["n:NH₂@0,1 c:CH₂@1.3,1 a:COOH@2.6,1", "n-c c-a"] },
  alb: { name: "Egg albumin", sub: "globular protein", mol: ["a:aa@1,0.4 b:aa@2,0.4 c:aa@2.4,1.3 d:aa@1.5,1.8 e:aa@0.7,1.3", "a-b b-c c-d d-e e-a"] }
};
const bmol = id => mol(...BIO[id].mol);

Object.assign(NAMES, {
  "C₆H₁₄": "n-Hexane", "C₆H₁₃NO₆": "Oxime", "C₇H₁₃NO₆": "Glucose cyanohydrin", "C₆H₁₂O₇": "Gluconic acid", "C₆H₁₁O₇⁻": "Gluconate ion",
  "C₆H₁₀O₈": "Saccharic acid", "C₁₆H₂₂O₁₁": "Pentaacetate", "CH₃COOH": "Ethanoic acid", "Ag": "Silver metal (chandi ka aaina)", "Cu₂O": "Copper(I) oxide, laal precipitate",
  "C₂H₅OH": "Ethanol", "nC₆H₁₂O₆": "Glucose (n molecules)",
  "H₃N⁺CH₂COOH Cl⁻": "Glycine hydrochloride", "H₂NCH₂COONa": "Sodium glycinate", "HOCH₂COOH": "Hydroxyethanoic acid (glycolic acid)",
  "H₂NCH₂CONHCH₂COOH": "Glycylglycine (dipeptide)", "⁺H₃NCH₂COO⁻": "Zwitter ion"
});

const mix = (see, why, extra) => ({ s: "mix", eq: "Ek saaf equation nahi", see, why: [].concat(why), bond: "Kai badlav ek saath hote hain.", ...extra });
const y = (eq, see, why, after, bond, extra) => yes(eq, see, why, after, { bond, ...extra });
const nope = (why, alt, see) => no(why, alt, see);
const chain = (left, right) => mol(`a:${left}@0,1 b:(CHOH)₄@1.4,1 c:${right}@2.8,1`, "a-b b-c");
const split = (p, q) => mol(`a:${p}@0.3,1 o:H₂O@1.8,2 b:${q}@3.3,1`);

const SUGAR = ["glu", "fru", "suc", "mal", "lac"], DI = ["suc", "mal", "lac"];
const parts = { suc: ["Glucose", "Fructose", "α-D-glucose ka C1 aur β-D-fructose ka C2"], mal: ["Glucose", "Glucose", "ek glucose ka C1 aur doosre ka C4"], lac: ["Galactose", "Glucose", "β-D-galactose ka C1 aur β-D-glucose ka C4"] };
const notFor = (what, alt) => () => nope([what, "Is biomolecule mein woh group ya bond is reagent ke liye maujood ya khula nahi hai."], alt);
const hydrolysis = (id, how, why) => y(
  `C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆`, `${parts[id][0]} aur ${parts[id][1]}.`,
  [why, `Glycosidic linkage (${parts[id][2]}) tootti hai.`], split(parts[id][0], parts[id][1]), "Glycosidic C–O bond tootta hai, paani judta hai.",
  { cond: how, made: id === "mal" ? [["2 C₆H₁₂O₆", "Do molecule D-glucose"]] : [["C₆H₁₂O₆", "D-" + parts[id][0]], ["C₆H₁₂O₆", "D-" + parts[id][1]]],
    exam: id === "suc" ? "Hydrolysis ke baad rotation dextro se laevo ho jata hai: invert sugar." : undefined });

const RUN = {
  hi: (id, h) => id === "glu" ? (h ? y("C₆H₁₂O₆ + 14HI → C₆H₁₄ + 6H₂O + 7I₂", "n-Hexane.", "Lambe garam karne par saara oxygen hat jata hai. Isse pata chala ki chhe carbon seedhi chain mein hain.", mol("a:n-C₆H₁₄@1,1"), "Saare C–O bond tootte hain.", { exam: "Straight chain ka saboot." }) : wait("HI ke saath lamba garam karna padta hai."))
    : id === "fru" ? mix("Reduction.", "Fructose bhi HI se reduce hota hai, par NCERT yeh reaction glucose ke structure ke liye deta hai.") : notFor("Yeh test monosaccharide ke structure ke liye hai.", "Glucose lo.")(),
  nh2oh: id => id === "glu" || id === "fru" ? y("C₆H₁₂O₆ + NH₂OH → C₆H₁₃NO₆ + H₂O", "Oxime banta hai.", "Carbonyl group hydroxylamine se react karta hai.", id === "glu" ? chain("CH=NOH", "CH₂OH") : mol("a:HOCH₂@0,1 k:C=NOH@1.3,1 b:(CHOH)₃@2.7,1 c:CH₂OH@4.1,1", "a-k k-b b-c"), "C=O ki jagah C=N–OH.", { exam: "Carbonyl group ka saboot." }) : notFor("Free carbonyl group chahiye.", "Glucose lo.")(),
  hcn: id => id === "glu" ? y("C₆H₁₂O₆ + HCN → C₇H₁₃NO₆", "Cyanohydrin.", "Carbonyl group par HCN judta hai.", chain("CH(OH)CN", "CH₂OH"), "C=O π bond tootta hai.") : id === "fru" ? mix("Cyanohydrin banta hai.", "Ketone group par HCN judta hai.") : notFor("Free carbonyl group chahiye.", "Glucose lo.")(),
  br2: id => id === "glu" ? y("C₆H₁₂O₆ + Br₂ + H₂O → C₆H₁₂O₇ + 2HBr", "Bromine ka rang udta hai.", "Br₂ water mild oxidiser hai: sirf –CHO ko –COOH banata hai.", chain("COOH", "CH₂OH"), "Aldehyde C–H tootta hai, C–OH banta hai.", { from: "#d9822b", to: "#eef3f4", exam: "Carbonyl group aldehyde hai, iska saboot." })
    : id === "fru" ? nope(["Br₂ water sirf aldehyde group ko oxidise karta hai.", "Fructose ketose hai, aur acidic medium mein aldose mein nahi badalta."], "Glucose lo.", "Rang waisa hi.") : notFor("Mild oxidiser ke liye free aldehyde chahiye.", "Glucose lo.")(),
  hno3: id => id === "glu" ? y("C₆H₁₂O₆ + 3[O] → C₆H₁₀O₈ + H₂O", "Saccharic acid.", "HNO₃ strong oxidiser hai: –CHO aur 1° –CH₂OH dono –COOH bante hain.", chain("COOH", "COOH"), "Dono siron par oxidation.", { exam: "1° alcoholic group ka saboot." }) : mix("Oxidation aur C–C tootna.", "HNO₃ is compound ko kai chhote acids mein oxidise karta hai."),
  ac2o: id => id === "glu" || id === "fru" ? y("C₆H₁₂O₆ + 5(CH₃CO)₂O → C₁₆H₂₂O₁₁ + 5CH₃COOH", "Pentaacetate.", "Paanch –OH group acetylate hote hain.", mol("a:Pentaacetate@1.5,1"), "Paanch O–H bond tootte hain.", { exam: "Paanch –OH alag-alag carbon par hone ka saboot." }) : mix("Acetylation.", "Saare free –OH acetylate ho sakte hain; NCERT iski equation nahi deta."),
  dnp: id => id === "glu" ? nope(["Glucose mainly cyclic hemiacetal form mein rehta hai, jisme free –CHO nahi.", "Open chain form bahut hi kam hota hai, isliye 2,4-DNP test negative aata hai."], "Yahi saboot hai ki glucose ka cyclic structure hai. Simple aldehyde lo to test positive.", "Koi precipitate nahi.") : mix("Test saaf nahi.", "Sugars mein free carbonyl bahut kam hota hai."),
  nahso3: id => id === "glu" ? nope(["–CHO cyclic structure mein band hai.", "Isliye NaHSO₃ addition product nahi banta."], "Yeh open chain structure se samjhaya nahi ja sakta: cyclic structure ka saboot.") : notFor("Free aldehyde chahiye.", "Simple aldehyde lo.")(),
  tollens: id => id === "glu" ? y("C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → C₆H₁₁O₇⁻ + 2Ag↓ + 4NH₃ + 2H₂O", "Chandi ka aaina.", "Glucose reducing sugar hai: open chain form ka –CHO oxidise hota hai.", chain("COO⁻", "CH₂OH"), "Aldehyde C–H tootta hai.", { mirror: 1, cond: "Halka garam." })
    : id === "fru" || id === "mal" || id === "lac" ? mix("Chandi ka aaina banta hai.", [id === "fru" ? "Basic medium mein fructose aldose (glucose, mannose) mein badal jata hai." : "Ek unit ka C1 free hai, solution mein –CHO ban sakta hai.", "Isliye reducing sugar."], { mirror: 1 })
    : id === "suc" ? nope(["Sucrose mein glucose ka C1 aur fructose ka C2 aapas mein jude hain.", "Dono reducing group band hain, isliye non-reducing."], "Pehle hydrolyse karo, phir Tollens test positive aayega.", "Koi mirror nahi.") : notFor("Free reducing end lagbhag nahi hai.", "Glucose lo.")(),
  fehling: (id, h) => !h && ["glu", "fru", "mal", "lac"].includes(id) ? wait("Fehling test garam karke karte hain.")
    : id === "glu" ? y("C₆H₁₂O₆ + 2Cu²⁺ + 5OH⁻ → C₆H₁₁O₇⁻ + Cu₂O↓ + 3H₂O", "Laal precipitate.", "Reducing sugar Cu²⁺ ko Cu⁺ banata hai.", chain("COO⁻", "CH₂OH"), "Aldehyde C–H tootta hai.", { ppt: "#a0391f", from: "#2f6fd6", to: "#9fc2ee" })
    : ["fru", "mal", "lac"].includes(id) ? mix("Laal precipitate.", "Yeh bhi reducing sugar hai.", { ppt: "#a0391f", from: "#2f6fd6", to: "#9fc2ee" })
    : nope(["Is compound mein free reducing group nahi hai (ya na ke barabar).", "Cu²⁺ ko reduce karne wala –CHO nahi milta."], "Glucose, fructose, maltose ya lactose lo.", "Neela rang waisa hi."),
  acid: (id, h) => DI.includes(id) ? (h ? hydrolysis(id, "Dilute HCl, garam.", "H⁺ glycosidic oxygen ko protonate karta hai.") : wait("Dilute acid ke saath garam karo."))
    : id === "starch" ? (h ? y("(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆", "Glucose.", "Starch ki saari glycosidic linkages tootti hain.", mol("a:Glc@0,0.5 b:Glc@1.4,1.5 c:Glc@2.6,0.5 d:Glc@3.9,1.5"), "Glycosidic bonds tootte hain.", { cond: "Dilute H₂SO₄, 393 K, 2–3 atm.", exam: "Glucose ka commercial source." }) : wait("Dilute H₂SO₄ ke saath 393 K, pressure mein."))
    : id === "cell" ? (h ? mix("Dheere glucose.", "Cellulose sirf drastic acid hydrolysis se tootta hai.") : wait("Garam acid chahiye, tab bhi dheere."))
    : id === "alb" ? mix("Protein jam jata hai.", "pH badalne se hydrogen bonds tootte hain: denaturation. Primary structure bachi rehti hai.", { cloud: 1 })
    : id === "gly" ? y("H₂NCH₂COOH + HCl → H₃N⁺CH₂COOH Cl⁻", "Salt.", "Amino group H⁺ leta hai.", mol("n:NH₃⁺@0,1 c:CH₂@1.3,1 a:COOH@2.6,1 x:Cl⁻@3.9,1", "n-c c-a"), "N par naya N–H bond.", { cond: "Room temperature." })
    : notFor("Monosaccharide aur chhote tukdon mein hydrolyse nahi hota.", "Disaccharide ya starch lo.")(),
  enzyme: id => DI.includes(id) ? hydrolysis(id, `${{ suc: "Invertase", mal: "Maltase", lac: "Lactase" }[id]} enzyme, halka garam (body jaisa temperature).`, "Enzyme biocatalyst hai aur apne substrate ke liye specific.")
    : id === "starch" ? mix("Pehle maltose.", "Diastase starch ko maltose mein todta hai.") : id === "cell" ? nope(["Insaan ke paas β-glycosidic linkage todne wala enzyme (cellulase) nahi hai.", "Enzyme specific hote hain: starch wala enzyme cellulose par kaam nahi karta."], "Gaay jaise janwaron ke pet ke bacteria cellulase banate hain.")
    : notFor("Yahan todne layak glycosidic linkage nahi hai.", "Disaccharide lo.")(),
  zymase: id => id === "glu" || id === "fru" ? y("C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂", "CO₂ ke bubbles, ethanol.", "Yeast ka zymase bina hawa ke sugar ko ferment karta hai.", mol("a:C₂H₅OH@0.5,0.7 b:C₂H₅OH@2.5,0.7 c:CO₂@0.9,2 d:CO₂@2.3,2"), "C–C bonds tootte hain.", { gas: 1, cond: "Yeast, anaerobic, lagbhag 303 K.", exam: "14% se zyada alcohol par zymase ruk jata hai." }) : notFor("Zymase seedha sirf simple hexose par kaam karta hai.", "Pehle hydrolyse karke glucose banao.")(),
  iodine: id => id === "starch" ? mix("Gehra neela rang.", "Amylose ki helix mein I₂ phas jata hai: rangeen complex.", { from: "#c9922e", to: "#1b2a6b" }) : nope(["Neela rang I₂ ke amylose helix mein phasne se aata hai.", "Is molecule mein aisi lambi helix nahi hai."], "Starch lo.", "Halka bhoora rang hi."),
  naoh: id => id === "gly" ? y("H₂NCH₂COOH + NaOH → H₂NCH₂COONa + H₂O", "Salt.", "Acid group base se react karta hai. Amino acid amphoteric hai.", mol("n:NH₂@0,1 c:CH₂@1.3,1 a:COONa@2.7,1", "n-c c-a"), "O–H bond tootta hai.") : id === "alb" ? mix("Protein denature.", "Strong base secondary aur tertiary structure bigad deta hai.") : mix("Rang peela-bhoora ho sakta hai.", "Garam alkali sugars ko rearrange aur degrade karta hai."),
  hno2: id => id === "gly" ? y("H₂NCH₂COOH + HNO₂ → HOCH₂COOH + N₂ + H₂O", "N₂ ke bubbles.", "1° aliphatic amino group N₂ deta hai.", mol("n:OH@0,1 c:CH₂@1.3,1 a:COOH@2.6,1 p:N₂@0.6,0", "n-c c-a"), "C–N bond tootta hai.", { gas: 1, exam: "N₂ naap kar amino acid ka estimation." }) : notFor("Free 1° amino group chahiye.", "Glycine lo.")(),
  gly: id => id === "gly" ? y("2H₂NCH₂COOH → H₂NCH₂CONHCH₂COOH + H₂O", "Dipeptide.", "Ek ka –COOH aur doosre ka –NH₂ milkar peptide bond banate hain.", mol("n:NH₂@0,1 c:CH₂@1,1 k:CO@2,1 m:NH@3,1 d:CH₂@4,1 a:COOH@5,1", "n-c c-k k-m m-d d-a"), "C–OH aur N–H tootte hain, C–N (peptide) bond banta hai.", { cond: "Body mein enzymes/ribosome; lab mein protecting groups ke saath." }) : notFor("Peptide bond ke liye –NH₂ aur –COOH chahiye.", "Glycine lo.")(),
  water: id => id === "gly" ? y("H₂NCH₂COOH → ⁺H₃NCH₂COO⁻", "Ghul jata hai.", "Usi molecule mein H⁺ –COOH se –NH₂ par jata hai.", mol("n:NH₃⁺@0,1 c:CH₂@1.3,1 a:COO⁻@2.6,1", "n-c c-a"), "O–H tootta hai, N–H banta hai.", { cond: "Paani mein.", exam: "Zwitter ion ki wajah se high melting point." })
    : id === "cell" ? nope(["Cellulose ki chains aapas mein mazboot hydrogen bonds se bandhi hain.", "Paani unhe alag nahi kar pata."], "Drastic acid hydrolysis se tootta hai.", "Nahi ghulta.") : nope(["Paani mein ghulna ya phailna physical change hai.", "Bina acid ya enzyme ke bond nahi tootte."], "Acid ya sahi enzyme daalo.", "Ghul ya phail jata hai."),
  boil: (id, h) => !h ? wait("Heat button dabao.") : id === "alb" ? mix("Safed jam jata hai (coagulation).", ["Denaturation: secondary aur tertiary structure tootti hai.", "Primary structure (amino acid sequence) bachi rehti hai."], { cloud: 1 }) : SUGAR.includes(id) ? mix("Pighal kar bhoora (caramel).", "Zyada garam karne par sugar dehydrate aur decompose hota hai.") : nope(["Ubalne se is molecule ke covalent bond nahi tootte.", "Sirf ghulna ya phoolna hota hai."], "Acid ya enzyme se hydrolysis karo.")
};

const R = (id, g, n, need, cond) => ({ id, g, n, need, cond, run: (cid, hot) => RUN[id](cid, hot) });
const G1 = "Glucose ka structure", G2 = "Test", G3 = "Hydrolysis aur enzyme", G4 = "Amino acid aur protein";
const CHAPTER = {
  id: "biomolecules", title: "Biomolecules", ncert: "Class 12, Unit 10",
  intro: "Sugar, starch aur protein ke saath wahi experiment karo jinse unka structure pata chala.",
  compounds: Object.fromEntries(Object.entries(BIO).map(([id, c]) => [id, { name: c.name, sub: c.sub, mol: bmol(id) }])),
  reagents: [
    R("hi", G1, "HI, heat", "Sugar aur conc. HI.", "Lamba garam."),
    R("nh2oh", G1, "NH₂OH", "Compound aur hydroxylamine.", "Halka acidic medium."),
    R("hcn", G1, "HCN", "Compound aur HCN (zehrila).", "Basic medium."),
    R("br2", G1, "Br₂ water", "Compound aur bromine water.", "Room temperature."),
    R("hno3", G1, "HNO₃", "Compound aur nitric acid.", "Garam."),
    R("ac2o", G1, "(CH₃CO)₂O", "Compound aur ethanoic anhydride.", "Garam."),
    R("dnp", G1, "2,4-DNP", "Compound aur 2,4-DNP.", "Room temperature."),
    R("nahso3", G1, "NaHSO₃", "Compound aur sodium hydrogensulphite.", "Room temperature."),
    R("tollens", G2, "Tollens reagent", "Compound aur ammoniacal AgNO₃.", "Halka garam."),
    R("fehling", G2, "Fehling solution", "Compound, Fehling A aur B.", "Garam."),
    R("iodine", G2, "I₂ solution", "Compound aur iodine in KI.", "Room temperature."),
    R("acid", G3, "Dilute acid", "Compound aur dilute HCl/H₂SO₄.", "Heat."),
    R("enzyme", G3, "Sahi enzyme", "Compound aur uska specific enzyme.", "Halka garam."),
    R("zymase", G3, "Yeast (zymase)", "Sugar solution aur yeast.", "Bina hawa."),
    R("water", G3, "H₂O", "Compound aur paani.", "Room temperature."),
    R("boil", G3, "Sirf garam karo", "Sirf compound aur heat.", "Heat."),
    R("naoh", G4, "NaOH", "Compound aur NaOH.", "Room temperature."),
    R("hno2", G4, "HNO₂", "Compound, NaNO₂ aur HCl.", "Thanda."),
    R("gly", G4, "Ek aur glycine", "Amino acid ke do molecule.", "Peptide synthesis condition.")
  ],
  missions: [
    ["Silver mirror dene wali sugar dhoondo", r => r.mirror],
    ["Sucrose se silver mirror banane ki koshish karo", (r, c, x) => c === "suc" && x === "tollens"],
    ["Neela rang lao", (r, c, x) => c === "starch" && x === "iodine"],
    ["Glucose ke cyclic structure ka saboot dhoondo", (r, c, x) => c === "glu" && (x === "dnp" || x === "nahso3")],
    ["Peptide bond banao", (r, c, x) => c === "gly" && x === "gly"],
    ["Protein ko denature karo", (r, c) => c === "alb" && r.s === "mix"]
  ]
};

return CHAPTER;
})();
const EN_LAB = {"Alcohols, Phenols aur Ethers":"Alcohols, Phenols and Ethers","Compound chuno, kuch bhi milao, aur dekho kaunsa bond tootta hai.":"Pick a compound, mix anything, and see which bond breaks.","Peela precipitate banao":"Make a yellow precipitate","Safed precipitate banao":"Make a white precipitate","Baingani rang wala test dhoondo":"Find the test that gives a violet colour","3° alcohol ko oxidise karne ki koshish karo aur dekho kya hota hai":"Try to oxidise the 3° alcohol and see what happens","Ethanol se ether banao":"Make an ether from ethanol","Anisole ko HI se todo":"Cleave anisole with HI","Sookha alcohol aur sodium ka chhota tukda.":"Dry alcohol and a small piece of sodium.","Room temperature. Paani bilkul nahi (Na paani se bahut tez react karta hai).":"Room temperature. No water at all (Na reacts violently with water).","Reaction turant. H₂ ke bubbles.":"Reacts at once. Bubbles of H₂.","O–H bond tootta hai. O par naya group judta hai.":"The O–H bond breaks and a new group joins O.","O–H bond tootta hai. Alcohol yahan acid ki tarah H deta hai. Raftaar: methanol > 1° > 2° > 3°, kyunki alkyl group O–H ko kam acidic banata hai.":"The O–H bond breaks; here the alcohol gives up H like an acid. Rate: methanol > 1° > 2° > 3°, because alkyl groups make O–H less acidic.","Dheere reaction. H₂ ke bubbles.":"Slow reaction. Bubbles of H₂.","H₂ ke bubbles.":"Bubbles of H₂.","Phenol ka O–H bond tootta hai.":"The O–H bond of phenol breaks.","Phenol, alcohol se zyada acidic hai.":"Phenol is more acidic than an alcohol.","Phenoxide ion ka negative charge ring mein resonance se phail jata hai, isliye woh stable hai.":"Resonance spreads the negative charge of phenoxide over the ring, so it is stable.","Koi badlav nahi.":"No change.","Ether ko todna ho to garam conc. HI ya HBr lo.":"To cleave an ether use hot conc. HI or HBr.","Ether mein O–H bond nahi hai: oxygen dono taraf carbon se juda hai.":"An ether has no O–H bond: oxygen has carbon on both sides.","Isliye dene layak acidic H nahi hai.":"So there is no acidic H to give.","C–O bond mazboot hai, yeh reagent use nahi tod pata.":"The C–O bond is strong and this reagent cannot break it.","Sookha alcohol aur potassium.":"Dry alcohol and potassium.","Room temperature, paani aur hawa se bacha kar.":"Room temperature, away from water and air.","Na se bhi tez. H₂ ke bubbles.":"Even faster than Na. Bubbles of H₂.","Sookha alcohol, Mg turnings aur thoda I₂ (activate karne ke liye).":"Dry alcohol, Mg turnings and a little I₂ (to activate).","Heat (reflux), bina paani.":"Heat (reflux), no water.","Abhi kuch nahi dikh raha.":"Nothing visible yet.","Mg, Na jitna reactive nahi. Sookha alcohol, thoda I₂ aur heat chahiye.":"Mg is less reactive than Na. It needs dry alcohol, a little I₂ and heat.","Garam karne par dheere. H₂ ke bubbles.":"Slow on heating. Bubbles of H₂.","Mg ke saath heat chahiye.":"Heat is needed with Mg.","Sookha alcohol aur Al.":"Dry alcohol and Al.","Heat. Al ki oxide parat hatni chahiye.":"Heat. The oxide layer on Al must be removed.","Al par oxide ki parat hoti hai. Heat chahiye.":"Al is covered by an oxide layer. Heat is needed.","Al ke saath heat chahiye.":"Heat is needed with Al.","Alcohol aur Zn dust.":"Alcohol and zinc dust.","Room temperature ya garam, dono mein koi reaction nahi.":"No reaction at room temperature or on heating.","Na ya K lo: H₂ turant niklegi. Phenol ko Zn dust ke saath garam karo to benzene banta hai, par woh phenol ki reaction hai.":"Use Na or K: H₂ comes off at once. Heating phenol with zinc dust gives benzene, but that is a reaction of phenol.","Zn, Na, K aur Mg se kam reactive metal hai.":"Zn is less reactive than Na, K and Mg.","Alcohol bahut kamzor acid hai (pKa lagbhag 16), isliye O–H se H⁺ bahut hi kam milta hai.":"An alcohol is a very weak acid (pKa about 16), so O–H gives very little H⁺.","Itne kam H⁺ se Zn H₂ nahi nikal pata.":"With so little H⁺, Zn cannot release H₂.","Zn dust ke saath garam karna padta hai.":"It must be heated with zinc dust.","Benzene banta hai.":"Benzene is formed.","C–O bond tootta hai, ring par H aa jata hai.":"The C–O bond breaks and H takes its place on the ring.","Zn, phenol se oxygen nikal leta hai (reduction).":"Zn removes the oxygen from phenol (reduction).","Alcohol ki bhaap aur garam copper.":"Alcohol vapour and hot copper.","Cu catalyst 573 K par kaam karta hai.":"The Cu catalyst works at 573 K.","H₂ gas aur tez gandh.":"H₂ gas and a sharp smell.","O–H aur alpha C–H bond tootte hain. C=O double bond banta hai.":"O–H and the alpha C–H bonds break. A C=O double bond forms.","Dehydrogenation: do H nikalte hain, C=O banta hai.":"Dehydrogenation: two H leave and C=O forms.","Gas nikalti hai.":"A gas is given off.","C–O bond aur padosi carbon ka C–H bond tootta hai. C=C double bond banta hai.":"C–O and a neighbouring C–H bond break. A C=C double bond forms.","3° mein alpha H nahi, isliye dehydrogenation ki jagah dehydration hota hai. JEE/NEET ka favourite.":"A 3° alcohol has no alpha H, so dehydration happens instead of dehydrogenation. A JEE/NEET favourite.","Water (paani)":"Water","1° ya 2° alcohol lo.":"Use a 1° or 2° alcohol.","Cu, 573 K wala dehydrogenation alpha carbon ke H par depend karta hai.":"Dehydrogenation over Cu at 573 K needs an H on the alpha carbon.","Phenol ke OH wale carbon par koi H nahi hai.":"The OH carbon of phenol has no H.","Garam conc. HI ya HBr se ether ka C–O bond tootta hai.":"Hot conc. HI or HBr cleaves the C–O bond of an ether.","Ether sabse kam reactive functional groups mein se ek hai.":"Ethers are among the least reactive functional groups.","Dehydrogenation ke liye O–H aur alpha C–H dono chahiye.":"Dehydrogenation needs both an O–H and an alpha C–H.","Alcohol aur NaOH ka aqueous solution.":"Alcohol and aqueous NaOH.","Alkoxide banana ho to Na, K ya NaH lo. Phenol NaOH se react karta hai, kyunki phenoxide ion resonance se stable hai.":"To make an alkoxide use Na, K or NaH. Phenol does react with NaOH because phenoxide is resonance stabilised.","Reaction hoti to yeh banta: alcohol + OH⁻ ⇌ alkoxide + H₂O.":"If it reacted it would give: alcohol + OH⁻ ⇌ alkoxide + H₂O.","Methanol aur paani ki acidity lagbhag barabar hai, isliye equilibrium poora aage nahi jata aur alag product nahi milta.":"Methanol and water are about equally acidic, so the equilibrium does not go to completion and no product can be isolated.","Alkyl group electron dhakelta hai (+I effect), jisse alkoxide ion aur kam stable hota hai.":"The alkyl group pushes electrons (+I), making the alkoxide even less stable.","Yeh alcohol paani se kamzor acid hai. Alkoxide, OH⁻ se strong base hai, isliye equilibrium peeche (reactant ki taraf) rehta hai.":"This alcohol is a weaker acid than water. The alkoxide is a stronger base than OH⁻, so the equilibrium stays with the reactants.","Phenol ghul kar saaf solution banata hai.":"Phenol dissolves to a clear solution.","Alcohol NaOH se react nahi karta, phenol karta hai. Fark karne ka sawaal yahin se banta hai.":"An alcohol does not react with NaOH, phenol does. This is a standard distinction question.","Phenol (pKa 10) paani (pKa 15.7) se strong acid hai.":"Phenol (pKa 10) is a stronger acid than water (pKa 15.7).","Phenoxide ion resonance se stable hai.":"The phenoxide ion is resonance stabilised.","Alcohol aur NaHCO₃ solution.":"Alcohol and NaHCO₃ solution.","Koi bubble nahi.":"No bubbles.","Carboxylic acid lo: CO₂ ke bubbles aayenge. Yahi alcohol aur acid mein fark karne ka test hai.":"Use a carboxylic acid: CO₂ bubbles appear. This test separates acids from alcohols.","NaHCO₃ se CO₂ wahi acid nikalta hai jo carbonic acid (pKa 6.4) se strong ho.":"NaHCO₃ releases CO₂ only with an acid stronger than carbonic acid (pKa 6.4).","Alcohol ka pKa lagbhag 16 hai, yaani woh carbonic acid se bahut hi kamzor hai.":"The pKa of an alcohol is about 16, far weaker than carbonic acid.","Isliye H⁺ HCO₃⁻ ko nahi milta.":"So HCO₃⁻ gets no H⁺.","Carboxylic acid ya picric acid lo: CO₂ niklegi.":"Use a carboxylic acid or picric acid: CO₂ is released.","Phenol (pKa 10), carbonic acid (pKa 6.4) se kamzor acid hai.":"Phenol (pKa 10) is a weaker acid than carbonic acid (pKa 6.4).","Isliye woh HCO₃⁻ ko H⁺ dekar CO₂ nahi nikal sakta.":"So it cannot give H⁺ to HCO₃⁻ and release CO₂.","Sookha alcohol aur NaH.":"Dry alcohol and NaH.","Dry ether ya THF solvent, paani nahi.":"Dry ether or THF, no water.","H⁻ bahut strong base hai, O–H ka H kheench leta hai.":"H⁻ is a very strong base; it pulls off the H of O–H.","H⁻ strong base hai.":"H⁻ is a strong base.","Alcohol aur CH₃MgBr (methylmagnesium bromide).":"Alcohol and CH₃MgBr (methylmagnesium bromide).","Methane ke bubbles.":"Bubbles of methane.","Grignard pehle acidic H se react karta hai. Isliye Grignard reaction mein alcohol solvent nahi le sakte.":"A Grignard reagent reacts first with the acidic H. So alcohols cannot be solvents for Grignard reactions.","Grignard phenol ke acidic H se react karta hai.":"The Grignard reagent reacts with the acidic H of phenol.","Alcohol, paani ya carbonyl compound lo: Grignard react karega.":"Use an alcohol, water or a carbonyl compound: the Grignard reagent will react.","Ether mein acidic H nahi hai.":"An ether has no acidic H.","Ether ka O lone pair dekar Mg ko stabilise karta hai, isliye Grignard reagent ether mein hi banate hain.":"The ether oxygen donates a lone pair and stabilises Mg, which is why Grignard reagents are made in ether.","Halogen wale reagents":"Halogen reagents","Alcohol aur Lucas reagent (conc. HCl + anhydrous ZnCl₂).":"Alcohol and Lucas reagent (conc. HCl + anhydrous ZnCl₂).","3° aur 2°: room temperature. 1° aur methanol: heat. ZnCl₂ catalyst (Lewis acid) hai.":"3° and 2°: room temperature. 1° and methanol: heat. ZnCl₂ is the Lewis acid catalyst.","Room temperature par koi turbidity nahi. Lucas test mein yahi 1° ki pehchaan hai. Heat do.":"No turbidity at room temperature. In the Lucas test this identifies a 1° alcohol. Heat it.","Garam karne par dhundhlapan.":"Turbidity on heating.","C–O bond tootta hai. Carbon par naya atom ya group judta hai.":"The C–O bond breaks and a new atom or group joins carbon.","C–O bond tootta hai. Carbocation jitna stable, reaction utni tez: 3° > 2° > 1°.":"The C–O bond breaks. The more stable the carbocation, the faster: 3° > 2° > 1°.","Lagbhag 5 minute mein dhundhlapan.":"Turbidity in about 5 minutes.","Phenol ka C–O bond sirf Zn dust ke saath garam karne par hatta hai (benzene banta hai).":"The C–O bond of phenol is removed only by heating with zinc dust (giving benzene).","Phenol mein O, benzene ring ke sp² carbon se juda hai.":"In phenol, O is joined to an sp² carbon of the ring.","O ka lone pair ring ke saath resonance karta hai, isliye C–O bond mein double bond jaisa character hai.":"A lone pair on O is in resonance with the ring, so C–O has double-bond character.","Yeh bond aasani se nahi tootta, aur phenyl cation bahut unstable hai.":"This bond does not break easily, and the phenyl cation is very unstable.","HCl ki jagah garam conc. HI lo.":"Use hot conc. HI instead of HCl.","HCl, HI aur HBr se bahut kam reactive hai (HI > HBr > HCl).":"HCl is much less reactive than HI and HBr (HI > HBr > HCl).","Alcohol aur HBr (ya NaBr + conc. H₂SO₄).":"Alcohol and HBr (or NaBr + conc. H₂SO₄).","Methanol, 1° aur 2° ke liye heat chahiye.":"Methanol, 1° and 2° need heat.","Alag parat banti hai.":"A separate layer forms.","C–O bond tootta hai, Br judta hai.":"The C–O bond breaks and Br joins.","Ether ka C–O bond todne ke liye conc. acid aur high temperature chahiye.":"Cleaving the C–O bond of an ether needs concentrated acid and a high temperature.","Do alkyl halide ban kar alag parat.":"Two alkyl halides form a separate layer.","Dono C–O bond tootte hain, do C–X bond bante hain.":"Both C–O bonds break and two C–X bonds form.","O protonate hota hai, phir X⁻ carbon par attack karta hai (SN2).":"O is protonated, then X⁻ attacks carbon (SN2).","Zyada HX aur heat mein bana ethanol bhi halide ban jata hai.":"With excess HX and heat, the ethanol formed also becomes halide.","Phenol aur CH₃Br.":"Phenol and CH₃Br.","O–CH₃ bond tootta hai, aryl–O bond bacha rehta hai.":"The O–CH₃ bond breaks; the aryl–O bond survives.","Yahan C₆H₅Br kabhi nahi banta. Yeh sabse zyada pucha jane wala trap hai.":"C₆H₅Br is never formed here. This is the most commonly set trap.","Aryl–O bond mein partial double bond character hai, isliye O–CH₃ bond tootta hai.":"The aryl–O bond has partial double-bond character, so O–CH₃ breaks.","X⁻ chhote CH₃ par SN2 attack karta hai.":"X⁻ attacks the small CH₃ by SN2.","Alcohol, zyada HI aur red phosphorus.":"Alcohol, excess HI and red phosphorus.","Yeh reduction heat par hota hai.":"This reduction needs heat.","Alkane banta hai.":"An alkane is formed.","Strong reduction: OH ki jagah H. Red P, I₂ ko wapas HI banata hai.":"Strong reduction: H replaces OH. Red P turns I₂ back into HI.","Heat chahiye.":"Heat is needed.","Ek saaf equation nahi: mixture banta hai":"No single equation: a mixture forms","Ether tootta hai, aage reduction.":"The ether is cleaved and then reduced.","Kai jagah bond tootte aur bante hain, isliye ek product nahi milta.":"Bonds break and form in several places, so there is no single product.","HI C–O bond todta hai, phir red P/HI bane iodide ko aur reduce kar sakta hai.":"HI cleaves C–O, and red P/HI may reduce the iodide further.","Sookha alcohol aur PCl₅.":"Dry alcohol and PCl₅.","Room temperature, bina paani.":"Room temperature, no water.","HCl ke safed dhuen.":"White fumes of HCl.","OH ki jagah Cl.":"Cl replaces OH.","OH ki jagah Cl. 3° mein saath mein alkene (elimination) bhi ban sakta hai.":"Cl replaces OH. A 3° alcohol may also give some alkene (elimination).","Chlorobenzene banana ho to benzene + Cl₂ / FeCl₃, ya diazonium salt + CuCl lo.":"To make chlorobenzene use benzene + Cl₂ / FeCl₃, or a diazonium salt + CuCl.","Phenol ka C–O bond partial double bond hai, Cl use aasani se nahi hata pata.":"The C–O bond of phenol is partly double; Cl cannot easily replace it.","PCl₅ ke saath chlorobenzene bahut kam banta hai; mukhya product triphenyl phosphate hota hai.":"PCl₅ gives very little chlorobenzene; the main product is triphenyl phosphate.","C–O bond tootte hain, C–Cl bante hain.":"C–O bonds break and C–Cl bonds form.","Garam PCl₅ ether ka C–O bond tod deta hai.":"Hot PCl₅ cleaves the C–O bond of the ether.","Garam conc. HI lo.":"Use hot conc. HI.","Anisole mein aryl–O bond bahut mazboot hai.":"The aryl–O bond of anisole is very strong.","PCl₅ normal condition mein ise nahi todta.":"PCl₅ does not break it under normal conditions.","Alcohol aur PCl₃ (3 : 1 mole).":"Alcohol and PCl₃ (3 : 1 mole).","Halka garam, bina paani.":"Gently warm, no water.","Naya compound banta hai.":"A new compound forms.","PCl₃ ko replace karne ke liye –OH group chahiye.":"PCl₃ needs an –OH group to replace.","Alcohol aur PBr₃ (3 : 1 mole). PBr₃ aksar red P + Br₂ se wahin banaya jata hai.":"Alcohol and PBr₃ (3 : 1 mole). PBr₃ is often made in the flask from red P + Br₂.","Bina paani.":"No water.","OH ki jagah Br.":"Br replaces OH.","OH ki jagah Br. 3° mein saath mein alkene (elimination) bhi ban sakta hai.":"Br replaces OH. A 3° alcohol may also give some alkene (elimination).","PBr₃ ko –OH group chahiye.":"PBr₃ needs an –OH group.","Alcohol aur SOCl₂ (thionyl chloride).":"Alcohol and SOCl₂ (thionyl chloride).","Aksar pyridine ke saath, reflux.":"Often with pyridine, reflux.","Do gas nikalti hain.":"Two gases are given off.","Best tarika: dono side product gas hain, to chloride shuddh milta hai.":"Best method: both by-products are gases, so the chloride is pure.","Best tarika: dono side product gas hain, to chloride shuddh milta hai. 3° mein saath mein alkene (elimination) bhi ban sakta hai.":"Best method: both by-products are gases, so the chloride is pure. A 3° alcohol may also give some alkene (elimination).","SOCl₂ ko –OH group chahiye.":"SOCl₂ needs an –OH group.","Alcohol aur bromine water.":"Alcohol and bromine water.","Bromine ka bhoora-orange rang waisa hi.":"The brown-orange colour of bromine stays.","Alkene (jaise ethene) ya phenol lo: Br₂ water ka rang udega. Phenol safed precipitate bhi deta hai.":"Use an alkene (such as ethene) or phenol: bromine water is decolourised. Phenol also gives a white precipitate.","Br₂ ka addition C=C ya C≡C par hota hai. Is alcohol mein sirf single bonds hain.":"Br₂ adds to C=C or C≡C. This alcohol has only single bonds.","Phenol jaisa electron-rich benzene ring bhi nahi hai, jahan substitution ho sake.":"It also has no electron-rich benzene ring where substitution could occur.","Bromine water ka rang udta hai aur safed precipitate banta hai.":"Bromine water is decolourised and a white precipitate forms.","Benzene ring ka C–H bond tootta hai, us carbon par naya group judta hai (electrophilic substitution).":"A ring C–H bond breaks and a new group joins that carbon (electrophilic substitution).","Br₂ water mein tribromo, par CS₂ ya CHCl₃ mein kam temperature par monobromo.":"Bromine water gives tribromo; cold CS₂ or CHCl₃ gives monobromo.","–OH ring ko bahut activate karta hai.":"–OH strongly activates the ring.","Paani mein phenoxide ion banta hai, jo aur bhi reactive hai. Ortho, ortho aur para teeno jagah Br lagta hai.":"In water the even more reactive phenoxide ion forms. Br enters both ortho positions and the para position.","2,4,6-Tribromophenol, safed precipitate":"2,4,6-Tribromophenol, white precipitate","Anisole ya phenol lo.":"Use anisole or phenol.","Ether mein C=C ya activated ring nahi hai.":"The ether has no C=C and no activated ring.","Br₂ ke paas attack karne ki jagah nahi.":"Br₂ has nowhere to attack.","Bromine ka rang udta hai.":"The colour of bromine disappears.","–OCH₃ ring ko activate karta hai, bromination hota hai. Saaf product ke liye Br₂ in CH₃COOH lete hain.":"–OCH₃ activates the ring and bromination occurs. For a clean product Br₂ in CH₃COOH is used.","Alcohol, I₂ aur NaOH solution (ya NaOI).":"Alcohol, I₂ and NaOH solution (or NaOI).","Halka garam (lagbhag 333 K).":"Gently warm (about 333 K).","Koi peela precipitate nahi.":"No yellow precipitate.","Ethanol, propan-2-ol, ethanal ya propanone lo: peela CHI₃ banega.":"Use ethanol, propan-2-ol, ethanal or propanone: yellow CHI₃ forms.","Iodoform test ke liye CH₃–CH(OH)– group (ya CH₃CO– group) chahiye.":"The iodoform test needs a CH₃–CH(OH)– group (or CH₃CO–).","Methanol mein alpha carbon par koi CH₃ nahi juda. Woh oxidise hokar HCHO banta hai, jisme CH₃CO– nahi hota.":"Methanol has no CH₃ on the alpha carbon. It oxidises to HCHO, which has no CH₃CO–.","Peela precipitate (iodoform).":"Yellow precipitate (iodoform).","Carbon–carbon bond tootta hai: CH₃ wala hissa CHI₃ banta hai, bacha hissa sodium salt.":"A carbon–carbon bond breaks: the CH₃ part becomes CHI₃, the rest a sodium salt.","CH₃–CH(OH)– pehle CH₃CO– banta hai, phir CH₃ wala hissa CHI₃ ban kar alag ho jata hai.":"CH₃–CH(OH)– first becomes CH₃CO–, then the CH₃ part leaves as CHI₃.","Triiodomethane (iodoform), peela precipitate":"Triiodomethane (iodoform), yellow precipitate","Is 3° alcohol mein CH₃ hain, par alpha carbon par H nahi hai. Isliye I₂ + NaOH use CH₃CO– mein oxidise nahi kar sakta.":"This 3° alcohol has CH₃ groups but no H on the alpha carbon, so I₂ + NaOH cannot oxidise it to CH₃CO–.","Peela CHI₃ nahi banta.":"No yellow CHI₃ forms.","Ethanol, propan-2-ol, propanone ya acetophenone lo.":"Use ethanol, propan-2-ol, propanone or acetophenone.","Iodoform banne ke liye CH₃CO– ya CH₃CH(OH)– group chahiye.":"Iodoform formation needs a CH₃CO– or CH₃CH(OH)– group.","Phenol mein koi CH₃ group nahi hai.":"Phenol has no CH₃ group.","Iodoform ke liye CH₃CO– ya CH₃CH(OH)– group chahiye.":"Iodoform needs a CH₃CO– or CH₃CH(OH)– group.","Acid aur ester banane wale":"Acids and ester makers","Zyada alcohol aur conc. H₂SO₄.":"Excess alcohol and conc. H₂SO₄.","Ether ki meethi gandh.":"Sweet smell of an ether.","Ek molecule ka O–H aur doosre molecule ka C–O bond tootta hai. Dono ke beech naya C–O bond banta hai.":"The O–H of one molecule and the C–O of another break. A new C–O bond joins them.","Do alcohol molecule judte hain (SN2). Ether banta hai.":"Two alcohol molecules join (SN2) and an ether forms.","Gas nikalti hai (alkene).":"A gas is given off (alkene).","Conc. H₂SO₄, heat. NCERT: 85% H₃PO₄, 440 K par bhi yahi alkene.":"Conc. H₂SO₄, heat. NCERT: 85% H₃PO₄ at 440 K gives the same alkene.","OH aur padosi (beta) carbon ka H nikalte hain, C=C banta hai. Aasani: 3° > 2° > 1°, carbocation stability ki wajah se. 2° aur 3° mein ether ki jagah alkene mukhya product hai.":"OH and an H from the neighbouring (beta) carbon leave and C=C forms. Ease: 3° > 2° > 1°, due to carbocation stability. For 2° and 3° the alkene, not the ether, is the main product.","3° alcohol halki condition mein hi dehydrate ho jata hai. NCERT: 20% H₃PO₄, 358 K.":"A 3° alcohol dehydrates under mild conditions. NCERT: 20% H₃PO₄, 358 K.","Phenol sulphonate ho jata hai.":"Phenol is sulphonated.","Phenol dehydrate nahi hota: ring se H₂O nikalne ka raasta nahi.":"Phenol does not dehydrate: there is no way to remove H₂O from the ring.","Conc. H₂SO₄ ring par sulphonation karta hai.":"Conc. H₂SO₄ sulphonates the ring.","Hydroxybenzenesulphonic acid (o- ya p-)":"Hydroxybenzenesulphonic acid (o- or p-)","Garam conc. HI se C–O bond todo.":"Cleave the C–O bond with hot conc. HI.","Ether conc. H₂SO₄ mein ghul kar oxonium salt banata hai.":"The ether dissolves in conc. H₂SO₄ forming an oxonium salt.","Paani daalne par wahi ether wapas mil jata hai, naya compound nahi.":"Adding water gives the same ether back; no new compound.","Sulphonation hota hai.":"Sulphonation occurs.","Activated ring par o- aur p-sulphonic acid ka mixture.":"A mixture of o- and p-sulphonic acids forms on the activated ring.","Alcohol aur zyada conc. H₂SO₄.":"Alcohol and excess conc. H₂SO₄.","Garam karne par naya compound.":"A new compound on heating.","Methanol mein beta carbon nahi hai, isliye alkene ban hi nahi sakta.":"Methanol has no beta carbon, so no alkene is possible.","OH aur padosi (beta) carbon ka H nikalte hain, C=C banta hai. Aasani: 3° > 2° > 1°, carbocation stability ki wajah se.":"OH and an H from the neighbouring (beta) carbon leave and C=C forms. Ease: 3° > 2° > 1°, due to carbocation stability.","Alcohol, ethanoic acid aur kuch boond conc. H₂SO₄.":"Alcohol, ethanoic acid and a few drops of conc. H₂SO₄.","Heat. Reaction reversible (⇌) hai, paani hataate rehne se ester zyada milta hai.":"Heat. The reaction is reversible (⇌); removing water gives more ester.","Esterification dheema hai. Conc. H₂SO₄ ke saath heat do.":"Esterification is slow. Heat with conc. H₂SO₄.","Phal jaisi meethi gandh.":"A fruity sweet smell.","O–H ka H hatta hai aur CH₃CO (acetyl) group O se judta hai. Ester banta hai.":"The H of O–H leaves and the acetyl group CH₃CO joins O. An ester forms.","O–H ka H hatta hai aur CH₃CO (acetyl) group O se judta hai. Ester banta hai. 3° mein bheed (steric hindrance) se yield bahut kam.":"The H of O–H leaves and the acetyl group CH₃CO joins O. An ester forms. For 3°, crowding makes the yield very low.","Conc. H₂SO₄ ke saath heat chahiye.":"Heat with conc. H₂SO₄ is needed.","Ester banta hai (dheere).":"An ester forms (slowly).","Phenol ka O, acyl group par attack karta hai. Acid chloride ya anhydride se yeh behtar hota hai.":"The O of phenol attacks the acyl group. Acid chlorides or anhydrides work better.","Ester ke liye alcohol ya phenol lo.":"Use an alcohol or phenol to make an ester.","Alcohol aur ethanoic anhydride.":"Alcohol and ethanoic anhydride.","Thoda acid ya pyridine catalyst.":"A little acid or pyridine as catalyst.","Meethi gandh.":"Sweet smell.","Meethi gandh wala ester.":"A sweet-smelling ester.","Salicylic acid ka acetylation aspirin deta hai.":"Acetylation of salicylic acid gives aspirin.","Acetylation: O–H ka H hatta hai, CH₃CO judta hai.":"Acetylation: the H of O–H leaves and CH₃CO joins.","Alcohol, ethanoyl chloride aur pyridine.":"Alcohol, ethanoyl chloride and pyridine.","Meethi gandh. Pyridine HCl ko sokh leta hai.":"Sweet smell. Pyridine absorbs the HCl.","Ester banta hai.":"An ester forms.","Pyridine HCl ko hata kar reaction aage dhakelta hai.":"Pyridine removes HCl and pushes the reaction forward.","Ester ke liye alcohol ya phenol lo. Anisole par ring acylation ke liye AlCl₃ chahiye.":"Use an alcohol or phenol for an ester. Ring acylation of anisole needs AlCl₃.","Oxidising aur reducing":"Oxidising and reducing","Alcohol aur PCC (pyridinium chlorochromate).":"Alcohol and PCC (pyridinium chlorochromate).","CH₂Cl₂ solvent, bina paani. Isi wajah se aldehyde aage acid nahi banta.":"CH₂Cl₂ solvent, no water. That is why the aldehyde is not oxidised further.","Orange PCC bhoora ho jata hai.":"Orange PCC turns brown.","O–H ka H aur alpha C–H ka H hatte hain, C=O banta hai.":"The H of O–H and an alpha C–H leave and C=O forms.","1° alcohol se aldehyde.":"A 1° alcohol gives an aldehyde.","2° alcohol se ketone. Ketone aasani se aage oxidise nahi hota.":"A 2° alcohol gives a ketone, which is not easily oxidised further.","Rang wahi rehta hai.":"The colour does not change.","1° ya 2° alcohol lo. 3° ko Cu, 573 K par bhejo to alkene banega.":"Use a 1° or 2° alcohol. Over Cu at 573 K a 3° alcohol gives an alkene.","Alcohol oxidation mein O–H ka H aur alpha carbon ka H, dono hatte hain, tab C=O banta hai.":"Oxidation removes the H of O–H and an H of the alpha carbon, then C=O forms.","3° alcohol ke alpha carbon par koi H nahi hai, teeno jagah CH₃ hai.":"The alpha carbon of this 3° alcohol has no H; all three places hold CH₃.","C=O banane ke liye C–C bond todna padega, jo is condition mein nahi tootta.":"Making C=O would need a C–C bond to break, which does not happen here.","Phenol ko chromic acid se oxidise karo: benzoquinone banta hai.":"Oxidise phenol with chromic acid: benzoquinone forms.","PCC 1° aur 2° alcohol ke alpha C–H ko oxidise karta hai.":"PCC oxidises the alpha C–H of 1° and 2° alcohols.","Ether ke liye PCC koi aasan oxidation raasta nahi deta.":"PCC offers an ether no easy route to oxidation.","Alcohol, K₂Cr₂O₇ aur dilute H₂SO₄.":"Alcohol, K₂Cr₂O₇ and dilute H₂SO₄.","Garam karne se tez hoti hai. Orange Cr₂O₇²⁻ se hara Cr³⁺ banta hai.":"Faster on heating. Orange Cr₂O₇²⁻ becomes green Cr³⁺.","Orange se hara rang. CO₂ nikalti hai.":"Orange turns green. CO₂ is given off.","Saare C–H, C–C aur C–O bond tootte hain. CO₂ aur H₂O bante hain.":"All C–H, C–C and C–O bonds break. CO₂ and H₂O form.","Pehle HCHO, phir HCOOH, aur HCOOH bhi oxidise hokar CO₂ ban jata hai.":"First HCHO, then HCOOH, and HCOOH is oxidised on to CO₂.","Orange se hara rang. Sirke jaisi gandh.":"Orange turns green. Vinegar-like smell.","O–H aur alpha C–H bond tootte hain, C=O banta hai. Phir us carbon par ek aur OH judta hai: –COOH.":"O–H and alpha C–H bonds break and C=O forms. Then another OH joins that carbon: –COOH.","1° alcohol pehle aldehyde banta hai, phir strong oxidiser use acid bana deta hai.":"A 1° alcohol first gives the aldehyde, which a strong oxidiser turns into the acid.","Orange se hara rang.":"Orange turns green.","Dhyan do: bahut tez garam acidic condition mein pehle alkene banta hai, phir woh toot kar chhote carbonyl compounds deta hai.":"Note: under very harsh hot acidic conditions an alkene forms first and is then cut into smaller carbonyl compounds.","Orange rang badal kar gehra ho jata hai.":"The orange colour changes to a darker one.","O–H aur para C–H bond tootte hain, do C=O bante hain.":"O–H and the para C–H bonds break and two C=O form.","Chromic acid phenol ko conjugated diketone, benzoquinone, mein oxidise karta hai.":"Chromic acid oxidises phenol to the conjugated diketone benzoquinone.","Normal condition mein ether oxidise nahi hota.":"Ethers are not oxidised under normal conditions.","Alcohol, KMnO₄ aur dilute H₂SO₄.":"Alcohol, KMnO₄ and dilute H₂SO₄.","Heat. Purple MnO₄⁻ se lagbhag berang Mn²⁺ banta hai.":"Heat. Purple MnO₄⁻ becomes nearly colourless Mn²⁺.","Yahan heat do.":"Heat is needed here.","Purple rang ud jata hai. CO₂ nikalti hai.":"The purple colour disappears. CO₂ is given off.","Purple rang ud jata hai. Sirke jaisi gandh.":"The purple colour disappears. Vinegar-like smell.","Purple rang ud jata hai.":"The purple colour disappears.","Purple rang udta hai.":"The purple colour fades.","Strong oxidiser ring ko hi todne lagta hai.":"A strong oxidiser starts to break the ring itself.","LiAlH₄ aur alcohol (yeh galti se mix hone wala case hai).":"LiAlH₄ and an alcohol (a case of accidental mixing).","Room temperature. LiAlH₄ hamesha dry ether mein rakhte hain.":"Room temperature. LiAlH₄ is always kept in dry ether.","Tez H₂ bubbles.":"Brisk H₂ bubbles.","Alcohol reduce nahi hota, par uska acidic H, hydride se H₂ banata hai. Isliye LiAlH₄ ko sookhe ether mein use karte hain.":"The alcohol is not reduced, but its acidic H gives H₂ with hydride. That is why LiAlH₄ is used in dry ether.","Acidic O–H hydride se H₂ banata hai. Ring reduce nahi hoti.":"The acidic O–H gives H₂ with hydride. The ring is not reduced.","Alcohol, H₂ gas aur Ni.":"Alcohol, H₂ gas and Ni.","Ni catalyst, heat ya pressure se bhi kuch nahi.":"Ni catalyst; even heat or pressure does nothing.","Aldehyde ya ketone lo: H₂ + Ni se alcohol banega. Alcohol ko alkane banana ho to HI + red P lo.":"Use an aldehyde or ketone: H₂ + Ni gives an alcohol. To turn an alcohol into an alkane use HI + red P.","H₂ + Ni, C=C, C≡C, C=O jaise multiple bonds mein H jodta hai.":"H₂ + Ni adds H to multiple bonds such as C=C, C≡C and C=O.","Alcohol mein sirf single bonds hain, H jodne ki jagah hi nahi.":"An alcohol has only single bonds, so there is no place to add H.","C–O single bond is catalytic hydrogenation mein nahi tootta.":"A C–O single bond does not break in this hydrogenation.","Ring ko hydrogenate karne ke liye heat aur pressure chahiye.":"Hydrogenating the ring needs heat and pressure.","Cyclohexanol banta hai.":"Cyclohexanol forms.","Ring ke teen C=C mein H judta hai.":"H adds to the three C=C of the ring.","Ni par high temperature aur pressure mein aromatic ring bhi hydrogenate hoti hai.":"At high temperature and pressure over Ni even the aromatic ring is hydrogenated.","C–O single bond catalytic hydrogenation mein nahi tootta.":"A C–O single bond does not break in catalytic hydrogenation.","Alcohol aur paani.":"Alcohol and water.","Saaf, ek hi parat wala mixture.":"A clear, single-layer mixture.","Alkene + H₂O (acid catalyst) se alcohol banta hai, yeh ulti disha ki reaction hai.":"An alcohol is made from alkene + H₂O (acid catalyst); that runs in the other direction.","Chhote alcohol paani mein har anupaat mein ghul jate hain, kyunki dono ke beech hydrogen bonding hoti hai.":"Small alcohols mix with water in all proportions because of hydrogen bonding.","Ghulna physical change hai, naya compound nahi banta.":"Dissolving is a physical change; no new compound forms.","H⁺ ki adla-badli hoti hai, par wapas wahi molecules milte hain.":"H⁺ is exchanged, but the same molecules result.","Phenol paani mein sirf thoda ghulta hai: bada benzene ring paani se hydrogen bond nahi banata.":"Phenol is only slightly soluble in water: the large ring cannot hydrogen bond with water.","Bahut thoda ionise hota hai, par naya stable compound nahi banta.":"It ionises very slightly but no new stable compound forms.","Zyadatar alag parat.":"Mostly a separate layer.","Dilute acid, pressure aur heat se ether dheere hydrolyse hota hai.":"With dilute acid, pressure and heat an ether hydrolyses slowly.","Ether paani se thoda hydrogen bond banata hai aur thoda ghulta hai.":"An ether forms some hydrogen bonds with water and dissolves a little.","Normal condition mein C–O bond paani se nahi tootta.":"Water does not break the C–O bond under normal conditions.","O₂ (jalao)":"O₂ (burn)","Alcohol aur hawa (O₂).":"Alcohol and air (O₂).","Aag. Poora combustion tabhi jab O₂ kaafi ho.":"Flame. Combustion is complete only with enough O₂.","Jalne ke liye aag chahiye. Heat do.":"Burning needs a flame. Press Heat.","Neeli lau, CO₂ aur paani.":"Blue flame, CO₂ and water.","Poora combustion: saare C–C aur C–H bond tootte hain.":"Complete combustion: all C–C and C–H bonds break.","Hawa mein dheere-dheere gulabi ya bhoora rang.":"Slowly turns pink or brown in air.","Hawa ka O₂ phenol ko dheere oxidise karke rangeen quinones ka mixture banata hai.":"O₂ of air slowly oxidises phenol to a mixture of coloured quinones.","Dhuen wali (sooty) lau.":"Sooty flame.","Saare bond tootte hain.":"All bonds break.","Poora combustion. Hawa kam ho to carbon ka dhuan.":"Complete combustion. With little air, black smoke of carbon.","Dikhta kuch nahi, par khatra.":"Nothing visible, but dangerous.","Hawa aur roshni mein ether dheere explosive peroxide banata hai. Isliye ether band, gehri bottle mein rakhte hain.":"In air and light an ether slowly forms explosive peroxides. So it is kept closed in dark bottles.","Tez lau.":"A brisk flame.","Ether bahut jwalansheel hai.":"Ether is highly flammable.","Dhuen wali lau.":"A sooty flame.","Compound aur conc. hydroiodic acid.":"Compound and conc. hydroiodic acid.","Alcohol: room temperature se halka garam. Ether: high temperature.":"Alcohol: room temperature to gentle warming. Ether: high temperature.","Alkyl iodide ki alag parat.":"A separate layer of alkyl iodide.","C–O bond tootta hai, I judta hai. HI sabse reactive hydrogen halide hai.":"The C–O bond breaks and I joins. HI is the most reactive hydrogen halide.","Phenol aur CH₃I.":"Phenol and CH₃I.","Yahan C₆H₅I kabhi nahi banta. Yeh sabse zyada pucha jane wala trap hai.":"C₆H₅I is never formed here. This is the most commonly set trap.","Phenol aur ring wale":"Phenol and ring reagents","Compound aur CS₂ (ya CHCl₃) mein Br₂.":"Compound and Br₂ in CS₂ (or CHCl₃).","Kam temperature (273 K).":"Low temperature (273 K).","Phenol ya anisole lo.":"Use phenol or anisole.","Yeh reaction benzene ring ya phenoxide ion par hoti hai.":"This reaction occurs on a benzene ring or a phenoxide ion.","Is alcohol mein ring hi nahi hai.":"This alcohol has no ring.","Monobromophenol banta hai.":"A monobromophenol forms.","Kam polar solvent mein phenoxide ion nahi banta, isliye sirf ek Br lagta hai. Lewis acid ki zarurat nahi.":"In a weakly polar solvent no phenoxide forms, so only one Br enters. No Lewis acid is needed.","o-Bromophenol aur p-Bromophenol (para zyada)":"o-Bromophenol and p-Bromophenol (mostly para)","Br₂ ko attack karne ke liye C=C ya activated ring chahiye.":"Br₂ needs a C=C or an activated ring to attack.","Br₂ in ethanoic acid, bina FeBr₃.":"Br₂ in ethanoic acid, no FeBr₃.","–OCH₃ ring ko itna activate karta hai ki FeBr₃ ki zarurat nahi.":"–OCH₃ activates the ring so much that FeBr₃ is not needed.","Compound aur dilute nitric acid.":"Compound and dilute nitric acid.","Phenol lo.":"Use phenol.","Alcohol dilute HNO₃ se is temperature par saaf reaction nahi deta.":"An alcohol gives no clean reaction with dilute HNO₃ at this temperature.","Peele-bhoore o- aur p-nitrophenol.":"Yellow-brown o- and p-nitrophenol.","o-Nitrophenol steam volatile hai (intramolecular H-bond). p-isomer nahi (intermolecular H-bond).":"o-Nitrophenol is steam volatile (intramolecular H-bond); the p isomer is not (intermolecular H-bonds).","–OH ortho aur para jagah electron badhata hai.":"–OH increases electron density at ortho and para.","o-Nitrophenol aur p-Nitrophenol":"o-Nitrophenol and p-Nitrophenol","Dilute HNO₃ ether se react nahi karta.":"Dilute HNO₃ does not react with an ether.","Dheere nitration.":"Slow nitration.","Anisole ke saaf nitration ke liye conc. HNO₃ + H₂SO₄ lete hain.":"For clean nitration of anisole use conc. HNO₃ + H₂SO₄.","Compound, conc. HNO₃ aur conc. H₂SO₄.":"Compound, conc. HNO₃ and conc. H₂SO₄.","Nitrating mixture, temperature control ke saath.":"Nitrating mixture with temperature control.","Tez, khatarnak reaction.":"A violent, dangerous reaction.","Alcohol conc. HNO₃ se oxidise hota hai aur nitrate ester bhi bana sakta hai. Lab mein yeh nahi karte.":"Conc. HNO₃ oxidises an alcohol and may form a nitrate ester. This is not done in the lab.","Peela picric acid.":"Yellow picric acid.","Conc. HNO₃ teeno activated jagah nitrate karta hai. Yield kam hoti hai.":"Conc. HNO₃ nitrates all three activated positions. The yield is poor.","Tez, khatarnak oxidation.":"Violent, dangerous oxidation.","Conc. nitrating mixture ether ko oxidise karta hai.":"The nitrating mixture oxidises the ether.","o- aur p-nitroanisole.":"o- and p-nitroanisole.","–OCH₃ ortho/para director hai.":"–OCH₃ is an ortho/para director.","o-Nitroanisole aur p-Nitroanisole":"o-Nitroanisole and p-Nitroanisole","Compound, chloroform aur aqueous NaOH; baad mein dilute acid.":"Compound, chloroform and aqueous NaOH; then dilute acid.","Lagbhag 340 K, phir H⁺.":"About 340 K, then H⁺.","Phenol lo: salicylaldehyde banega.":"Use phenol: salicylaldehyde forms.","Alcohol mein ring nahi, isliye –CHO lagne ki jagah nahi.":"An alcohol has no ring, so there is no place for –CHO.","Salicylaldehyde (acid daalne ke baad).":"Salicylaldehyde (after adding acid).","Electrophile :CCl₂ hai. CCl₄ lene par salicylic acid milta hai.":"The electrophile is :CCl₂. With CCl₄ salicylic acid is obtained.","CHCl₃ + NaOH se :CCl₂ (dichlorocarbene) electrophile banta hai, jo ortho jagah attack karta hai.":"CHCl₃ + NaOH make the electrophile :CCl₂ (dichlorocarbene), which attacks ortho.","Reimer-Tiemann ke liye phenol lo (free –OH chahiye).":"For Reimer-Tiemann use phenol (a free –OH is needed).","NaOH, CO₂, phir H⁺":"NaOH, CO₂, then H⁺","Compound, NaOH, CO₂ gas aur dilute acid.":"Compound, NaOH, CO₂ gas and dilute acid.","Lagbhag 400 K aur 4–7 atm, phir H⁺.":"About 400 K and 4–7 atm, then H⁺.","Phenol lo: salicylic acid banega.":"Use phenol: salicylic acid forms.","Alcohol NaOH se phenoxide jaisa ion nahi banata.":"An alcohol does not give a phenoxide-like ion with NaOH.","Phenoxide ion phenol se zyada reactive hai, isliye kamzor electrophile CO₂ bhi attack kar leta hai.":"Phenoxide is more reactive than phenol, so even weak CO₂ attacks it.","Kolbe reaction ke liye phenol lo.":"Use phenol for the Kolbe reaction.","Compound aur neutral FeCl₃ solution.":"Compound and neutral FeCl₃ solution.","Rang halka peela hi rehta hai.":"The colour stays pale yellow.","Phenol lo: baingani rang aayega.":"Use phenol: a violet colour appears.","Violet rang ke liye phenol jaisa (enol) –OH chahiye.":"A violet colour needs a phenolic (enol) –OH.","Alcohol ka alkoxide Fe³⁺ ke saath aisa stable rangeen complex nahi banata.":"An alkoxide does not give such a stable coloured complex with Fe³⁺.","Baingani (violet) rang.":"Violet colour.","Phenol Fe³⁺ ke saath rangeen complex banata hai. Yeh phenol ka pehchaan test hai.":"Phenol forms a coloured complex with Fe³⁺. This is its identification test.","Iron-phenol complex, baingani (violet) rang":"Iron–phenol complex, violet colour","FeCl₃ test phenol deta hai.":"Phenol gives the FeCl₃ test.","Compound, NaOH aur iodomethane.":"Compound, NaOH and iodomethane.","Halka garam.":"Gently warm.","Pehle Na se alkoxide banao, phir CH₃I daalo (Williamson synthesis).":"First make the alkoxide with Na, then add CH₃I (Williamson synthesis).","Alcohol itna acidic nahi ki aqueous NaOH use alkoxide bana de.":"An alcohol is not acidic enough for aqueous NaOH to make its alkoxide.","Alkoxide ke bina SN2 wala Williamson step nahi hota.":"Without the alkoxide the SN2 Williamson step cannot happen.","Anisole banta hai.":"Anisole forms.","O–H aur C–I bond tootte hain, naya O–CH₃ bond banta hai.":"O–H and C–I bonds break and a new O–CH₃ bond forms.","Phenoxide ion CH₃I par SN2 attack karta hai.":"Phenoxide attacks CH₃I by SN2.","Williamson ke liye alkoxide ya phenoxide chahiye.":"Williamson needs an alkoxide or phenoxide.","Compound, chloromethane aur anhydrous AlCl₃.":"Compound, chloromethane and anhydrous AlCl₃.","Anisole ya benzene lo.":"Use anisole or benzene.","Friedel-Crafts ke liye aromatic ring chahiye. AlCl₃ alcohol se complex bana leta hai.":"Friedel-Crafts needs an aromatic ring. AlCl₃ just complexes with the alcohol.","Product kam aur mila-jula.":"Little and mixed product.","AlCl₃ phenol ke O se coordinate ho jata hai, isliye Friedel-Crafts achha nahi chalta.":"AlCl₃ coordinates to the O of phenol, so Friedel-Crafts works poorly.","Friedel-Crafts ke liye aromatic ring chahiye.":"Friedel-Crafts needs an aromatic ring.","Friedel-Crafts alkylation: AlCl₃, CH₃⁺ electrophile banata hai.":"Friedel-Crafts alkylation: AlCl₃ generates the CH₃⁺ electrophile.","4-Methylanisole (mukhya) aur 2-methylanisole":"4-Methylanisole (major) and 2-methylanisole","Compound, ethanoyl chloride aur anhydrous AlCl₃.":"Compound, ethanoyl chloride and anhydrous AlCl₃.","AlCl₃ ke saath phenyl ester aur ring acylation dono ho sakte hain.":"With AlCl₃ both phenyl ester and ring acylation can occur.","4-Methoxyacetophenone (mukhya) aur ortho isomer":"4-Methoxyacetophenone (major) and ortho isomer","Haloalkanes aur Haloarenes":"Haloalkanes and Haloarenes","Halide chuno, reagent milao: substitution hoga, elimination hoga, ya kuch nahi?":"Pick a halide and add a reagent: substitution, elimination or nothing?","Bromoethane se alkene banao":"Make an alkene from bromoethane","Ek hi halide se nitrile aur isocyanide dono banao":"Make both a nitrile and an isocyanide from one halide","Turant AgBr precipitate dene wala halide dhoondo":"Find the halide that gives an AgBr precipitate at once","Carbon chain doguni karo":"Double the carbon chain","Chlorobenzene se nucleophilic substitution karane ki koshish karo":"Try nucleophilic substitution on chlorobenzene","Chlorobenzene se phenol ka raasta dhoondo":"Find the route from chlorobenzene to phenol","Nucleophile wale":"Nucleophiles","Halide aur paani mein KOH.":"Halide and KOH in water.","Garam (3° halide room temperature par bhi).":"Warm (3° halides even at room temperature).","Methyl, 1° aur 2° halide ko aqueous KOH ke saath garam karna padta hai.":"Methyl, 1° and 2° halides must be heated with aqueous KOH.","Alcohol banta hai.":"An alcohol forms.","C–Br bond tootta hai aur usi carbon par naya bond banta hai (nucleophilic substitution).":"The C–Br bond breaks and a new bond forms on the same carbon (nucleophilic substitution).","OH⁻ nucleophile hai. Paani wala solution substitution ko favour karta hai.":"OH⁻ is the nucleophile. A watery solution favours substitution.","Methyl aur 1° halide: SN2. Nucleophile Br ke ulti taraf se attack karta hai, ek hi step mein.":"Methyl and 1° halides: SN2. The nucleophile attacks from the side opposite Br, in one step.","2° halide: reagent aur solvent ke hisaab se SN2 ya SN1.":"2° halide: SN2 or SN1 depending on reagent and solvent.","3° halide: SN1. Pehle C–Br tootkar stable 3° carbocation banta hai, phir nucleophile judta hai.":"3° halide: SN1. C–Br breaks first to a stable 3° carbocation, then the nucleophile adds.","Normal condition mein bilkul nahi. 623 K aur 300 atm chahiye.":"Not at all under normal conditions. It needs 623 K and 300 atm.","Phenoxide banta hai; acid daalne par phenol.":"Phenoxide forms; acid then gives phenol.","C–Cl bond tootta hai, C–O banta hai.":"C–Cl breaks and C–O forms.","623 K aur 300 atm. Sirf test tube garam karne se nahi hoga.":"623 K and 300 atm. Heating a test tube is not enough.","Bahut drastic condition mein hi C–Cl bond tootta hai (Dow process).":"C–Cl breaks only under very drastic conditions (Dow process).","Halide aur paani.":"Halide and water.","Heat se tez.":"Faster on heating.","1° aur 2° halide paani se bahut dheere react karte hain. Heat do.":"1° and 2° halides react very slowly with water. Heat it.","Dheere alcohol.":"Alcohol, slowly.","Paani kamzor nucleophile hai.":"Water is a weak nucleophile.","2-Bromobutane chiral hai: SN2 se configuration ulti (inversion), SN1 se racemic mixture.":"2-Bromobutane is chiral: SN2 inverts the configuration, SN1 gives a racemic mixture.","Aasani se alcohol.":"Alcohol forms easily.","o- ya p- jagah par –NO₂ lagane se yeh reaction aasan hoti hai. Ya NaOH ke saath 623 K, 300 atm lagta hai.":"A –NO₂ group at o or p makes this easier. Otherwise NaOH needs 623 K, 300 atm.","Cl ka lone pair ring ke π electrons ke saath resonance karta hai, isliye C–Cl mein double bond jaisa character hai.":"A lone pair on Cl is in resonance with the ring's π electrons, so C–Cl has double-bond character.","Cl wala carbon sp² hai: bond chhota (169 pm) aur mazboot hai.":"The carbon holding Cl is sp²: the bond is short (169 pm) and strong.","SN1 nahi hota kyunki phenyl cation unstable hai.":"No SN1, because the phenyl cation is unstable.","Electron-rich ring, electron-rich nucleophile ko door dhakelti hai, isliye SN2 bhi nahi.":"The electron-rich ring repels the electron-rich nucleophile, so no SN2 either.","Halide aur sodium methoxide (methanol mein).":"Halide and sodium methoxide (in methanol).","Ether banta hai.":"An ether forms.","Williamson synthesis: alkoxide ion SN2 attack karta hai.":"Williamson synthesis: the alkoxide ion attacks by SN2.","C–Br bond aur beta carbon ka C–H bond tootta hai. C=C double bond banta hai.":"C–Br and a beta C–H bond break and a C=C double bond forms.","Williamson synthesis ke liye halide 1° lo. 3° halide se sirf alkene.":"For Williamson use a 1° halide. A 3° halide gives only alkene.","CH₃O⁻ nucleophile ke saath strong base bhi hai.":"CH₃O⁻ is a strong base as well as a nucleophile.","2° aur 3° halide mein elimination, substitution par bhaari padta hai.":"With 2° and 3° halides elimination outweighs substitution.","Halide aur NaI.":"Halide and NaI.","NaBr ka safed precipitate.":"White precipitate of NaBr.","Finkelstein reaction: NaBr acetone mein nahi ghulta, isliye equilibrium aage jata hai.":"Finkelstein reaction: NaBr is insoluble in acetone, so the equilibrium moves forward.","Bahut kam badlav.":"Very little change.","Substitution aur elimination dono raaste chalte hain.":"Both substitution and elimination routes operate.","Finkelstein SN2 par chalta hai. 3° carbon bheed ki wajah se SN2 nahi deta.":"Finkelstein goes by SN2. A crowded 3° carbon does not undergo SN2.","Halide aur AgF (ya Hg₂F₂, CoF₂, SbF₃).":"Halide and AgF (or Hg₂F₂, CoF₂, SbF₃).","Swarts reaction ke liye heat chahiye.":"The Swarts reaction needs heat.","Swarts reaction: alkyl fluoride banane ka tarika.":"Swarts reaction: the way to make alkyl fluorides.","Silver bromide (halka peela precipitate)":"Silver bromide (pale yellow precipitate)","Halide aur ethanol mein NH₃, zyada maatra mein.":"Halide and a large excess of NH₃ in ethanol.","1° amine banta hai.":"A 1° amine forms.","Bana amine bhi nucleophile hai, isliye 2°, 3° amine aur quaternary salt bhi bante hain. Zyada NH₃ se 1° amine zyada.":"The amine formed is also a nucleophile, so 2°, 3° amines and quaternary salts form too. Excess NH₃ favours the 1° amine.","Ammonolysis: NH₃ ka lone pair attack karta hai.":"Ammonolysis: the lone pair of NH₃ attacks.","Mukhya taur par alkene (gas).":"Mainly alkene (gas).","3° carbon teen CH₃ se ghira hai, isliye SN2 nahi ho sakta.":"The 3° carbon is surrounded by three CH₃, so SN2 is impossible.","NH₃ base ki tarah beta H le leta hai.":"NH₃ acts as a base and takes a beta H.","Halide aur alcoholic KCN.":"Halide and alcoholic KCN.","Nitrile banta hai.":"A nitrile forms.","KCN se nitrile (R–CN), AgCN se isocyanide (R–NC). Ek carbon badhane ka tarika: KCN.":"KCN gives the nitrile (R–CN), AgCN the isocyanide (R–NC). KCN is a way to add one carbon.","KCN ionic hai. CN⁻ carbon ki taraf se judta hai kyunki C–C bond zyada mazboot.":"KCN is ionic. CN⁻ joins through carbon because the C–C bond is stronger.","CN⁻ base ki tarah kaam karke alkene deta hai.":"CN⁻ acts as a base and gives an alkene.","Halide aur AgCN.":"Halide and AgCN.","Alcohol mein garam.":"Warm in alcohol.","Isocyanide (bahut buri gandh).":"Isocyanide (very foul smell).","AgCN covalent hai, isliye N ka lone pair attack karta hai.":"AgCN is covalent, so the lone pair on N attacks.","3° halide mein carbocation aur elimination dono chalte hain.":"With a 3° halide both carbocation and elimination routes operate.","Halide aur KNO₂.":"Halide and KNO₂.","Solvent mein halka garam.":"Gently warm in solvent.","NO₂⁻ ambident nucleophile hai. Ionic KNO₂ mein O se judta hai.":"NO₂⁻ is an ambident nucleophile. With ionic KNO₂ it joins through O.","NO₂⁻ ke saath mukhya raasta elimination hai.":"With NO₂⁻ the main route is elimination.","Halide aur AgNO₂.":"Halide and AgNO₂.","AgNO₂ covalent hai, N se judta hai.":"AgNO₂ is covalent and joins through N.","3° halide ke saath nitrite aur nitro dono, aur alkene bhi.":"A 3° halide gives both nitrite and nitro compound, and also alkene.","Halide aur silver ethanoate.":"Halide and silver ethanoate.","Carboxylate ion nucleophile hai.":"The carboxylate ion is the nucleophile.","Ester kam, alkene zyada.":"Little ester, mostly alkene.","3° halide elimination ki taraf jata hai.":"A 3° halide leans towards elimination.","Halide aur ethanol-paani mein AgNO₃.":"Halide and AgNO₃ in ethanol-water.","Room temperature ya halka garam.":"Room temperature or gentle warming.","Room temperature par bahut dheere. Garam karo.":"Very slow at room temperature. Heat it.","Garam karne par halka peela precipitate.":"Pale yellow precipitate on heating.","AgCl safed, AgBr halka peela, AgI peela: halogen ki pehchaan.":"AgCl white, AgBr pale yellow, AgI yellow: identifies the halogen.","C–Br tootne se Br⁻ milta hai jo Ag⁺ se AgBr banata hai.":"Breaking C–Br releases Br⁻, which gives AgBr with Ag⁺.","Turant halka peela precipitate.":"Pale yellow precipitate at once.","Koi precipitate nahi.":"No precipitate.","Alkyl halide lo: silver halide ka precipitate aayega.":"Use an alkyl halide: a silver halide precipitate appears.","AgCl ka precipitate tabhi banega jab Cl⁻ ion mile.":"AgCl precipitates only if Cl⁻ is available.","Chlorobenzene ka C–Cl bond nahi tootta, isliye free Cl⁻ nahi milta.":"The C–Cl bond of chlorobenzene does not break, so there is no free Cl⁻.","Base, metal aur reducing":"Bases, metals and reducing agents","Halide aur ethanol mein KOH.":"Halide and KOH in ethanol.","Bromoethane ya usse bada halide lo.":"Use bromoethane or a larger halide.","Elimination ke liye beta carbon (padosi carbon) par H chahiye.":"Elimination needs an H on a beta (neighbouring) carbon.","CH₃Br mein sirf ek carbon hai: beta carbon hai hi nahi.":"CH₃Br has only one carbon, so there is no beta carbon.","Alcoholic KOH ke saath garam karo.":"Heat with alcoholic KOH.","Saytzeff: double bond wale carbons par zyada alkyl group wala alkene mukhya.":"Saytzeff: the alkene with more alkyl groups on the double bond is major.","Alcohol mein C₂H₅O⁻ strong base banta hai, jo beta H kheenchta hai.":"In alcohol the strong base C₂H₅O⁻ forms and pulls off a beta H.","Saytzeff rule: zyada substituted alkene (but-2-ene) mukhya product; but-1-ene kam banta hai.":"Saytzeff rule: the more substituted alkene (but-2-ene) is major; but-1-ene forms less.","Alkyl halide lo: alcoholic KOH se alkene banega.":"Use an alkyl halide: alcoholic KOH gives an alkene.","Elimination ke liye sp³ carbon par halogen aur padosi H chahiye.":"Elimination needs halogen on an sp³ carbon with a neighbouring H.","Chlorobenzene mein HCl nikalne se benzyne jaisa bahut unstable species banta.":"Removing HCl from chlorobenzene would give a very unstable benzyne-like species.","Halide aur LiAlH₄.":"Halide and LiAlH₄.","H⁻ nucleophile Br ko hata deta hai (reduction).":"The H⁻ nucleophile displaces Br (reduction).","Hydride base ki tarah beta H le leta hai.":"Hydride acts as a base and takes a beta H.","Mg ghul kar Grignard reagent banata hai.":"Mg dissolves to give a Grignard reagent.","C–Br bond tootta hai, C–Mg aur Mg–Br bante hain.":"C–Br breaks; C–Mg and Mg–Br form.","Dry ether. Zara sa paani bhi Grignard ko alkane bana dega.":"Dry ether. A trace of water turns the Grignard reagent into an alkane.","Mg, C–Br bond ke beech ghus jata hai.":"Mg inserts into the C–Br bond.","Carbon par ab negative charge jaisa character aa jata hai (polarity ulti).":"Carbon now behaves as if negative (polarity reversed).","Mg ghulta hai, Grignard banta hai.":"Mg dissolves and a Grignard reagent forms.","C–Cl bond tootta hai, C–Mg aur Mg–Cl bante hain.":"C–Cl breaks; C–Mg and Mg–Cl form.","Dry THF (aryl chloride ke liye ether se behtar), bina paani.":"Dry THF (better than ether for aryl chlorides), no water.","Mg, C–Cl ke beech ghus jata hai.":"Mg inserts into the C–Cl bond.","Halide aur sodium.":"Halide and sodium.","Doguna carbon wala alkane.":"An alkane with twice the carbons.","Dono C–Br bond tootte hain, naya C–C bond banta hai.":"Both C–Br bonds break and a new C–C bond forms.","Do alag halide mix karne par teen alkane ka mixture, isliye Wurtz symmetrical alkane ke liye.":"Two different halides give a mixture of three alkanes, so Wurtz suits symmetrical alkanes.","Wurtz reaction: do alkyl group jud jate hain.":"Wurtz reaction: two alkyl groups join.","Alkane aur alkene ka mixture.":"A mixture of alkane and alkene.","3° halide mein coupling ki jagah elimination jaise side reactions zyada hote hain.":"With 3° halides side reactions such as elimination dominate over coupling.","Biphenyl banta hai.":"Biphenyl forms.","Dono C–Cl bond tootte hain, naya C–C bond banta hai.":"Both C–Cl bonds break and a new C–C bond forms.","Fittig reaction: do aryl group jud jate hain.":"Fittig reaction: two aryl groups join.","Halide, chloromethane aur sodium.":"Halide, chloromethane and sodium.","Kai alkanes ka mixture.":"A mixture of several alkanes.","Do alag alkyl halide Wurtz mein teen tarah se judte hain. Saaf product nahi milta.":"Two different alkyl halides couple in three ways. No clean product.","Toluene banta hai.":"Toluene forms.","C–Cl bonds tootte hain, aryl–CH₃ bond banta hai.":"The C–Cl bonds break and an aryl–CH₃ bond forms.","Wurtz-Fittig reaction: aryl aur alkyl group judte hain.":"Wurtz-Fittig reaction: an aryl and an alkyl group join.","Ring wale (electrophilic)":"Ring reagents (electrophilic)","Compound, Cl₂ aur anhydrous FeCl₃.":"Compound, Cl₂ and anhydrous FeCl₃.","Andhere mein.":"In the dark.","Chlorobenzene lo.":"Use chlorobenzene.","Yeh reaction benzene ring par electrophilic substitution hai.":"This is electrophilic substitution on a benzene ring.","Is haloalkane mein ring ya π electrons nahi hain.":"This haloalkane has no ring or π electrons.","Ring ka para C–H bond tootta hai, naya group judta hai (electrophilic substitution).":"The para C–H of the ring breaks and a new group joins (electrophilic substitution).","Cl deactivating hai phir bhi o/p director: yeh favourite sawaal hai.":"Cl is deactivating yet o/p directing: a favourite question.","FeCl₃ Cl⁺ electrophile banata hai.":"FeCl₃ generates the Cl⁺ electrophile.","Cl ortho/para director hai (resonance), par thoda deactivating (−I effect), isliye benzene se dheere react karta hai.":"Cl is ortho/para directing (resonance) but slightly deactivating (−I), so it reacts more slowly than benzene.","1,4-Dichlorobenzene (mukhya) aur 1,2-isomer":"1,4-Dichlorobenzene (major) and 1,2-isomer","Compound aur nitrating mixture.":"Compound and nitrating mixture.","Temperature control ke saath.":"With temperature control.","H₂SO₄, HNO₃ se NO₂⁺ banata hai.":"H₂SO₄ turns HNO₃ into NO₂⁺.","1-Chloro-4-nitrobenzene (mukhya) aur 2-isomer":"1-Chloro-4-nitrobenzene (major) and 2-isomer","Compound aur conc. H₂SO₄.":"Compound and conc. H₂SO₄.","Sulphonation ke liye garam conc. H₂SO₄.":"Sulphonation needs hot conc. H₂SO₄.","Sulphonic acid banta hai.":"A sulphonic acid forms.","Electrophile SO₃ hai.":"The electrophile is SO₃.","4-Chlorobenzenesulphonic acid (mukhya) aur 2-isomer":"4-Chlorobenzenesulphonic acid (major) and 2-isomer","1-Chloro-4-methylbenzene (mukhya) aur 2-isomer":"1-Chloro-4-methylbenzene (major) and 2-isomer","4-Chloroacetophenone (mukhya) aur 2-isomer":"4-Chloroacetophenone (major) and 2-isomer","Aldehydes, Ketones aur Carboxylic Acids":"Aldehydes, Ketones and Carboxylic Acids","C=O wale compounds: kaun silver mirror dega, kaun CO₂ nikalega, aur kyun?":"C=O compounds: which gives a silver mirror, which releases CO₂, and why?","Silver mirror banao":"Make a silver mirror","Laal-bhoora precipitate banao":"Make a reddish brown precipitate","CO₂ nikalne wala combination dhoondo (NaHCO₃)":"Find a combination that releases CO₂ (NaHCO₃)","Ketone se Tollens test karke dekho":"Try the Tollens test on a ketone","Benzoic acid se benzene banao":"Make benzene from benzoic acid","Pehchaan ke test":"Identification tests","Compound aur ammoniacal AgNO₃.":"Compound and ammoniacal AgNO₃.","Test tube ki deewar par chandi ka aaina.":"A silver mirror on the wall of the test tube.","Aldehyde ka C–H bond tootta hai, C–O⁻ banta hai.":"The aldehyde C–H breaks and C–O⁻ forms.","Taaza Tollens reagent, halka garam (water bath).":"Fresh Tollens reagent, warm gently (water bath).","Aldehyde aasani se oxidise hota hai: carbonyl carbon par H hai.":"An aldehyde is easily oxidised: its carbonyl carbon carries H.","Ag⁺ khud Ag metal mein reduce ho jata hai.":"Ag⁺ is itself reduced to Ag metal.","Silver metal (chandi ka aaina)":"Silver metal (silver mirror)","Koi silver mirror nahi.":"No silver mirror.","Aldehyde lo. Ketone ke liye iodoform (methyl ketone) ya 2,4-DNP test karo.":"Use an aldehyde. For ketones try iodoform (methyl ketone) or 2,4-DNP.","Ketone ke carbonyl carbon par H nahi hai.":"A ketone has no H on the carbonyl carbon.","Oxidise karne ke liye C–C bond todna padega, jo Tollens jaisa mild oxidiser nahi kar sakta.":"Oxidation would require breaking a C–C bond, which a mild oxidiser like Tollens cannot do.","Aldehyde lo. (Methanoic acid exception hai: usme H hota hai.)":"Use an aldehyde. (Methanoic acid is an exception: it has that H.)","Carboxylic acid pehle hi oxidised stage par hai.":"A carboxylic acid is already in an oxidised state.","Is mein carbonyl carbon par aldehyde wala H nahi hai.":"It has no aldehyde H on the carbonyl carbon.","Compound, Fehling A (CuSO₄) aur B (Rochelle salt + NaOH).":"Compound, Fehling A (CuSO₄) and B (Rochelle salt + NaOH).","Garam.":"Heat.","Fehling test mein garam karna zaroori hai.":"Heating is essential in the Fehling test.","Laal-bhoora precipitate.":"Reddish brown precipitate.","C–H bond tootta hai, C–O⁻ banta hai.":"C–H breaks and C–O⁻ forms.","Aldehyde oxidise hota hai, Cu²⁺ se Cu⁺ banta hai.":"The aldehyde is oxidised and Cu²⁺ becomes Cu⁺.","Cu₂O paani mein nahi ghulta.":"Cu₂O is insoluble in water.","Copper(I) oxide, laal-bhoora precipitate":"Copper(I) oxide, reddish brown precipitate","Neela rang waisa hi.":"The blue colour stays.","Benzaldehyde Tollens test deta hai, Fehling nahi.":"Benzaldehyde gives the Tollens test, not Fehling.","Aromatic aldehyde mein ring ka resonance C=O ko stable karta hai.":"In an aromatic aldehyde ring resonance stabilises C=O.","Fehling jaisa kamzor oxidiser use oxidise nahi kar pata.":"A weak oxidiser like Fehling cannot oxidise it.","Aliphatic aldehyde lo.":"Use an aliphatic aldehyde.","Ketone mein carbonyl carbon par H nahi hai.":"A ketone has no H on the carbonyl carbon.","Mild oxidiser Cu²⁺ ketone ko oxidise nahi kar sakta.":"The mild oxidiser Cu²⁺ cannot oxidise a ketone.","Carboxylic acid aage mild oxidiser se oxidise nahi hota.":"A carboxylic acid is not oxidised further by mild oxidisers.","Aldehyde wala C–H group nahi hai.":"There is no aldehyde C–H group.","Compound aur 2,4-dinitrophenylhydrazine.":"Compound and 2,4-dinitrophenylhydrazine.","Peela-orange-laal precipitate.":"Yellow, orange or red precipitate.","C=O poora tootta hai (O paani ban kar nikalta hai), aur C=N double bond banta hai.":"C=O is broken completely (O leaves as water) and a C=N double bond forms.","N ka lone pair carbonyl carbon par attack karta hai, phir paani nikalta hai (addition-elimination).":"The lone pair on N attacks the carbonyl carbon, then water leaves (addition–elimination).","Aldehyde ka carbonyl carbon kam bheed wala aur zyada δ+ hai, isliye ketone se tez react karta hai.":"The aldehyde carbonyl carbon is less crowded and more δ+, so it reacts faster than a ketone.","Do alkyl/aryl group bheed badhate hain aur δ+ charge kam karte hain, isliye ketone aldehyde se dheere react karta hai.":"Two alkyl/aryl groups add crowding and reduce δ+, so ketones react more slowly than aldehydes.","Aldehyde ya ketone lo.":"Use an aldehyde or ketone.","Carboxylic acid mein –OH ka lone pair C=O ke saath resonance karta hai.":"In a carboxylic acid the –OH lone pair is in resonance with C=O.","Isliye carbonyl carbon kam δ+ hai aur >C=O wale test nahi deta.":"So the carbonyl carbon is less δ+ and does not give the >C=O tests.","Compound, I₂ aur NaOH.":"Compound, I₂ and NaOH.","Peela precipitate nahi.":"No yellow precipitate.","Ethanal, propanone ya acetophenone lo.":"Use ethanal, propanone or acetophenone.","Iodoform ke liye carbonyl carbon se CH₃ juda hona chahiye (CH₃CO–).":"Iodoform needs a CH₃ attached to the carbonyl carbon (CH₃CO–).","Methanal mein CH₃CO– group nahi hai.":"Methanal has no CH₃CO– group.","Peela precipitate.":"Yellow precipitate.","C–C bond tootta hai.":"A C–C bond breaks.","Ethanal akela aldehyde hai jo iodoform deta hai.":"Ethanal is the only aldehyde that gives iodoform.","CH₃CO– group hai.":"It has a CH₃CO– group.","CH₃ ke teeno H iodine se badalte hain, phir CI₃ wala hissa CHI₃ ban kar toot jata hai.":"The three H of CH₃ are replaced by iodine, then the CI₃ part breaks off as CHI₃.","Benzaldehyde mein CH₃CO– group nahi hai.":"Benzaldehyde has no CH₃CO– group.","Methyl ketone pehchaanne ka test.":"The test for methyl ketones.","Methyl ketone lo.":"Use a methyl ketone.","–COCH₃ jaisa dikhne ke bawajood –COOH wala CH₃ iodoform nahi deta.":"Although it looks like –COCH₃, the CH₃ next to –COOH does not give iodoform.","Base mein turant carboxylate ban jata hai, jiske alpha H bahut kam acidic hain.":"In base it becomes carboxylate at once, whose alpha H are hardly acidic.","Compound aur NaHCO₃ solution.":"Compound and NaHCO₃ solution.","Carboxylic acid lo.":"Use a carboxylic acid.","CO₂ nikalne ke liye carbonic acid se strong acid chahiye.":"Releasing CO₂ needs an acid stronger than carbonic acid.","Aldehyde/ketone mein O–H group nahi hai, aur yeh reagent C=O se is tarah react nahi karta.":"Aldehydes and ketones have no O–H, and this reagent does not react with C=O in this way.","CO₂ ke tez bubbles (effervescence).":"Brisk effervescence of CO₂.","O–H bond tootta hai.":"The O–H bond breaks.","Phenol aur alcohol se carboxylic acid pehchaanne ka sabse aasan test.":"The easiest test to tell a carboxylic acid from phenol and alcohol.","Carboxylic acid carbonic acid se strong hai.":"A carboxylic acid is stronger than carbonic acid.","Carboxylate ion resonance se stable hai.":"The carboxylate ion is resonance stabilised.","Addition (C=O par)":"Addition (to C=O)","Compound, HCN aur thoda base. HCN bahut zehrila hai.":"Compound, HCN and a little base. HCN is highly poisonous.","Cyanohydrin banta hai.":"A cyanohydrin forms.","C=O ka π bond tootta hai. Carbon par nucleophile aur oxygen par H judta hai (nucleophilic addition).":"The π bond of C=O breaks. The nucleophile joins carbon and H joins oxygen (nucleophilic addition).","HCN addition base-catalysed hai. Product mein ek carbon badh jata hai.":"HCN addition is base catalysed. The product has one more carbon.","CN⁻ nucleophile hai. Thoda base daalne se CN⁻ zyada milta hai aur reaction tez hoti hai.":"CN⁻ is the nucleophile. A little base gives more CN⁻ and speeds the reaction.","Compound aur saturated sodium hydrogensulphite.":"Compound and saturated sodium hydrogensulphite.","Safed crystals.":"White crystals.","Dilute acid ya alkali se carbonyl compound wapas milta hai: purification ka tarika.":"Dilute acid or alkali gives the carbonyl compound back: used for purification.","Hydrogensulphite ion carbonyl carbon par judta hai.":"The hydrogensulphite ion adds to the carbonyl carbon.","Methanal sodium hydrogensulphite addition product (safed crystal)":"Methanal sodium hydrogensulphite addition product (white crystals)","Ethanal sodium hydrogensulphite addition product (safed crystal)":"Ethanal sodium hydrogensulphite addition product (white crystals)","Benzaldehyde sodium hydrogensulphite addition product (safed crystal)":"Benzaldehyde sodium hydrogensulphite addition product (white crystals)","Propanone sodium hydrogensulphite addition product (safed crystal)":"Propanone sodium hydrogensulphite addition product (white crystals)","Aldehyde ya propanone lo: safed crystalline addition product milega.":"Use an aldehyde or propanone: a white crystalline adduct forms.","Phenyl aur CH₃ dono milkar carbonyl carbon ke paas bahut bheed karte hain.":"Phenyl and CH₃ together crowd the carbonyl carbon.","SO₃Na bada group hai, isliye equilibrium reactant ki taraf rehta hai.":"SO₃Na is large, so the equilibrium lies with the reactants.","CH₃MgBr, phir H₂O":"CH₃MgBr, then H₂O","Compound, Grignard reagent, baad mein paani.":"Compound, Grignard reagent, then water.","HCHO se 1°, doosre aldehyde se 2°, ketone se 3° alcohol.":"HCHO gives 1°, other aldehydes 2°, ketones 3° alcohols.","Pehle dry ether mein Grignard, phir H₂O/H⁺.":"Grignard in dry ether first, then H₂O/H⁺.","CH₃⁻ jaisa carbon carbonyl carbon par attack karta hai.":"The CH₃⁻-like carbon attacks the carbonyl carbon.","Paani daalne par O⁻ ko H milta hai.":"On adding water O⁻ picks up H.","Acid ka H bahut acidic hai.":"The acid H is very acidic.","Grignard pehle acid-base reaction karta hai, C=O par attack nahi.":"The Grignard reagent first does an acid–base reaction; it does not attack C=O.","Acetal banta hai.":"An acetal forms.","C=O ki jagah do C–O single bond bante hain.":"Two C–O single bonds replace C=O.","Dry HCl oxygen ko protonate karke carbon ko aur δ+ banata hai.":"Dry HCl protonates oxygen, making carbon more δ+.","Pehle hemiacetal, phir doosra alcohol judkar acetal.":"First a hemiacetal, then a second alcohol gives the acetal.","Ethylene glycol + dry HCl lo: cyclic ketal banta hai.":"Use ethylene glycol + dry HCl: a cyclic ketal forms.","Ketone monohydric alcohol ke saath ketal bahut kam banata hai.":"A ketone gives very little ketal with a monohydric alcohol.","Bheed aur equilibrium dono reactant ki taraf hain.":"Both crowding and equilibrium favour the reactants.","Compound aur ammonia.":"Compound and ammonia.","Urotropine (safed solid).":"Urotropine (white solid).","Methanal ammonia ke saath ring jaisa pinjra banata hai.":"Methanal forms a cage-like ring with ammonia.","Imine, jo aasani se toot jata hai.":"An imine, which breaks down easily.","Kai raaste ek saath chalte hain.":"Several routes run together.","NH₃ addition-elimination se imine banta hai (>C=NH).":"NH₃ gives an imine (>C=NH) by addition–elimination.","Simple imine unstable hota hai aur aage react karta hai.":"The simple imine is unstable and reacts further.","Room temperature. Garam karne par amide.":"Room temperature. On heating, the amide.","Room temperature par sirf acid-base reaction.":"At room temperature only an acid–base reaction.","Amide banta hai.":"An amide forms.","C–OH bond tootta hai, acyl carbon par naya group judta hai.":"C–OH breaks and a new group joins the acyl carbon.","Pehle ammonium salt, phir tez garam karne par paani nikalta hai.":"First the ammonium salt; strong heating then removes water.","Compound aur hydroxylamine.":"Compound and hydroxylamine.","Oxime banta hai.":"An oxime forms.","Compound aur hydrazine.":"Compound and hydrazine.","Hydrazone banta hai.":"A hydrazone forms.","Compound aur phenylhydrazine.":"Compound and phenylhydrazine.","Phenylhydrazone banta hai.":"A phenylhydrazone forms.","Reduction aur oxidation":"Reduction and oxidation","Compound aur NaBH₄.":"Compound and NaBH₄.","Methanol ya ethanol mein.":"In methanol or ethanol.","Hydride (H⁻) carbonyl carbon par judta hai.":"Hydride (H⁻) adds to the carbonyl carbon.","Aldehyde se 1° alcohol.":"An aldehyde gives a 1° alcohol.","Ketone se 2° alcohol.":"A ketone gives a 2° alcohol.","LiAlH₄ ya B₂H₆ lo: 1° alcohol banega.":"Use LiAlH₄ or B₂H₆: a 1° alcohol forms.","NaBH₄ mild reducing agent hai.":"NaBH₄ is a mild reducing agent.","Acid ka carbonyl carbon resonance ki wajah se kam δ+ hai, aur NaBH₄ pehle acidic H se hi uljhta hai.":"The acid's carbonyl carbon is less δ+ due to resonance, and NaBH₄ only tangles with the acidic H.","Compound aur LiAlH₄.":"Compound and LiAlH₄.","Dry ether, phir H₃O⁺.":"Dry ether, then H₃O⁺.","C=O tootta hai, CH₂OH banta hai.":"C=O breaks and CH₂OH forms.","LiAlH₄ strong hydride donor hai.":"LiAlH₄ is a strong hydride donor.","Compound, H₂ gas aur Ni.":"Compound, H₂ gas and Ni.","Ni ki satah par H₂, C=O mein judta hai.":"On the Ni surface H₂ adds across C=O.","LiAlH₄ ya B₂H₆ lo.":"Use LiAlH₄ or B₂H₆.","Acid ka C=O resonance se stable hai.":"The C=O of an acid is resonance stabilised.","Normal Ni catalyst par hydrogenation nahi hota.":"No hydrogenation over ordinary Ni.","Compound, zinc amalgam aur conc. HCl.":"Compound, zinc amalgam and conc. HCl.","Hydrocarbon banta hai.":"A hydrocarbon forms.","C=O poora tootta hai, do C–H bond bante hain.":"C=O is removed completely and two C–H bonds form.","Acid-sensitive compound ke liye Clemmensen ki jagah Wolff-Kishner.":"For acid-sensitive compounds use Wolff-Kishner instead of Clemmensen.","Clemmensen reduction: C=O seedha CH₂ ban jata hai.":"Clemmensen reduction: C=O becomes CH₂ directly.","Clemmensen aldehyde aur ketone ke C=O ke liye hai.":"Clemmensen reduces the C=O of aldehydes and ketones.","–COOH ka carbonyl is se reduce nahi hota.":"The carbonyl of –COOH is not reduced by it.","KOH, ethylene glycol aur heat chahiye.":"KOH, ethylene glycol and heat are needed.","N₂ ke bubbles aur hydrocarbon.":"N₂ bubbles and a hydrocarbon.","C=O tootta hai, CH₂ banta hai.":"C=O breaks and CH₂ forms.","Pehle hydrazone, phir base aur heat se N₂ nikalta hai.":"First a hydrazone; base and heat then release N₂.","Basic condition mein acid carboxylate ion ban jata hai.":"In base the acid becomes a carboxylate ion.","Carboxylate par hydrazine attack nahi karta.":"Hydrazine does not attack a carboxylate.","Compound aur KMnO₄.":"Compound and KMnO₄.","Acidic ya alkaline, zarurat par heat.":"Acidic or alkaline, heat if needed.","Rang udta hai, CO₂.":"The colour fades, CO₂.","C–H bonds tootte hain.":"C–H bonds break.","Methanal pehle methanoic acid, phir CO₂ tak oxidise hota hai.":"Methanal is oxidised to methanoic acid and on to CO₂.","C–H bond tootta hai, C–OH banta hai.":"C–H breaks and C–OH forms.","Aldehyde aasani se carboxylic acid banta hai.":"An aldehyde is easily oxidised to a carboxylic acid.","Purple rang waisa hi.":"The purple colour stays.","Garam, tez oxidiser se C–C bond tootta hai.":"Hot strong oxidisers break a C–C bond.","Thande mein C–C bond nahi tootta.":"C–C does not break in the cold.","Rang dheere udta hai.":"The colour fades slowly.","Ketone ka C–C bond tootta hai aur kam carbon wale acids ka mixture banta hai.":"A C–C bond of the ketone breaks, giving a mixture of acids with fewer carbons.","Vigorous oxidation mein side chain C–C bond tootta hai; ring bachi rehti hai.":"Vigorous oxidation breaks the side chain C–C bond; the ring survives.","Aldehyde ya 1° alcohol lo: acid banega.":"Use an aldehyde or 1° alcohol: an acid forms.","–COOH pehle hi oxidation ki oonchi stage par hai.":"–COOH is already in a high oxidation state.","Normal condition mein acid aur benzene ring dono KMnO₄ se nahi tootte.":"Under normal conditions KMnO₄ breaks neither the acid nor the benzene ring.","Base, acid aur doosre":"Bases, acids and others","Compound aur dilute NaOH.":"Compound and dilute NaOH.","Thanda: aldol. Garam: condensation.":"Cold: aldol. Hot: condensation.","Conc. NaOH lo: Cannizzaro reaction hogi.":"Use conc. NaOH: the Cannizzaro reaction occurs.","Aldol ke liye alpha carbon par H chahiye.":"Aldol needs an H on the alpha carbon.","Methanal mein alpha H nahi hai, isliye enolate ion nahi banta.":"Methanal has no alpha H, so no enolate forms.","Alpha C–H aur C=O π bond tootte hain, naya C–C bond banta hai.":"The alpha C–H and the C=O π bond break and a new C–C bond forms.","Thande dilute NaOH se aldol; garam karne par aldol condensation product.":"Cold dilute NaOH gives aldol; heating gives the condensation product.","Ek molecule ka enolate doosre ke C=O par attack karta hai.":"The enolate of one molecule attacks the C=O of another.","Alpha C–H tootta hai, naya C–C aur phir C=C banta hai.":"The alpha C–H breaks, a new C–C and then C=C form.","Aldol condensation: pehle aldol, phir garam karne par paani nikalta hai.":"Aldol condensation: first the aldol, then water is lost on heating.","Alpha H acidic hai, base use kheench kar enolate banata hai.":"The alpha H is acidic; the base removes it to give an enolate.","Benzaldehyde mein alpha H nahi hai, isliye enolate ion nahi banta.":"Benzaldehyde has no alpha H, so no enolate forms.","Naya C–C bond banta hai.":"A new C–C bond forms.","Ketone ka bhi aldol hota hai, par dheere.":"Ketones also give aldol, but slowly.","Base alpha H kheenchta hai.":"The base removes an alpha H.","Naya C=C banta hai.":"A new C=C forms.","Ketol se paani nikalta hai.":"The ketol loses water.","Bahut dheere.":"Very slow.","Bade groups ki wajah se thande mein ketol bahut kam banta hai. Heat do.":"Large groups make very little ketol in the cold. Heat it.","Alpha CH₃ se enolate banta hai.":"The enolate forms from the alpha CH₃.","Salt aur paani.":"Salt and water.","Carboxylate ion do barabar resonance structures se stable hai.":"The carboxylate ion is stabilised by two equal resonance structures.","Compound aur 50% NaOH.":"Compound and 50% NaOH.","Ek molecule alcohol, doosra acid ka salt.":"One molecule becomes an alcohol, the other an acid salt.","Ek ka C–H bond tootta hai, doosre par C–H banta hai.":"A C–H breaks in one and a C–H forms in the other.","Alpha H wale aldehyde Cannizzaro nahi, aldol dete hain.":"Aldehydes with alpha H give aldol, not Cannizzaro.","Cannizzaro reaction: alpha H nahi hai.":"Cannizzaro reaction: there is no alpha H.","Hydride ek molecule se doosre par jata hai: ek oxidise, ek reduce (disproportionation).":"Hydride moves from one molecule to the other: one oxidised, one reduced (disproportionation).","Aldol aur resin jaisa mixture.":"Aldol and resin-like mixture.","Alpha H hai, isliye Cannizzaro ki jagah aldol type reactions hote hain.":"It has alpha H, so aldol-type reactions occur instead of Cannizzaro.","HCHO ya benzaldehyde lo.":"Use HCHO or benzaldehyde.","Cannizzaro ke liye aldehyde chahiye jisse hydride transfer ho sake.":"Cannizzaro needs an aldehyde that can transfer hydride.","Ketone ke carbonyl carbon par H hi nahi hai.":"A ketone has no H on its carbonyl carbon.","Compound aur sodium.":"Compound and sodium.","Alcohol ya carboxylic acid lo.":"Use an alcohol or carboxylic acid.","Na se H₂ nikalne ke liye O–H jaisa acidic H chahiye.":"Releasing H₂ with Na needs an acidic H like O–H.","Acid ka O–H H⁺ deta hai.":"The O–H of the acid gives H⁺.","Compound, ethanol aur conc. H₂SO₄.":"Compound, ethanol and conc. H₂SO₄.","Phal jaisi gandh wala ester.":"A fruity-smelling ester.","Reversible hai. Acid ka OH aur alcohol ka H paani banate hain.":"Reversible. The acid's OH and the alcohol's H make water.","Fischer esterification: H⁺ carbonyl oxygen ko protonate karta hai.":"Fischer esterification: H⁺ protonates the carbonyl oxygen.","Alcohol attack karta hai aur paani nikalta hai.":"The alcohol attacks and water leaves.","Compound aur PCl₅.":"Compound and PCl₅.","Dheere reaction.":"Slow reaction.","PCl₅ carbonyl oxygen ko do Cl se badal sakta hai (gem-dichloride). NCERT is unit mein iski equation nahi deta.":"PCl₅ may replace the carbonyl oxygen by two Cl (gem-dichloride). NCERT gives no equation in this unit.","HCl ke dhuen.":"Fumes of HCl.","–OH ki jagah Cl.":"Cl replaces –OH.","Compound aur thionyl chloride.":"Compound and thionyl chloride.","SOCl₂ –OH group ko Cl se badalta hai.":"SOCl₂ replaces an –OH group by Cl.","Aldehyde aur ketone mein –OH group nahi hai.":"Aldehydes and ketones have no –OH group.","Side products gas hain, isliye SOCl₂ best hai.":"The by-products are gases, so SOCl₂ is best.","Compound aur P₂O₅.":"Compound and P₂O₅.","Anhydride banane ke liye do –COOH group chahiye.":"An anhydride needs two –COOH groups.","P₂O₅ ke saath garam karo.":"Heat with P₂O₅.","Ek ka O–H aur doosre ka C–OH tootta hai.":"O–H of one and C–OH of the other break.","Do acid molecules se ek paani nikalta hai.":"Two acid molecules lose one water.","Compound, NaOH aur CaO (3 : 1).":"Compound, NaOH and CaO (3 : 1).","Tez heat.":"Strong heat.","Decarboxylation ke liye –COOH ya uska salt chahiye.":"Decarboxylation needs –COOH or its salt.","Sodalime ke saath tez garam karo.":"Heat strongly with soda lime.","Ring/CH₃ aur –COOH ke beech C–C bond tootta hai.":"The C–C bond between ring/CH₃ and –COOH breaks.","Product mein ek carbon kam.":"The product has one carbon less.","Decarboxylation: CO₂ nikal jata hai.":"Decarboxylation: CO₂ leaves.","Compound, Br₂ aur red phosphorus.":"Compound, Br₂ and red phosphorus.","Phir paani.":"Then water.","Alpha H wala carboxylic acid lo (HVZ).":"Use a carboxylic acid with alpha H (HVZ).","Alpha halogenation ke liye alpha H chahiye.":"Alpha halogenation needs an alpha H.","Methanal mein alpha H nahi hai.":"Methanal has no alpha H.","Br₂ ka rang udta hai.":"The colour of Br₂ disappears.","Alpha H bromine se badalte hain, kitne badlenge yeh condition par hai. HVZ naam sirf carboxylic acid wali reaction ka hai.":"Alpha H are replaced by bromine; how many depends on conditions. The name HVZ is only for the acid reaction.","Benzaldehyde mein alpha H nahi hai.":"Benzaldehyde has no alpha H.","Alpha C–H tootta hai, C–Br banta hai.":"The alpha C–H breaks and C–Br forms.","Sirf alpha carbon par halogen.":"Halogen goes only to the alpha carbon.","Br₂ aur thoda red phosphorus, phir H₂O.":"Br₂ and a little red phosphorus, then H₂O.","Red P se PBr₃ banta hai jo acyl bromide ke raaste alpha bromination karata hai.":"Red P gives PBr₃, which brominates the alpha position through the acyl bromide.","Ethanoic ya propanoic acid lo.":"Use ethanoic or propanoic acid.","HVZ ke liye alpha carbon par H chahiye.":"HVZ needs an H on the alpha carbon.","Benzoic acid mein –COOH seedha ring se juda hai; alpha H nahi.":"In benzoic acid –COOH is directly on the ring; there is no alpha H.","Conc. HNO₃ aliphatic carbonyl compound ko oxidise karta hai.":"Conc. HNO₃ oxidises an aliphatic carbonyl compound.","Ring ka meta C–H tootta hai.":"The meta C–H of the ring breaks.","Aldehyde group oxidise bhi ho sakta hai, isliye temperature kam rakhte hain.":"The aldehyde group may also be oxidised, so the temperature is kept low.","C=O ring se electron kheenchta hai: deactivating aur meta-directing.":"C=O pulls electrons from the ring: deactivating and meta directing.","Electrophile NO₂⁺ meta jagah par judta hai.":"The electrophile NO₂⁺ joins at meta.","Benzoic acid lo.":"Use benzoic acid.","Ethanoic acid mein aromatic ring nahi hai.":"Ethanoic acid has no aromatic ring.","Oxidation ke liye bhi yeh bahut resistant hai.":"It is also very resistant to oxidation.","Benzoic acid Friedel-Crafts nahi deta.":"Benzoic acid does not undergo Friedel-Crafts.","–COOH meta-directing aur deactivating hai.":"–COOH is meta directing and deactivating.","NO₂⁺ meta jagah judta hai.":"NO₂⁺ joins at meta.","Amines aur Diazonium Salts":"Amines and Diazonium Salts","N ka lone pair kya-kya karta hai? 1°, 2°, 3° ko test se alag pehchaano.":"What can the lone pair on N do? Tell 1°, 2° and 3° apart by tests.","Buri gandh wala test (isocyanide) karo":"Do the foul-smell test (isocyanide)","Aniline se diazonium salt banao":"Make a diazonium salt from aniline","Orange azo dye banao":"Make an orange azo dye","Hinsberg se 3° amine pehchaano":"Identify the 3° amine with Hinsberg reagent","Diazonium salt se benzene banao":"Make benzene from the diazonium salt","Acid, base aur alkyl/acyl":"Acids, bases and alkyl/acyl reagents","Compound aur hydrochloric acid.":"Compound and hydrochloric acid.","Paani mein ghulne wala salt.":"A water-soluble salt.","N ke lone pair se naya bond banta hai.":"A new bond forms using the lone pair on N.","NaOH daalne par amine wapas mil jata hai: separation ka tarika.":"NaOH gives the amine back: used for separation.","Amine base hai: N ka lone pair H⁺ le leta hai.":"An amine is a base: the lone pair on N takes H⁺.","Alkyl group +I effect se N par electron badhate hain.":"Alkyl groups raise the electron density on N by the +I effect.","Aniline kamzor base hai (lone pair ring mein delocalised), phir bhi HCl se salt banata hai.":"Aniline is a weak base (lone pair delocalised into the ring) but still forms a salt with HCl.","Diazonium salt ke liye Sandmeyer, KI, H₃PO₂ ya coupling reagents try karo.":"For the diazonium salt try Sandmeyer, KI, H₃PO₂ or coupling reagents.","Diazonium salt mein N par koi H nahi aur lone pair bhi bandha hua hai.":"In a diazonium salt N has no H and its lone pair is tied up.","Isliye woh amine jaisa base ya nucleophile nahi raha.":"So it no longer behaves as a base or nucleophile like an amine.","Compound aur ethanoic acid.":"Compound and ethanoic acid.","Room temperature par acid-base reaction hoti hai, amide nahi.":"At room temperature an acid–base reaction occurs, not amide formation.","Compound aur NaOH solution.":"Compound and NaOH solution.","HCl lo: salt banega.":"Use HCl: a salt forms.","Amine khud base hai.":"An amine is itself a base.","NaOH bhi base hai, do bases ke beech koi acid-base reaction nahi.":"NaOH is also a base; two bases do not undergo an acid–base reaction.","Rang badalta hai.":"The colour changes.","Alkali mein diazonium ion diazotate banata hai. Coupling ke liye halka alkaline medium chahiye.":"In alkali the diazonium ion forms a diazotate. Coupling needs a mildly alkaline medium.","Compound aur paani.":"Compound and water.","Solution thoda basic (laal litmus neela).":"The solution is slightly basic (red litmus turns blue).","Acid daalo: pakka salt banega.":"Add acid: a definite salt forms.","Amine paani se H⁺ lekar thoda ionise hota hai (equilibrium), solution basic ho jata hai.":"The amine takes H⁺ from water and ionises slightly (equilibrium), making the solution basic.","Koi naya stable compound alag nahi kiya ja sakta.":"No new stable compound can be isolated.","Barf-jaise temperature par salt stable hai. Garam karo.":"At ice temperature the salt is stable. Heat it.","N₂ ke bubbles, phenol.":"N₂ bubbles, phenol.","C–N bond tootta hai, N₂ gas nikalti hai aur ring par naya group judta hai.":"C–N breaks, N₂ gas leaves and a new group joins the ring.","283 K se upar garam.":"Warm above 283 K.","283 K se upar diazonium salt hydrolyse ho jata hai.":"Above 283 K the diazonium salt hydrolyses.","Compound aur iodomethane.":"Compound and iodomethane.","N–H bond tootta hai, N par naya group judta hai.":"N–H breaks and a new group joins N.","Alkylation aage badhta rehta hai: 2°, 3° aur quaternary salt tak. HI doosre amine se salt banata hai.":"Alkylation continues to 2°, 3° and quaternary salts. HI forms a salt with another amine molecule.","Amine nucleophile hai, alkyl halide par SN2 attack karta hai.":"The amine is a nucleophile and attacks the alkyl halide by SN2.","N ka lone pair CH₃ par SN2 attack karta hai.":"The lone pair on N attacks CH₃ by SN2.","Ab N par positive charge hai.":"N now carries a positive charge.","Acylation: N–H ka H, acetyl group se badal jata hai.":"Acylation: the H of N–H is replaced by acetyl.","Pyridine HCl ko hata kar reaction aage badhata hai.":"Pyridine removes HCl and pushes the reaction forward.","1° ya 2° amine lo.":"Use a 1° or 2° amine.","3° amine mein N par koi H nahi hai.":"A 3° amine has no H on N.","Acylation mein N–H ka H nikalna zaroori hai.":"Acylation requires an N–H to be removed.","Compound aur ethanoic anhydride.":"Compound and ethanoic anhydride.","Pyridine ke saath.":"With pyridine.","Aniline ko pehle acetylate karke –NH₂ ki activating power kam karte hain.":"Aniline is acetylated first to reduce the activating power of –NH₂.","Compound aur benzoyl chloride.":"Compound and benzoyl chloride.","Base ke saath.":"With a base.","Benzoylation mein bhi N–H chahiye.":"Benzoylation also needs N–H.","Compound, benzenesulphonyl chloride aur KOH.":"Compound, benzenesulphonyl chloride and KOH.","Product alkali mein ghul jata hai.":"The product dissolves in alkali.","1°: alkali soluble. 2°: insoluble. 3°: reaction hi nahi.":"1°: alkali soluble. 2°: insoluble. 3°: no reaction.","Sulphonamide ke N par bacha H acidic hai, isliye alkali mein ghulta hai.":"The remaining H on the sulphonamide N is acidic, so it dissolves in alkali.","N-Ethylbenzenesulphonamide (alkali mein ghulta hai)":"N-Ethylbenzenesulphonamide (dissolves in alkali)","Product alkali mein nahi ghulta.":"The product does not dissolve in alkali.","N par koi H nahi bacha, isliye acidic nahi aur alkali mein nahi ghulta.":"No H is left on N, so it is not acidic and does not dissolve in alkali.","N,N-Diethylbenzenesulphonamide (alkali mein nahi ghulta)":"N,N-Diethylbenzenesulphonamide (insoluble in alkali)","Sulphonamide banane ke liye N–H chahiye.":"Making a sulphonamide needs N–H.","Ethanolic KOH ke saath garam karna padta hai.":"It must be heated with ethanolic KOH.","Bahut buri gandh (isocyanide).":"A very foul smell (isocyanide).","Do N–H tootte hain, N≡C banta hai.":"Two N–H break and N≡C forms.","Sirf 1° amine (aliphatic aur aromatic dono).":"Only 1° amines (aliphatic and aromatic).","CHCl₃ + KOH se :CCl₂ banta hai jo N par attack karta hai.":"CHCl₃ + KOH give :CCl₂, which attacks N.","Ethyl isocyanide (bahut buri gandh)":"Ethyl isocyanide (very foul smell)","Koi buri gandh nahi.":"No foul smell.","1° amine lo.":"Use a 1° amine.","Carbylamine test ke liye N par do H chahiye.":"The carbylamine test needs two H on N.","2° amine mein do H nahi hain, isliye isocyanide nahi ban sakta.":"A 2° amine does not have two H, so no isocyanide can form.","3° amine mein do H nahi hain, isliye isocyanide nahi ban sakta.":"A 3° amine does not have two H, so no isocyanide can form.","Phenyl isocyanide (bahut buri gandh)":"Phenyl isocyanide (very foul smell)","Compound, NaNO₂ aur dilute HCl (HNO₂ wahin banta hai).":"Compound, NaNO₂ and dilute HCl (HNO₂ forms in the flask).","N₂ ke tez bubbles.":"Brisk N₂ bubbles.","C–N bond tootta hai, C–OH banta hai.":"C–N breaks and C–OH forms.","N₂ ki maatra se amino acids ka estimation.":"The volume of N₂ is used to estimate amino acids.","Aliphatic diazonium salt bahut unstable hai.":"An aliphatic diazonium salt is very unstable.","Turant N₂ nikal kar alcohol banta hai.":"N₂ is lost at once and an alcohol forms.","Peela tel jaisa nitrosamine.":"A yellow oily nitrosamine.","2° amine N-nitroso compound deta hai, N₂ nahi.":"A 2° amine gives an N-nitroso compound, not N₂.","N-Nitrosodiethylamine (peela tel jaisa)":"N-Nitrosodiethylamine (yellow oil)","Salt, koi gas nahi.":"A salt, no gas.","3° amine ke N par H nahi, sirf salt banta hai.":"A 3° amine has no H on N, so only a salt forms.","Diazonium salt ka solution.":"A solution of diazonium salt.","N–H bonds tootte hain, N≡N banta hai.":"N–H bonds break and N≡N forms.","Temperature 273–278 K sabse important.":"The temperature of 273–278 K is the key point.","273–278 K (barf). Isse upar phenol ban jata hai.":"273–278 K (ice). Above this, phenol forms.","Aromatic diazonium ion resonance se thodi der stable rehta hai.":"The aromatic diazonium ion is briefly stabilised by resonance.","Ring wale":"Ring reagents","Compound aur bromine water.":"Compound and bromine water.","Aniline lo: safed precipitate.":"Use aniline: a white precipitate forms.","Aliphatic amine mein aromatic ring ya C=C nahi hai.":"An aliphatic amine has no aromatic ring or C=C.","Br₂ water ke paas substitution ki jagah nahi.":"Bromine water finds no place to substitute.","Safed precipitate.":"White precipitate.","Ring ka C–H bond tootta hai, naya group judta hai (electrophilic substitution).":"A ring C–H breaks and a new group joins (electrophilic substitution).","Sirf ek Br chahiye to pehle acetylation karo.":"For only one Br, acetylate first.","–NH₂ ring ko bahut activate karta hai.":"–NH₂ strongly activates the ring.","Do ortho aur ek para jagah Br lagta hai.":"Br enters two ortho positions and one para position.","2,4,6-Tribromoaniline, safed precipitate":"2,4,6-Tribromoaniline, white precipitate","Br ring par ya N₂ ki jagah.":"Br may enter the ring or replace N₂.","NCERT is combination ki equation nahi deta. Saaf bromobenzene ke liye CuBr/HBr lo.":"NCERT gives no equation for this pair. For clean bromobenzene use CuBr/HBr.","Kam temperature.":"Low temperature.","Salt aur oxidation.":"Salt and oxidation.","Amine pehle acid se salt banata hai; aage oxidation ho sakta hai.":"The amine first forms a salt with acid; oxidation may follow.","Kaala tar jaisa oxidation product, saath mein nitro compounds.":"Black tarry oxidation products along with nitro compounds.","Direct nitration mein aniline oxidise ho jata hai.":"In direct nitration aniline gets oxidised.","Strong acid mein anilinium ion banta hai jo meta-directing hai, isliye meta product bhi kaafi.":"In strong acid the anilinium ion forms, which is meta directing, so much meta product appears.","Heat se sulphonation.":"Sulphonation on heating.","Salt banta hai.":"A salt forms.","Aliphatic amine H₂SO₄ se ammonium sulphate type salt banata hai.":"An aliphatic amine gives an ammonium sulphate type salt with H₂SO₄.","Safed salt.":"A white salt.","Thande mein sirf acid-base reaction.":"In the cold only an acid–base reaction.","Pehle anilinium hydrogensulphate.":"First anilinium hydrogensulphate.","453–473 K par rearrange hokar para-sulphonic acid.":"At 453–473 K it rearranges to the para-sulphonic acid.","Anion badal sakta hai.":"The anion may change.","Garam karne par diazonium salt toot kar phenol jaisa mixture deta hai.":"On heating the diazonium salt decomposes to a phenol-like mixture.","Benzene lo.":"Use benzene.","Friedel-Crafts aromatic ring par hota hai.":"Friedel-Crafts occurs on an aromatic ring.","Is amine mein ring nahi, aur N AlCl₃ ko pakad leta hai.":"This amine has no ring, and N holds on to AlCl₃.","Pehle acetylation karke –NH₂ ko protect karo.":"First protect –NH₂ by acetylation.","AlCl₃ Lewis acid hai aur aniline base.":"AlCl₃ is a Lewis acid and aniline a base.","N, AlCl₃ se salt banata hai aur us par positive charge aa jata hai.":"N forms a salt with AlCl₃ and becomes positive.","Yeh group ring ko bahut deactivate karta hai.":"That group strongly deactivates the ring.","Diazonium wale":"Diazonium reagents","Compound aur Cu₂Cl₂ in HCl.":"Compound and Cu₂Cl₂ in HCl.","Thanda se halka garam.":"Cold to gently warm.","Pehle aniline ko NaNO₂ + HCl (273–278 K) se diazonium salt banao, phir yeh reagent daalo.":"First make the diazonium salt of aniline with NaNO₂ + HCl (273–278 K), then add this reagent.","Yeh reaction diazonium group (–N₂⁺) ko hatane ya use karne wali hai.":"This reaction removes or uses a diazonium group (–N₂⁺).","Is amine mein diazonium group nahi hai.":"This amine has no diazonium group.","Cu₂Cl₂/HCl: Sandmeyer. Cu powder/HCl: Gattermann. Sandmeyer ki yield behtar.":"Cu₂Cl₂/HCl: Sandmeyer. Cu powder/HCl: Gattermann. Sandmeyer gives better yield.","Sandmeyer reaction: Cu(I) ki madad se Cl judta hai.":"Sandmeyer reaction: Cl is introduced with the help of Cu(I).","Compound aur Cu₂Br₂ in HBr.":"Compound and Cu₂Br₂ in HBr.","Compound, CuCN aur KCN.":"Compound, CuCN and KCN.","Sandmeyer reaction. Chlorobenzene se seedha yeh nahi banta.":"Sandmeyer reaction. This cannot be made directly from chlorobenzene.","Compound, copper powder aur HCl.":"Compound, copper powder and HCl.","KI":"KI","Compound aur KI solution.":"Compound and KI solution.","C₆H₅N₂Cl + KI → C₆H₅I + KCl + N₂":"C₆H₅N₂Cl + KI → C₆H₅I + KCl + N₂","Direct iodination mushkil hai, isliye yeh raasta.":"Direct iodination is difficult, hence this route.","I⁻ ko Cu ki zarurat nahi.":"I⁻ needs no copper.","HBF₄, phir heat":"HBF₄, then heat","Compound aur fluoroboric acid.":"Compound and fluoroboric acid.","Pehle fluoroborate banta hai; fluorobenzene ke liye garam karo.":"The fluoroborate forms first; heat it to get fluorobenzene.","Pehle diazonium fluoroborate ka precipitate.":"First a precipitate of diazonium fluoroborate.","Garam karne par aryl fluoride.":"On heating, the aryl fluoride.","Compound aur hypophosphorous acid.":"Compound and hypophosphorous acid.","Thanda.":"Cold.","H₃PO₂ mild reducing agent hai; khud H₃PO₃ banta hai.":"H₃PO₂ is a mild reducing agent and becomes H₃PO₃.","Compound aur ethanol.":"Compound and ethanol.","Benzene aur ethanal.":"Benzene and ethanal.","Ethanol reduce karta hai aur khud oxidise hota hai.":"Ethanol reduces and is itself oxidised.","Compound aur alkaline phenol.":"Compound and alkaline phenol.","Phenol ka para C–H tootta hai, naya C–N bond banta hai.":"The para C–H of phenol breaks and a new C–N bond forms.","Coupling reaction: diazonium ion kamzor electrophile hai.":"Coupling: the diazonium ion is a weak electrophile.","Phenol ke para carbon par judta hai. N₂ nahi nikalti.":"It joins the para carbon of phenol. N₂ is not lost.","4-Hydroxyazobenzene (orange rang ka dye)":"4-Hydroxyazobenzene (orange dye)","Compound aur aniline.":"Compound and aniline.","Peela dye.":"A yellow dye.","Para C–H tootta hai, C–N banta hai.":"The para C–H breaks and C–N forms.","Aniline ke para carbon par coupling.":"Coupling at the para carbon of aniline.","4-Aminoazobenzene (peela dye)":"4-Aminoazobenzene (yellow dye)","Alkane, alkene, alkyne aur benzene: kaun judta hai, kaun badalta hai, kaun kuch nahi karta.":"Alkanes, alkenes, alkynes and benzene: which adds, which substitutes, which does nothing.","Bromine ka rang udao":"Decolourise bromine","Markovnikov ke ulta product banao":"Make the anti-Markovnikov product","Ethyne se benzene banao":"Make benzene from ethyne","Safed precipitate dene wala alkyne dhoondo":"Find an alkyne that gives a white precipitate","Ozonolysis se do alag carbonyl compound banao":"Make two different carbonyl compounds by ozonolysis","Benzene se do alag product: UV aur FeCl₃":"Two different products from benzene: UV and FeCl₃","3° H wala alkane":"an alkane with a 3° H","Compound, Cl₂ aur light.":"Compound, Cl₂ and light.","Halogen ka rang halka hota hai, HX nikalta hai.":"The halogen colour fades and HX is given off.","C–H bond tootta hai, C par naya atom/group judta hai (substitution).":"C–H breaks and a new atom or group joins C (substitution).","Aage CH₂Cl₂, CHCl₃, CCl₄ bhi bante hain. Ethane byproduct do CH₃• ke judne se.":"CH₂Cl₂, CHCl₃ and CCl₄ also form. Ethane is a by-product from two CH₃• joining.","UV light ya diffused sunlight, ya 573–773 K.":"UV light or diffused sunlight, or 573–773 K.","UV light Cl–Cl bond ko homolysis se todti hai.":"UV light breaks the Cl–Cl bond by homolysis.","H hatne ki aasani: 3° > 2° > 1°.":"Ease of removing H: 3° > 2° > 1°.","Rang udta hai.":"The colour fades.","Kai bond alag-alag tareeke se tootte hain.":"Several bonds break in different ways.","Alkene/alkyne par addition aur allylic substitution dono ho sakte hain.":"On alkenes and alkynes both addition and allylic substitution can occur.","Safed solid BHC.":"White solid BHC.","π bond tootta hai, dono carbon par ek-ek naya σ bond banta hai (addition).":"The π bond breaks and each carbon gets a new σ bond (addition).","UV mein addition (BHC), FeCl₃ mein substitution (chlorobenzene).":"UV light gives addition (BHC), FeCl₃ substitution (chlorobenzene).","UV light, bina FeCl₃.":"UV light, no FeCl₃.","UV light mein free radical addition; aromaticity chali jati hai.":"Free radical addition in UV light; aromaticity is lost.","Compound, Br₂ aur light.":"Compound, Br₂ and light.","Br₂ dheema aur zyada selective hai: 3° H pehle.":"Br₂ is slower and more selective: 3° H first.","UV light Br–Br bond ko homolysis se todti hai.":"UV light breaks the Br–Br bond by homolysis.","Addition aur radical raaste dono.":"Both addition and radical routes.","Dheere addition.":"Slow addition.","UV mein Br₂ ka addition Cl₂ jitna aasan nahi.":"In UV light Br₂ adds less readily than Cl₂.","Compound aur CCl₄ mein Br₂.":"Compound and Br₂ in CCl₄.","Laal-bhoora rang waisa hi.":"The reddish brown colour stays.","Andhere mein Br₂ se Br• radical nahi bante.":"In the dark Br₂ gives no Br• radicals.","Alkane mein π bond bhi nahi hai.":"An alkane also has no π bond.","Laal-bhoora rang gayab.":"The reddish brown colour disappears.","Unsaturation ka test.":"A test for unsaturation.","Electrophilic addition: cyclic bromonium ion banta hai.":"Electrophilic addition through a cyclic bromonium ion.","Br⁻ ulti taraf se judta hai.":"Br⁻ joins from the opposite side.","Rang gayab.":"The colour disappears.","Alkyne mein do π bond hain, do molecule Br₂ judte hain.":"An alkyne has two π bonds, so two molecules of Br₂ add.","Rang waisa hi.":"The colour stays.","FeBr₃ catalyst lo: bromobenzene banega.":"Use FeBr₃ catalyst: bromobenzene forms.","Benzene ke delocalised π electrons Br₂ ko polarise karne layak nahi.":"The delocalised π electrons of benzene cannot polarise Br₂ enough.","Addition se aromaticity khatam hoti, isliye nahi hota.":"Addition would destroy aromaticity, so it does not happen.","Cl₂ ya Br₂ ke saath UV light lo (free radical substitution), ya jalao.":"Use Cl₂ or Br₂ with UV light (free radical substitution), or burn it.","Alkane mein sirf mazboot C–C aur C–H σ bonds hain.":"An alkane has only strong C–C and C–H σ bonds.","Yeh bonds lagbhag non-polar hain, isliye na electrophile attack karta hai na nucleophile.":"They are nearly non-polar, so neither electrophiles nor nucleophiles attack.","Alkene/alkyne par Cl₂ addition ho jata hai, catalyst ki zarurat nahi.":"Cl₂ simply adds to alkenes and alkynes; no catalyst is needed.","Zyada Cl₂ se C₆Cl₆.":"Excess Cl₂ gives C₆Cl₆.","FeCl₃ Lewis acid Cl⁺ electrophile banata hai.":"The Lewis acid FeCl₃ generates the Cl⁺ electrophile.","Arenium ion banta hai, phir H⁺ nikal kar aromaticity wapas.":"An arenium ion forms, then H⁺ leaves and aromaticity returns.","Compound aur HBr.":"Compound and HBr.","H⁺ pehle judta hai aur zyada stable carbocation banta hai.":"H⁺ adds first, giving the more stable carbocation.","Symmetrical alkene mein dono taraf same product.":"A symmetrical alkene gives the same product either way.","Markovnikov: Br us carbon par jata hai jis par kam H hain.":"Markovnikov: Br goes to the carbon with fewer H.","Pehle vinyl bromide, phir Markovnikov se doosra HBr.":"First vinyl bromide, then a second HBr by Markovnikov.","Dono Br ek hi carbon par.":"Both Br on the same carbon.","Benzene electrophilic substitution deta hai: FeCl₃ ke saath Cl₂, nitrating mixture, ya Friedel-Crafts.":"Benzene gives electrophilic substitution: Cl₂ with FeCl₃, nitrating mixture, or Friedel-Crafts.","HBr benzene mein nahi judta.":"HBr does not add to benzene.","Benzene ke π electrons delocalised hain (resonance); addition se aromatic stability chali jati hai.":"Benzene's π electrons are delocalised; addition would lose that stability.","Compound, HBr aur benzoyl peroxide.":"Compound, HBr and benzoyl peroxide.","Symmetrical alkene mein peroxide se product nahi badalta.":"With a symmetrical alkene peroxide does not change the product.","Peroxide effect sirf HBr ke saath, HCl/HI nahi.":"The peroxide effect occurs only with HBr, not HCl or HI.","Pehle Br• judta hai aur zyada stable 2° radical banta hai.":"Br• adds first, giving the more stable 2° radical.","Alkyne par peroxide ke saath mixture ban sakta hai.":"With an alkyne and peroxide a mixture may form.","Radical addition benzene par is condition mein nahi hota.":"Radical addition does not occur on benzene here.","Compound aur HCl.":"Compound and HCl.","HCl benzene mein nahi judta.":"HCl does not add to benzene.","Alkene ya alkyne lo.":"Use an alkene or alkyne.","Yeh addition reaction hai, jisme π bond chahiye.":"This is an addition reaction and needs a π bond.","Is compound mein addition ke liye khula π bond nahi hai.":"This compound has no free π bond to add to.","Ni, Pt ya Pd catalyst.":"Ni, Pt or Pd catalyst.","Ni/Pt/Pd ki satah H–H bond todti hai.":"The Ni/Pt/Pd surface breaks the H–H bond.","Dono H ek hi taraf se judte hain.":"Both H add from the same side.","Alkene par rokna ho: Lindlar catalyst (cis) ya Na/liq. NH₃ (trans).":"To stop at the alkene: Lindlar catalyst (cis) or Na/liq. NH₃ (trans).","Alkene beech mein banta hai, phir alkane.":"The alkene forms first, then the alkane.","Benzene ke liye high temperature aur pressure chahiye.":"Benzene needs high temperature and pressure.","Ni, high temperature aur pressure.":"Ni, high temperature and pressure.","Vigorous condition mein benzene ke teeno π bond hydrogenate hote hain.":"Under vigorous conditions all three π bonds of benzene are hydrogenated.","Compound, paani, thoda H₂SO₄.":"Compound, water, a little H₂SO₄.","Acid catalyst H⁺ deta hai, carbocation banta hai.":"The acid catalyst gives H⁺ and a carbocation forms.","Paani Markovnikov rule se judta hai.":"Water adds by Markovnikov's rule.","Bina Hg²⁺ ke bahut dheere.":"Very slow without Hg²⁺.","Alkyne mein paani judne ke liye HgSO₄ catalyst chahiye.":"Adding water to an alkyne needs HgSO₄ catalyst.","Paani benzene mein nahi judta.":"Water does not add to benzene.","Compound, paani, HgSO₄, dilute H₂SO₄.":"Compound, water, HgSO₄, dilute H₂SO₄.","Hg²⁺ ke saath alag raasta.":"A different route with Hg²⁺.","Alkene ka hydration yahan acid se hota hai; Hg salt wala raasta NCERT ke is unit mein nahi.":"Here alkenes are hydrated with acid; the mercury salt route is not in this NCERT unit.","HgSO₄/H₂SO₄ ke saath 333 K tak garam karo.":"Warm to 333 K with HgSO₄/H₂SO₄.","C≡C ke do π bond jate hain, C=O banta hai.":"Both π bonds of C≡C go and C=O forms.","Sirf ethyne se aldehyde; baaki alkyne se ketone.":"Only ethyne gives an aldehyde; other alkynes give ketones.","Pehle enol banta hai (Markovnikov).":"An enol forms first (Markovnikov).","Enol turant keto form mein badal jata hai (tautomerism).":"The enol turns at once into the keto form (tautomerism).","Yeh catalyst benzene par addition nahi karata.":"This catalyst causes no addition to benzene.","Alkene ke liye thanda.":"Cold for alkenes.","Alkene ghul jata hai.":"The alkene dissolves.","Thanda conc. H₂SO₄.":"Cold conc. H₂SO₄.","Thanda conc. H₂SO₄ Markovnikov rule se judta hai.":"Cold conc. H₂SO₄ adds by Markovnikov's rule.","Alkyne conc. H₂SO₄ se dheere aur kai products deta hai.":"Alkynes react slowly with conc. H₂SO₄ giving several products.","Electrophile SO₃ ring par judta hai.":"The electrophile SO₃ joins the ring.","Oxidation aur polymer":"Oxidation and polymers","Compound aur thanda dilute alkaline KMnO₄.":"Compound and cold dilute alkaline KMnO₄.","Alkene lo.":"Use an alkene.","Baeyer's reagent C=C ya C≡C ke π bond par kaam karta hai.":"Baeyer's reagent acts on the π bond of C=C or C≡C.","Alkane mein π bond nahi.":"An alkane has no π bond.","Purple rang udta hai, bhoora MnO₂.":"The purple colour fades, brown MnO₂ appears.","Thanda, dilute, alkaline KMnO₄ (Baeyer's reagent).":"Cold, dilute, alkaline KMnO₄ (Baeyer's reagent).","Dono carbon par ek-ek –OH judta hai (syn addition).":"One –OH joins each carbon (syn addition).","Alkyne bhi Baeyer's reagent ko decolourise karta hai; products condition par depend karte hain.":"Alkynes also decolourise Baeyer's reagent; the products depend on conditions.","Benzene ke delocalised π electrons itne reactive nahi.":"The delocalised π electrons of benzene are not that reactive.","KMnO₄ + H⁺ (garam)":"KMnO₄ + H⁺ (hot)","Compound aur acidic KMnO₄.":"Compound and acidic KMnO₄.","Alkane aur benzene normal condition mein KMnO₄ se oxidise nahi hote.":"Alkanes and benzene are not oxidised by KMnO₄ under normal conditions.","Inke bonds is oxidiser ke liye bahut stable hain.":"Their bonds are too stable for this oxidiser.","3° alcohol banta hai.":"A 3° alcohol forms.","3° C–H bond tootta hai, C–OH banta hai.":"The 3° C–H breaks and C–OH forms.","KMnO₄ se oxidation (NCERT: 3° H wala alkane).":"Oxidation by KMnO₄ (NCERT: alkane with a 3° H).","Alkane aam taur par oxidise nahi hote.":"Alkanes usually resist oxidation.","Exception: 3° H wala alkane KMnO₄ se 3° alcohol deta hai.":"Exception: an alkane with a 3° H gives a 3° alcohol with KMnO₄.","Garam acidic KMnO₄ C=C ko poora todta hai. Heat do.":"Hot acidic KMnO₄ cleaves C=C completely. Heat it.","C=C aur C–H tootte hain.":"C=C and C–H break.","Dono =CH₂ hisse CO₂ ban jate hain.":"Both =CH₂ ends become CO₂.","Rang udta hai, CO₂ bubbles.":"The colour fades, CO₂ bubbles.","C=C poora tootta hai.":"C=C breaks completely.","=CH– wala hissa acid banta hai.":"The =CH– end becomes an acid.","=CH₂ wala hissa CO₂ + H₂O.":"The =CH₂ end becomes CO₂ + H₂O.","Rang udta hai, acid.":"The colour fades, acid forms.","C=C ke dono bond tootte hain.":"Both bonds of C=C break.","C=C poora tootta hai, har taraf se acid.":"C=C breaks completely, giving acid from each side.","C≡C toot kar carboxylic acids ya CO₂ banta hai.":"C≡C breaks to carboxylic acids or CO₂.","O₃, phir Zn/H₂O":"O₃, then Zn/H₂O","Compound, ozone, phir Zn aur paani.":"Compound, ozone, then Zn and water.","C=C poora tootta hai, har carbon par C=O banta hai.":"C=C breaks completely and each carbon gets C=O.","Products dekh kar double bond ki jagah pata karte hain.":"The products reveal the position of the double bond.","O₃, phir Zn / H₂O.":"O₃, then Zn / H₂O.","Ozone C=C par judkar ozonide banata hai.":"Ozone adds to C=C forming an ozonide.","Zn/H₂O ozonide todta hai. Zn bacha hua O le leta hai (ZnO).":"Zn/H₂O splits the ozonide; Zn takes the spare O (ZnO).","Ozonide tootta hai.":"The ozonide breaks.","Alkyne ozonolysis se dicarbonyl ya acid milte hain.":"Ozonolysis of alkynes gives dicarbonyls or acids.","Benzene triozonide se teen glyoxal (OHC–CHO) milte hain.":"Benzene triozonide gives three glyoxal (OHC–CHO).","Compound aur catalyst.":"Compound and catalyst.","Saaf polymer nahi.":"No clean polymer.","Is compound ka simple addition polymer NCERT mein nahi padhaya jata.":"A simple addition polymer of this compound is not taught in NCERT.","Polymerisation ke liye high temperature, pressure aur catalyst.":"Polymerisation needs high temperature, pressure and a catalyst.","Lambi chain wala solid.":"A long-chain solid.","High temperature, pressure aur catalyst.":"High temperature, pressure and catalyst.","Bahut saare monomer π bond kholkar jud jate hain.":"Many monomers open their π bonds and join.","Red hot iron tube (873 K) chahiye.":"A red hot iron tube (873 K) is needed.","Teen π bond khulkar ring banti hai.":"Three π bonds open and a ring forms.","Cyclic polymerisation: aliphatic se aromatic ka raasta.":"Cyclic polymerisation: the route from aliphatic to aromatic.","Red hot iron tube chahiye.":"A red hot iron tube is needed.","Compound aur hawa.":"Compound and air.","Jalane ke liye aag chahiye.":"A flame is needed to burn it.","Lau aur garmi.":"Flame and heat.","Saare C–C aur C–H bond tootte hain.":"All C–C and C–H bonds break.","Poora combustion: bahut heat nikalti hai.":"Complete combustion releases much heat.","O₂ kam ho to carbon (soot) ya CO banta hai.":"With little O₂, carbon (soot) or CO forms.","Acidic H aur ring wale":"Acidic H and ring reagents","Ethyne ya propyne (terminal alkyne) lo.":"Use ethyne or propyne (a terminal alkyne).","Acidic hone ke liye H ko sp carbon (≡C–H) par hona chahiye.":"To be acidic, H must be on an sp carbon (≡C–H).","sp³ aur sp² carbon kam electronegative hain, isliye H⁺ nahi chhodte.":"sp³ and sp² carbons are less electronegative and do not give up H⁺.","≡C–H bond tootta hai.":"The ≡C–H bond breaks.","Sirf terminal alkyne. But-2-yne yeh reaction nahi deta.":"Terminal alkynes only. But-2-yne does not react.","sp carbon mein 50% s-character hai, woh zyada electronegative hai.":"An sp carbon has 50% s-character and is more electronegative.","Isliye ≡C–H ka H acidic hai.":"So the H of ≡C–H is acidic.","Compound aur sodamide.":"Compound and sodamide.","Amide ion strong base hai.":"The amide ion is a strong base.","Compound aur ammoniacal silver nitrate.":"Compound and ammoniacal silver nitrate.","≡C–H bonds tootte hain.":"≡C–H bonds break.","Dono acidic H, Ag se badal jate hain.":"Both acidic H are replaced by Ag.","Disilver acetylide, safed precipitate":"Disilver acetylide, white precipitate","Ek hi acidic H hai.":"There is only one acidic H.","Terminal alkyne ke liye Na ya NaNH₂ lo.":"For a terminal alkyne use Na or NaNH₂.","Hydrocarbon ka C–H bond bahut kam acidic hai.":"The C–H of a hydrocarbon is hardly acidic.","Terminal alkyne bhi paani se kamzor acid hai, isliye OH⁻ uska H⁺ nahi le sakta.":"Even a terminal alkyne is weaker than water, so OH⁻ cannot take its H⁺.","Vapour phase mein high temperature par free radical nitration hota hai, jo NCERT ke is unit mein chhote alkane ke liye nahi maana jata.":"Free radical nitration occurs in the vapour phase at high temperature; this NCERT unit does not count it for small alkanes.","Chhote alkane normal condition mein nitration nahi dete.":"Small alkanes do not nitrate under normal conditions.","C–H bond todne ke liye ionic electrophile kaafi nahi.":"An ionic electrophile cannot break the C–H bond.","Oxidation aur addition.":"Oxidation and addition.","Alkene/alkyne conc. acids se mixture dete hain.":"Alkenes and alkynes give mixtures with concentrated acids.","Peela, badam jaisi gandh wala tel.":"A yellow oil with an almond-like smell.","Conc. HNO₃ + conc. H₂SO₄, garam (lagbhag 323–333 K).":"Conc. HNO₃ + conc. H₂SO₄, warm (about 323–333 K).","H₂SO₄ acid aur HNO₃ base ki tarah, NO₂⁺ banta hai.":"H₂SO₄ acts as acid and HNO₃ as base, giving NO₂⁺.","NO₂⁺ ring par judta hai, phir H⁺ nikalta hai.":"NO₂⁺ joins the ring, then H⁺ leaves.","Yeh electrophilic aromatic substitution hai.":"This is electrophilic aromatic substitution.","Is compound mein benzene ring nahi hai.":"This compound has no benzene ring.","1-Chloropropane se bhi isopropylbenzene milta hai (carbocation rearrangement).":"1-Chloropropane also gives isopropylbenzene (carbocation rearrangement).","AlCl₃ se CH₃⁺ banta hai.":"AlCl₃ generates CH₃⁺.","Acylium ion CH₃CO⁺ electrophile hai.":"The acylium ion CH₃CO⁺ is the electrophile.","Sugar, starch aur protein ke saath wahi experiment karo jinse unka structure pata chala.":"Do on sugars, starch and proteins the same experiments that revealed their structure.","Silver mirror dene wali sugar dhoondo":"Find a sugar that gives a silver mirror","Sucrose se silver mirror banane ki koshish karo":"Try to get a silver mirror from sucrose","Neela rang lao":"Get a blue colour","Glucose ke cyclic structure ka saboot dhoondo":"Find evidence for the ring structure of glucose","Peptide bond banao":"Make a peptide bond","Protein ko denature karo":"Denature a protein","α-glucose ka polymer":"polymer of α-glucose","β-glucose ka polymer":"polymer of β-glucose","Glucose ka structure":"Structure of glucose","Sugar aur conc. HI.":"Sugar and conc. HI.","Lamba garam.":"Prolonged heating.","HI ke saath lamba garam karna padta hai.":"Prolonged heating with HI is needed.","Saare C–O bond tootte hain.":"All C–O bonds break.","Straight chain ka saboot.":"Evidence for a straight chain.","Lambe garam karne par saara oxygen hat jata hai. Isse pata chala ki chhe carbon seedhi chain mein hain.":"Long heating removes all the oxygen, showing that the six carbons form a straight chain.","Ek saaf equation nahi":"No single equation","Kai badlav ek saath hote hain.":"Several changes happen together.","Fructose bhi HI se reduce hota hai, par NCERT yeh reaction glucose ke structure ke liye deta hai.":"Fructose is also reduced by HI, but NCERT uses this reaction for the structure of glucose.","Glucose lo.":"Use glucose.","Yeh test monosaccharide ke structure ke liye hai.":"This test is about the structure of monosaccharides.","Is biomolecule mein woh group ya bond is reagent ke liye maujood ya khula nahi hai.":"The group or bond this reagent needs is absent or not free in this biomolecule.","C=O ki jagah C=N–OH.":"C=N–OH replaces C=O.","Carbonyl group ka saboot.":"Evidence for a carbonyl group.","Carbonyl group hydroxylamine se react karta hai.":"The carbonyl group reacts with hydroxylamine.","Free carbonyl group chahiye.":"A free carbonyl group is needed.","Compound aur HCN (zehrila).":"Compound and HCN (poisonous).","C=O π bond tootta hai.":"The C=O π bond breaks.","Carbonyl group par HCN judta hai.":"HCN adds to the carbonyl group.","Ketone group par HCN judta hai.":"HCN adds to the ketone group.","Aldehyde C–H tootta hai, C–OH banta hai.":"The aldehyde C–H breaks and C–OH forms.","Carbonyl group aldehyde hai, iska saboot.":"Evidence that the carbonyl group is an aldehyde.","Br₂ water mild oxidiser hai: sirf –CHO ko –COOH banata hai.":"Bromine water is a mild oxidiser: it turns only –CHO into –COOH.","Br₂ water sirf aldehyde group ko oxidise karta hai.":"Bromine water oxidises only an aldehyde group.","Fructose ketose hai, aur acidic medium mein aldose mein nahi badalta.":"Fructose is a ketose and does not change to an aldose in acidic medium.","Mild oxidiser ke liye free aldehyde chahiye.":"A mild oxidiser needs a free aldehyde.","Compound aur nitric acid.":"Compound and nitric acid.","Dono siron par oxidation.":"Oxidation at both ends.","1° alcoholic group ka saboot.":"Evidence for a primary alcohol group.","HNO₃ strong oxidiser hai: –CHO aur 1° –CH₂OH dono –COOH bante hain.":"HNO₃ is a strong oxidiser: both –CHO and the 1° –CH₂OH become –COOH.","Oxidation aur C–C tootna.":"Oxidation and C–C cleavage.","HNO₃ is compound ko kai chhote acids mein oxidise karta hai.":"HNO₃ oxidises this compound to several smaller acids.","Paanch O–H bond tootte hain.":"Five O–H bonds break.","Paanch –OH alag-alag carbon par hone ka saboot.":"Evidence for five –OH on different carbons.","Paanch –OH group acetylate hote hain.":"Five –OH groups are acetylated.","Saare free –OH acetylate ho sakte hain; NCERT iski equation nahi deta.":"All free –OH can be acetylated; NCERT gives no equation.","Compound aur 2,4-DNP.":"Compound and 2,4-DNP.","Yahi saboot hai ki glucose ka cyclic structure hai. Simple aldehyde lo to test positive.":"This is evidence for the ring structure of glucose. A simple aldehyde would test positive.","Glucose mainly cyclic hemiacetal form mein rehta hai, jisme free –CHO nahi.":"Glucose exists mainly as a cyclic hemiacetal with no free –CHO.","Open chain form bahut hi kam hota hai, isliye 2,4-DNP test negative aata hai.":"The open chain form is very scarce, so the 2,4-DNP test is negative.","Test saaf nahi.":"The test is not clear.","Sugars mein free carbonyl bahut kam hota hai.":"Sugars have very little free carbonyl.","Compound aur sodium hydrogensulphite.":"Compound and sodium hydrogensulphite.","Yeh open chain structure se samjhaya nahi ja sakta: cyclic structure ka saboot.":"The open chain cannot explain this: evidence for the ring structure.","–CHO cyclic structure mein band hai.":"–CHO is locked in the ring.","Isliye NaHSO₃ addition product nahi banta.":"So no NaHSO₃ addition product forms.","Simple aldehyde lo.":"Use a simple aldehyde.","Free aldehyde chahiye.":"A free aldehyde is needed.","Chandi ka aaina.":"Silver mirror.","Aldehyde C–H tootta hai.":"The aldehyde C–H breaks.","Glucose reducing sugar hai: open chain form ka –CHO oxidise hota hai.":"Glucose is a reducing sugar: the –CHO of the open form is oxidised.","Chandi ka aaina banta hai.":"A silver mirror forms.","Basic medium mein fructose aldose (glucose, mannose) mein badal jata hai.":"In basic medium fructose changes into aldoses (glucose, mannose).","Isliye reducing sugar.":"So it is a reducing sugar.","Koi mirror nahi.":"No mirror.","Pehle hydrolyse karo, phir Tollens test positive aayega.":"Hydrolyse first; then the Tollens test is positive.","Sucrose mein glucose ka C1 aur fructose ka C2 aapas mein jude hain.":"In sucrose C1 of glucose is joined to C2 of fructose.","Dono reducing group band hain, isliye non-reducing.":"Both reducing groups are used up, so it is non-reducing.","Ek unit ka C1 free hai, solution mein –CHO ban sakta hai.":"C1 of one unit is free and can open to –CHO in solution.","Free reducing end lagbhag nahi hai.":"There is practically no free reducing end.","Compound, Fehling A aur B.":"Compound, Fehling A and B.","Fehling test garam karke karte hain.":"The Fehling test is done with heating.","Laal precipitate.":"Red precipitate.","Reducing sugar Cu²⁺ ko Cu⁺ banata hai.":"A reducing sugar turns Cu²⁺ into Cu⁺.","Copper(I) oxide, laal precipitate":"Copper(I) oxide, red precipitate","Yeh bhi reducing sugar hai.":"This is also a reducing sugar.","Glucose, fructose, maltose ya lactose lo.":"Use glucose, fructose, maltose or lactose.","Is compound mein free reducing group nahi hai (ya na ke barabar).":"This compound has no free reducing group (or hardly any).","Cu²⁺ ko reduce karne wala –CHO nahi milta.":"There is no –CHO to reduce Cu²⁺.","Compound aur iodine in KI.":"Compound and iodine in KI.","Halka bhoora rang hi.":"Only the pale brown colour.","Starch lo.":"Use starch.","Neela rang I₂ ke amylose helix mein phasne se aata hai.":"The blue colour comes from I₂ trapped in the amylose helix.","Is molecule mein aisi lambi helix nahi hai.":"This molecule has no such long helix.","Gehra neela rang.":"Deep blue colour.","Amylose ki helix mein I₂ phas jata hai: rangeen complex.":"I₂ gets trapped in the amylose helix, forming a coloured complex.","Hydrolysis aur enzyme":"Hydrolysis and enzymes","Compound aur dilute HCl/H₂SO₄.":"Compound and dilute HCl/H₂SO₄.","Disaccharide ya starch lo.":"Use a disaccharide or starch.","Monosaccharide aur chhote tukdon mein hydrolyse nahi hota.":"It does not hydrolyse into smaller pieces.","Dilute acid ke saath garam karo.":"Heat with dilute acid.","Glucose aur Fructose.":"Glucose and fructose.","Glycosidic C–O bond tootta hai, paani judta hai.":"The glycosidic C–O bond breaks and water adds.","Hydrolysis ke baad rotation dextro se laevo ho jata hai: invert sugar.":"On hydrolysis the rotation changes from dextro to laevo: invert sugar.","Dilute HCl, garam.":"Dilute HCl, warm.","H⁺ glycosidic oxygen ko protonate karta hai.":"H⁺ protonates the glycosidic oxygen.","Glycosidic linkage (α-D-glucose ka C1 aur β-D-fructose ka C2) tootti hai.":"The glycosidic linkage (C1 of α-D-glucose to C2 of β-D-fructose) breaks.","Glucose aur Glucose.":"Glucose and glucose.","Glycosidic linkage (ek glucose ka C1 aur doosre ka C4) tootti hai.":"The glycosidic linkage (C1 of one glucose to C4 of the other) breaks.","Galactose aur Glucose.":"Galactose and glucose.","Glycosidic linkage (β-D-galactose ka C1 aur β-D-glucose ka C4) tootti hai.":"The glycosidic linkage (C1 of β-D-galactose to C4 of β-D-glucose) breaks.","Dilute H₂SO₄ ke saath 393 K, pressure mein.":"With dilute H₂SO₄ at 393 K under pressure.","Glycosidic bonds tootte hain.":"Glycosidic bonds break.","Glucose ka commercial source.":"The commercial source of glucose.","Starch ki saari glycosidic linkages tootti hain.":"All glycosidic linkages of starch break.","Garam acid chahiye, tab bhi dheere.":"Needs hot acid, and is still slow.","Dheere glucose.":"Glucose, slowly.","Cellulose sirf drastic acid hydrolysis se tootta hai.":"Cellulose breaks down only by drastic acid hydrolysis.","N par naya N–H bond.":"A new N–H bond on N.","Amino group H⁺ leta hai.":"The amino group takes H⁺.","Protein jam jata hai.":"The protein coagulates.","pH badalne se hydrogen bonds tootte hain: denaturation. Primary structure bachi rehti hai.":"A change of pH breaks hydrogen bonds: denaturation. The primary structure survives.","Compound aur uska specific enzyme.":"Compound and its specific enzyme.","Disaccharide lo.":"Use a disaccharide.","Yahan todne layak glycosidic linkage nahi hai.":"There is no glycosidic linkage to break here.","Invertase enzyme, halka garam (body jaisa temperature).":"Invertase, gently warm (body temperature).","Enzyme biocatalyst hai aur apne substrate ke liye specific.":"An enzyme is a biocatalyst, specific to its substrate.","Maltase enzyme, halka garam (body jaisa temperature).":"Maltase, gently warm (body temperature).","Lactase enzyme, halka garam (body jaisa temperature).":"Lactase, gently warm (body temperature).","Pehle maltose.":"Maltose first.","Diastase starch ko maltose mein todta hai.":"Diastase breaks starch into maltose.","Gaay jaise janwaron ke pet ke bacteria cellulase banate hain.":"Bacteria in the stomach of animals like cows make cellulase.","Insaan ke paas β-glycosidic linkage todne wala enzyme (cellulase) nahi hai.":"Humans have no enzyme (cellulase) to break β-glycosidic linkages.","Enzyme specific hote hain: starch wala enzyme cellulose par kaam nahi karta.":"Enzymes are specific: the enzyme for starch does not act on cellulose.","Sugar solution aur yeast.":"Sugar solution and yeast.","Bina hawa.":"Without air.","CO₂ ke bubbles, ethanol.":"CO₂ bubbles, ethanol.","C–C bonds tootte hain.":"C–C bonds break.","14% se zyada alcohol par zymase ruk jata hai.":"Above 14% alcohol zymase stops working.","Yeast ka zymase bina hawa ke sugar ko ferment karta hai.":"Zymase of yeast ferments sugar without air.","Pehle hydrolyse karke glucose banao.":"Hydrolyse first to make glucose.","Zymase seedha sirf simple hexose par kaam karta hai.":"Zymase acts directly only on simple hexoses.","Ghul ya phail jata hai.":"Dissolves or disperses.","Acid ya sahi enzyme daalo.":"Add acid or the right enzyme.","Paani mein ghulna ya phailna physical change hai.":"Dissolving or dispersing in water is a physical change.","Bina acid ya enzyme ke bond nahi tootte.":"Without acid or enzyme no bond breaks.","Nahi ghulta.":"Does not dissolve.","Drastic acid hydrolysis se tootta hai.":"It breaks down by drastic acid hydrolysis.","Cellulose ki chains aapas mein mazboot hydrogen bonds se bandhi hain.":"Cellulose chains are held together by strong hydrogen bonds.","Paani unhe alag nahi kar pata.":"Water cannot separate them.","Ghul jata hai.":"Dissolves.","O–H tootta hai, N–H banta hai.":"O–H breaks and N–H forms.","Zwitter ion ki wajah se high melting point.":"The zwitter ion explains the high melting point.","Paani mein.":"In water.","Usi molecule mein H⁺ –COOH se –NH₂ par jata hai.":"H⁺ moves from –COOH to –NH₂ within the molecule.","Sirf garam karo":"Heat only","Sirf compound aur heat.":"Just the compound and heat.","Zyada garam karne par sugar dehydrate aur decompose hota hai.":"On strong heating sugars dehydrate and decompose.","Acid ya enzyme se hydrolysis karo.":"Hydrolyse with acid or enzyme.","Ubalne se is molecule ke covalent bond nahi tootte.":"Boiling does not break the covalent bonds of this molecule.","Sirf ghulna ya phoolna hota hai.":"It only dissolves or swells.","Safed jam jata hai (coagulation).":"White coagulation.","Denaturation: secondary aur tertiary structure tootti hai.":"Denaturation: secondary and tertiary structure are destroyed.","Primary structure (amino acid sequence) bachi rehti hai.":"The primary structure (amino acid sequence) survives.","Amino acid aur protein":"Amino acids and proteins","Compound aur NaOH.":"Compound and NaOH.","Rang peela-bhoora ho sakta hai.":"The colour may turn yellow-brown.","Garam alkali sugars ko rearrange aur degrade karta hai.":"Hot alkali rearranges and degrades sugars.","Acid group base se react karta hai. Amino acid amphoteric hai.":"The acid group reacts with the base. An amino acid is amphoteric.","Strong base secondary aur tertiary structure bigad deta hai.":"A strong base destroys secondary and tertiary structure.","Compound, NaNO₂ aur HCl.":"Compound, NaNO₂ and HCl.","Glycine lo.":"Use glycine.","Free 1° amino group chahiye.":"A free 1° amino group is needed.","N₂ ke bubbles.":"N₂ bubbles.","C–N bond tootta hai.":"The C–N bond breaks.","N₂ naap kar amino acid ka estimation.":"Amino acids are estimated by measuring N₂.","1° aliphatic amino group N₂ deta hai.":"A 1° aliphatic amino group gives N₂.","Ek aur glycine":"Another glycine","Amino acid ke do molecule.":"Two molecules of an amino acid.","Peptide bond ke liye –NH₂ aur –COOH chahiye.":"A peptide bond needs –NH₂ and –COOH.","C–OH aur N–H tootte hain, C–N (peptide) bond banta hai.":"C–OH and N–H break and a C–N (peptide) bond forms.","Body mein enzymes/ribosome; lab mein protecting groups ke saath.":"By enzymes/ribosomes in the body; in the lab with protecting groups.","Ek ka –COOH aur doosre ka –NH₂ milkar peptide bond banate hain.":"–COOH of one and –NH₂ of another make a peptide bond.","Mukhya product para isomer.":"The para isomer is the major product.","p-Bromoanisole (mukhya)":"p-Bromoanisole (major)","Mukhya para-methylanisole.":"Mainly para-methylanisole.","Mukhya para product.":"Mainly the para product.","Mukhya product alkene.":"The main product is an alkene.","But-2-ene (mukhya, Saytzeff)":"But-2-ene (major, Saytzeff)","1,4-Dichlorobenzene mukhya.":"Mainly 1,4-dichlorobenzene.","Para-nitro mukhya.":"Mainly the para-nitro product.","Para product mukhya.":"Mainly the para product.","Halka acidic medium.":"Mildly acidic medium.","Halka alkaline medium (pH 9–10), 273–278 K.":"Mildly alkaline medium (pH 9–10), 273–278 K.","Halka acidic medium (pH 4–5), 273–278 K.":"Mildly acidic medium (pH 4–5), 273–278 K.","2-Chloro-2-methylpropane (mukhya)":"2-Chloro-2-methylpropane (major)","2-Bromo-2-methylpropane (mukhya)":"2-Bromo-2-methylpropane (major)","1-Bromopropane mukhya.":"Mainly 1-bromopropane."};
// English for any string the lab data produces; neutral strings pass through unchanged
const labText = t => typeof t === "string" && LANG === "en" ? EN_LAB[t] ?? t : t;

// Step-by-step mechanism animations. NCERT Class 11 Unit 8, plus mechanisms used in later units.
// step = [caption, molecule, arrows (electron movement that leads to the next step), half-headed?]
const m = mol;
const SCENES = [
  { g: "Bond tootna aur intermediates", t: "Homolysis: free radical", steps: [
    ["Cl–Cl bond ke dono electron bond mein hain. Light di jati hai.", m("a:Cl@1,1 b:Cl@2,1", "a-b"), [["a-b", "a"], ["a-b", "b"]], 1],
    ["Har Cl ek-ek electron le jata hai: do Cl• radical. Aadhe teer (fishhook) = ek electron.", m("a:Cl•@0.5,1 b:Cl•@2.5,1")]] },
  { g: "Bond tootna aur intermediates", t: "Heterolysis: ion banna", steps: [
    ["C–Br bond polar hai: Br zyada electronegative.", m("c:(CH₃)₃C@1,1 x:Br@2.5,1", "c-x"), [["c-x", "x"]]],
    ["Dono electron Br le jata hai: carbocation aur Br⁻.", m("c:(CH₃)₃C⁺@0.7,1 x:Br⁻@2.9,1")]] },
  { g: "Bond tootna aur intermediates", t: "Carbocation stability", steps: [
    ["Methyl cation: koi alkyl group nahi. Sabse kam stable.", m("c:C⁺@1.5,1 a:H@0.5,1 b:H@1.5,0 d:H@2.5,1", "c-a c-b c-d")],
    ["1°: ek CH₃ electron dhakelta hai (+I) aur hyperconjugation (3 C–H).", m("c:C⁺@1.5,1 a:CH₃@0.5,1 b:H@1.5,0 d:H@2.5,1", "c-a c-b c-d")],
    ["2°: do CH₃, 6 hyperconjugative C–H. Zyada stable.", m("c:C⁺@1.5,1 a:CH₃@0.5,1 b:CH₃@1.5,0 d:H@2.5,1", "c-a c-b c-d")],
    ["3°: teen CH₃, 9 C–H. Order: 3° > 2° > 1° > CH₃⁺. Free radical ka bhi yahi order; carbanion ka ulta.", m("c:C⁺@1.5,1 a:CH₃@0.5,1 b:CH₃@1.5,0 d:CH₃@2.5,1", "c-a c-b c-d")]] },
  { g: "Electronic effects", t: "Inductive effect", steps: [
    ["Seedhi chain mein sab C–C bond lagbhag non-polar.", m("c3:CH₃@0,1 c2:CH₂@1,1 c1:CH₂@2,1 x:H@3,1", "c3-c2 c2-c1 c1-x")],
    ["H ki jagah Cl: σ electron Cl ki taraf khinchte hain (−I). Asar door jaate hi tezi se ghatta hai.", m("c3:CH₃δδδ+@0,1 c2:CH₂δδ+@1.3,1 c1:CH₂δ+@2.6,1 x:Clδ−@3.8,1", "c3-c2 c2-c1 c1-x")]] },
  { g: "Electronic effects", t: "Resonance: carboxylate ion", steps: [
    ["Ek O double bond mein, doosre par negative charge.", m("r:CH₃@0,1 c:C@1,1 a:O@2,0.2 b:O⁻@2,1.8", "r-c c=a c-b"), [["b", "c-b"], ["c-a", "a"]]],
    ["Electron khisakte hain: ab doosra O double bond mein. Asli molecule dono ke beech hai.", m("r:CH₃@0,1 c:C@1,1 a:O⁻@2,0.2 b:O@2,1.8", "r-c c-a c=b"), [["a", "c-a"], ["c-b", "b"]]],
    ["Resonance hybrid: charge dono O par barabar. Isliye carboxylate stable aur acid strong.", m("r:CH₃@0,1 c:C@1,1 a:O½−@2,0.2 b:O½−@2,1.8", "r-c c-a c-b")]] },
  { g: "Substitution aur elimination", t: "SN2: ek step", steps: [
    ["OH⁻, Br ke ulti taraf se carbon par aata hai.", m("n:HO⁻@0,1 c:C@2,1 a:H@2,0 b:H@1.7,2 d:H@2.5,2 x:Br@3.4,1", "c-a c-b c-d c-x"), [["n", "c"], ["c-x", "x"]]],
    ["Transition state: C–O ban raha hai, C–Br toot raha hai. Teeno H ek plane mein.", m("n:HOδ−@0.6,1 c:C@2,1 a:H@2,0 b:H@2,2 d:H@2.4,1.8 x:Brδ−@3.4,1", "n-c c-a c-b c-d c-x")],
    ["Product ban gaya aur teeno H palat gaye (inversion, chhatri ulti). Rate = k[RX][OH⁻]. Methyl > 1° > 2° > 3°.", m("n:HO@0.8,1 c:C@2,1 a:H@2,0 b:H@2.3,2 d:H@1.5,2 x:Br⁻@3.9,1", "n-c c-a c-b c-d")]] },
  { g: "Substitution aur elimination", t: "SN1: do step", steps: [
    ["Step 1 (dheema): C–Br bond khud tootta hai.", m("c:C@2,1 a:CH₃@0.9,1 b:CH₃@2,0 d:CH₃@2,2 x:Br@3.1,1", "c-a c-b c-d c-x"), [["c-x", "x"]]],
    ["Flat (sp²) 3° carbocation. Paani dono taraf se aa sakta hai.", m("c:C⁺@2,1 a:CH₃@0.9,1 b:CH₃@2,0 d:CH₃@2,2 x:Br⁻@3.9,1 o:H₂O@3.1,2", "c-a c-b c-d"), [["o", "c"]]],
    ["Alcohol (H⁺ nikalne ke baad). Rate = k[RX]. 3° > 2° > 1°. Chiral carbon par racemisation.", m("c:C@2,1 a:CH₃@0.9,1 b:CH₃@2,0 d:CH₃@2,2 o:OH@3.1,1 x:HBr@3.9,2", "c-a c-b c-d c-o")]] },
  { g: "Substitution aur elimination", t: "E2: alcoholic KOH", steps: [
    ["Base beta carbon ka H pakadta hai.", m("n:C₂H₅O⁻@0,0 h:H@1,0.2 b:CH₂@1.3,1.2 a:CH₂@2.5,1.2 x:Br@3.5,1.2", "h-b b-a a-x"), [["n", "h"], ["h-b", "b-a"], ["a-x", "x"]]],
    ["Ek saath: C–H toota, C=C bana, Br⁻ gaya.", m("n:C₂H₅OH@0,0 h:H@0.9,0 b:CH₂@1.3,1.2 a:CH₂@2.5,1.2 x:Br⁻@4,1.2", "b=a")]] },
  { g: "Addition aur ring", t: "Markovnikov addition", steps: [
    ["Propene ka π bond H⁺ par attack karta hai.", m("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 h:H⁺@2.4,0 x:Br⁻@4,1", "m-p p=q"), [["p-q", "h"]]],
    ["H CH₂ par gaya, isliye 2° carbocation bana (1° se zyada stable). Ab Br⁻ attack.", m("m:CH₃@0,1 p:C⁺H@1.2,1 q:CH₂@2.4,1 h:H@2.4,0 x:Br⁻@1.2,2.2", "m-p p-q q-h"), [["x", "p"]]],
    ["2-Bromopropane mukhya product.", m("m:CH₃@0,1 p:CH@1.2,1 q:CH₂@2.4,1 h:H@2.4,0 x:Br@1.2,2.2", "m-p p-q q-h p-x")]] },
  { g: "Addition aur ring", t: "Electrophilic aromatic substitution", steps: [
    ["Nitrating mixture se NO₂⁺ banta hai. Ring ke π electron us par jate hain.", m("r:ring@1,1 h:H@2.2,1 e:NO₂⁺@3.6,0.3", "r-h"), [["r", "e"]]],
    ["Arenium ion: aromaticity thodi der ke liye gayi. Charge ring mein ghoomta hai.", m("r:ring@1,1 h:H@2.2,1.6 e:NO₂@2.2,0.2 p:+@0,1", "r-h r-e"), [["r-h", "r"]]],
    ["H⁺ nikla, aromaticity wapas: nitrobenzene.", m("r:ring@1,1 e:NO₂@2.2,1 h:H⁺@3.6,1.8", "r-e")]] },
  { g: "Addition aur ring", t: "Free radical chlorination", steps: [
    ["Initiation: light Cl₂ ko do radical mein todti hai.", m("a:Cl@1,1 b:Cl@2,1", "a-b"), [["a-b", "a"], ["a-b", "b"]], 1],
    ["Propagation 1: Cl• methane se H le leta hai.", m("a:Cl•@0,1 h:H@1.4,1 c:CH₃@2.6,1", "h-c")],
    ["HCl aur CH₃• bane.", m("a:Cl@0,1 h:H@1,1 c:CH₃•@2.6,1 d:Cl@3.6,1 e:Cl@4.6,1", "a-h d-e")],
    ["Propagation 2: CH₃• Cl₂ se Cl leta hai, naya Cl• banta hai (chain chalti rehti hai).", m("a:Cl@0,1 h:H@1,1 c:CH₃@2.6,1 d:Cl@3.6,1 e:Cl•@4.8,1", "a-h c-d")]] },
  { g: "Carbonyl aur alcohol", t: "Nucleophilic addition (C=O)", steps: [
    ["Carbonyl carbon δ+. CN⁻ usi par attack karta hai.", m("n:CN⁻@0,1.8 c:C@1.5,1 a:CH₃@0.5,0.4 b:H@2.5,1.8 o:O@2.3,0", "c-a c-b c=o"), [["n", "c"], ["c-o", "o"]]],
    ["Tetrahedral alkoxide ion (sp² se sp³).", m("n:CN@0.7,1.8 c:C@1.5,1 a:CH₃@0.5,0.4 b:H@2.5,1.8 o:O⁻@2.3,0 h:H⁺@3.8,0", "c-n c-a c-b c-o"), [["o", "h"]]],
    ["Cyanohydrin.", m("n:CN@0.7,1.8 c:C@1.5,1 a:CH₃@0.5,0.4 b:H@2.5,1.8 o:O@2.3,0 h:H@3.2,0", "c-n c-a c-b c-o o-h")]] },
  { g: "Carbonyl aur alcohol", t: "Acid dehydration of ethanol", steps: [
    ["Step 1: O ka lone pair H⁺ leta hai (fast).", m("a:CH₃@0,1 b:CH₂@1.2,1 o:OH@2.4,1 h:H⁺@3.8,1", "a-b b-o"), [["o", "h"]]],
    ["Step 2 (sabse dheema): paani nikalta hai.", m("a:CH₃@0,1 b:CH₂@1.2,1 o:OH₂⁺@2.6,1", "a-b b-o"), [["b-o", "o"]]],
    ["Step 3: padosi carbon se H⁺ nikalta hai.", m("a:CH₂@0,1 k:H@0,0 b:CH₂⁺@1.2,1 o:H₂O@3.2,1", "a-k a-b"), [["a-k", "a-b"]]],
    ["Ethene. Acid wapas mil gaya (catalyst).", m("a:CH₂@0,1 k:H⁺@0,0 b:CH₂@1.2,1 o:H₂O@3.2,1", "a=b")]] },
  { g: "Isomerism", t: "Structural isomers", steps: [
    ["C₄H₁₀O: butan-1-ol.", m("a:CH₃@0,1 b:CH₂@1,1 c:CH₂@2,1 d:CH₂@3,1 o:OH@4,1", "a-b b-c c-d d-o")],
    ["Position isomer: butan-2-ol (OH ki jagah badli). Yeh chiral bhi hai.", m("a:CH₃@0,1 b:CH₂@1,1 c:CH@2,1 d:CH₃@3,1 o:OH@2,2", "a-b b-c c-d c-o")],
    ["Chain isomer: 2-methylpropan-1-ol (chain ki shaakha badli).", m("a:CH₃@0,1 c:CH@1,1 b:CH₃@1,2 d:CH₂@2,1 o:OH@3,1", "a-c c-b c-d d-o")],
    ["Functional group isomer: ethoxyethane (alcohol ki jagah ether). Ethyl aur methyl-propyl ether aapas mein metamers.", m("a:CH₃@0,1 b:CH₂@1,1 o:O@2,1 c:CH₂@3,1 d:CH₃@4,1", "a-b b-o o-c c-d")]] },
  { g: "Biomolecules", t: "DNA base pairing", steps: [
    ["Do strand, bases andar ki taraf.", m("a:A@0,0 g:G@1.3,0 c:C@2.6,0 t:T@3.9,0 t2:T@0,2 c2:C@1.3,2 g2:G@2.6,2 a2:A@3.9,2", "a-g g-c c-t t2-c2 c2-g2 g2-a2")],
    ["A–T mein 2 hydrogen bond, G–C mein 3. Isliye strands complementary hain. RNA mein T ki jagah U.", m("a:A@0,0.5 g:G@1.3,0.5 c:C@2.6,0.5 t:T@3.9,0.5 t2:T@0,1.5 c2:C@1.3,1.5 g2:G@2.6,1.5 a2:A@3.9,1.5", "a-g g-c c-t t2-c2 c2-g2 g2-a2 a=t2 g#c2 c#g2 t=a2")]] }
];

// shown above each animation: [what it is and why it matters, exam points, NCERT section to read]
const ABOUT = {
  "Homolysis: free radical": ["Covalent bond do barabar hisson mein tootta hai: har atom ek electron le jata hai. Bante hain free radicals, jinke paas ek akela (unpaired) electron hota hai aur isliye bahut reactive hote hain.", ["Light, heat ya peroxide se hota hai.", "Radical stability: 3° > 2° > 1° > methyl."], "8-7"],
  "Heterolysis: ion banna": ["Bond ke dono electron zyada electronegative atom le jata hai. Ek positive aur ek negative ion banta hai.", ["Polar bond aur polar solvent mein aasan.", "Carbon par + ho to carbocation, − ho to carbanion."], "8-7"],
  "Carbocation stability": ["Carbocation ka carbon electron ka bhookha hai. Jitne zyada alkyl group, utna positive charge phailta hai aur ion stable hota hai.", ["Do wajah: +I effect aur hyperconjugation.", "SN1, E1, Markovnikov addition aur dehydration, sab isi order par chalte hain."], "8-7"],
  "Inductive effect": ["Polar σ bond ka asar chain mein aage khisakta hai. Yeh permanent effect hai aur doori ke saath tezi se kamzor hota hai.", ["−I group acid strength badhata hai.", "+I group (alkyl) base strength aur carbocation stability badhata hai."], "8-7"],
  "Resonance: carboxylate ion": ["Jab π electron ya lone pair ek se zyada jagah phail sake, to ek structure kaafi nahi hota. Asli ion saari structures ka hybrid hai.", ["Resonance mein sirf electron chalte hain, atom nahi.", "Isi wajah se carboxylic acid, alcohol se bahut zyada acidic hai."], "8-7"],
  "SN2: ek step": ["Substitution nucleophilic bimolecular: nucleophile ka aana aur leaving group ka jana ek hi step mein.", ["Rate substrate aur nucleophile dono par depend.", "Inversion of configuration. Bheed kam ho to tez."], "8-7"],
  "SN1: do step": ["Substitution nucleophilic unimolecular: pehle bond tootkar carbocation, phir nucleophile.", ["Dheema step pehla hai, isliye rate sirf substrate par.", "Polar protic solvent aur stable carbocation madad karte hain."], "8-7"],
  "E2: alcoholic KOH": ["Elimination: base beta H leta hai aur usi waqt halide nikalta hai, C=C banta hai.", ["Alcoholic KOH + heat: elimination. Aqueous KOH: substitution.", "Kai alkene ban sakein to Saytzeff wala mukhya."], "8-7"],
  "Markovnikov addition": ["Unsymmetrical alkene par HX judne mein H us carbon par jata hai jahan pehle se zyada H hain.", ["Asli wajah: zyada stable carbocation banta hai.", "HBr + peroxide mein ulta (anti-Markovnikov)."], "8-7"],
  "Electrophilic aromatic substitution": ["Benzene addition ki jagah substitution karta hai, taaki aromatic stability bachi rahe.", ["Teen step: electrophile banna, arenium ion, H⁺ nikalna.", "Nitration, halogenation, sulphonation, Friedel-Crafts isi raaste se."], "8-7"],
  "Free radical chlorination": ["Alkane aur halogen UV light mein chain reaction se react karte hain.", ["Initiation, propagation, termination.", "Side product mein ethane milna is mechanism ka saboot hai."], "8-7"],
  "Nucleophilic addition (C=O)": ["Carbonyl carbon δ+ hai, isliye nucleophile us par judta hai aur π electrons oxygen par chale jate hain.", ["Aldehyde ketone se zyada reactive.", "Carbon sp² (flat) se sp³ (tetrahedral) ban jata hai."], "8-7"],
  "Acid dehydration of ethanol": ["Alcohol se paani nikaal kar alkene banane ka teen-step raasta.", ["Carbocation banna sabse dheema step.", "Aasani: 3° > 2° > 1° alcohol."], "8-7"],
  "Structural isomers": ["Formula same, atoms ke judne ka tareeka alag. Properties bhi alag.", ["Chain, position, functional group aur metamerism.", "C₄H₁₀O mein alcohol aur ether dono aate hain."], "8-6"],
  "DNA base pairing": ["DNA ki do strands bases ke beech hydrogen bonds se judi hain.", ["A=T do bond, G≡C teen bond.", "RNA mein thymine ki jagah uracil."], "8-1"]
};

// English for the mechanism animations. key = scene id (its Hinglish title); value = [title, group, description, points, step captions]
{
const EN = {
"Homolysis: free radical": ["Homolysis: free radicals", "Bond breaking and intermediates", "A covalent bond splits evenly: each atom takes one electron. The products are free radicals, which carry one unpaired electron and are therefore very reactive.", ["Caused by light, heat or peroxide.", "Radical stability: 3° > 2° > 1° > methyl."],
  ["Both electrons of the Cl–Cl bond are in the bond. Light is shone on it.", "Each Cl takes one electron: two Cl• radicals. A half-headed (fishhook) arrow means one electron."]],
"Heterolysis: ion banna": ["Heterolysis: forming ions", "Bond breaking and intermediates", "The more electronegative atom takes both electrons. A positive and a negative ion form.", ["Easy with a polar bond and a polar solvent.", "Positive carbon is a carbocation, negative carbon a carbanion."],
  ["The C–Br bond is polar: Br is more electronegative.", "Br takes both electrons: a carbocation and Br⁻."]],
"Carbocation stability": ["Carbocation stability", "Bond breaking and intermediates", "The carbocation carbon is short of electrons. More alkyl groups spread the positive charge and stabilise the ion.", ["Two reasons: +I effect and hyperconjugation.", "SN1, E1, Markovnikov addition and dehydration all follow this order."],
  ["Methyl cation: no alkyl group. Least stable.", "1°: one CH₃ pushes electrons (+I) and gives hyperconjugation (3 C–H).", "2°: two CH₃, 6 hyperconjugative C–H. More stable.", "3°: three CH₃, 9 C–H. Order: 3° > 2° > 1° > CH₃⁺. Radicals follow the same order; carbanions the reverse."]],
"Inductive effect": ["Inductive effect", "Electronic effects", "The pull of a polar σ bond is passed along the chain. It is permanent and weakens quickly with distance.", ["A −I group raises acid strength.", "A +I group (alkyl) raises base strength and carbocation stability."],
  ["In a plain chain all C–C bonds are nearly non-polar.", "Replace H by Cl: σ electrons are drawn towards Cl (−I). The effect fades quickly with distance."]],
"Resonance: carboxylate ion": ["Resonance: carboxylate ion", "Electronic effects", "When π electrons or a lone pair can spread over more than one place, one structure is not enough. The real ion is a hybrid of all of them.", ["In resonance only electrons move, never atoms.", "This is why a carboxylic acid is far more acidic than an alcohol."],
  ["One O is double bonded, the other carries the negative charge.", "The electrons shift: now the other O is double bonded. The real molecule is in between.", "Resonance hybrid: the charge is shared equally by both O. So carboxylate is stable and the acid strong."]],
"SN2: ek step": ["SN2: one step", "Substitution and elimination", "Substitution nucleophilic bimolecular: the nucleophile arrives and the leaving group departs in a single step.", ["Rate depends on both substrate and nucleophile.", "Inversion of configuration. Fast when crowding is low."],
  ["OH⁻ approaches the carbon from the side opposite to Br.", "Transition state: C–O is forming, C–Br is breaking. The three H lie in one plane.", "The product has formed and the three H have flipped (inversion). Rate = k[RX][OH⁻]. Methyl > 1° > 2° > 3°."]],
"SN1: do step": ["SN1: two steps", "Substitution and elimination", "Substitution nucleophilic unimolecular: first the bond breaks to a carbocation, then the nucleophile adds.", ["The first step is slow, so the rate depends only on the substrate.", "Polar protic solvents and stable carbocations help."],
  ["Step 1 (slow): the C–Br bond breaks on its own.", "A flat (sp²) 3° carbocation. Water can come from either face.", "Alcohol (after losing H⁺). Rate = k[RX]. 3° > 2° > 1°. A chiral carbon is racemised."]],
"E2: alcoholic KOH": ["E2: alcoholic KOH", "Substitution and elimination", "Elimination: the base takes a beta H while the halide leaves, forming C=C.", ["Alcoholic KOH with heat eliminates; aqueous KOH substitutes.", "If several alkenes are possible, the Saytzeff product is major."],
  ["The base grabs an H from the beta carbon.", "All at once: C–H breaks, C=C forms, Br⁻ leaves."]],
"Markovnikov addition": ["Markovnikov addition", "Addition and rings", "When HX adds to an unsymmetrical alkene, H goes to the carbon that already has more H.", ["The real reason: the more stable carbocation forms.", "With HBr and peroxide it is reversed (anti-Markovnikov)."],
  ["The π bond of propene attacks H⁺.", "H went to CH₂, giving a 2° carbocation (more stable than 1°). Now Br⁻ attacks.", "2-Bromopropane is the major product."]],
"Electrophilic aromatic substitution": ["Electrophilic aromatic substitution", "Addition and rings", "Benzene substitutes instead of adding, so that its aromatic stability survives.", ["Three steps: make the electrophile, arenium ion, lose H⁺.", "Nitration, halogenation, sulphonation and Friedel-Crafts all use this route."],
  ["The nitrating mixture makes NO₂⁺. The ring's π electrons move to it.", "Arenium ion: aromaticity is lost for a moment. The charge moves round the ring.", "H⁺ leaves, aromaticity returns: nitrobenzene."]],
"Free radical chlorination": ["Free radical chlorination", "Addition and rings", "An alkane and a halogen react in UV light by a chain reaction.", ["Initiation, propagation, termination.", "Finding ethane as a by-product is evidence for this mechanism."],
  ["Initiation: light splits Cl₂ into two radicals.", "Propagation 1: Cl• takes an H from methane.", "HCl and CH₃• have formed.", "Propagation 2: CH₃• takes Cl from Cl₂ and a new Cl• forms, so the chain goes on."]],
"Nucleophilic addition (C=O)": ["Nucleophilic addition (C=O)", "Carbonyl and alcohol", "The carbonyl carbon is δ+, so a nucleophile adds to it and the π electrons move to oxygen.", ["Aldehydes are more reactive than ketones.", "The carbon changes from sp² (flat) to sp³ (tetrahedral)."],
  ["The carbonyl carbon is δ+. CN⁻ attacks it.", "Tetrahedral alkoxide ion (sp² to sp³).", "Cyanohydrin."]],
"Acid dehydration of ethanol": ["Acid dehydration of ethanol", "Carbonyl and alcohol", "The three-step route that removes water from an alcohol to give an alkene.", ["Forming the carbocation is the slowest step.", "Ease: 3° > 2° > 1° alcohol."],
  ["Step 1: a lone pair on O takes H⁺ (fast).", "Step 2 (slowest): water leaves.", "Step 3: H⁺ leaves from the neighbouring carbon.", "Ethene. The acid is regenerated (catalyst)."]],
"Structural isomers": ["Structural isomers", "Isomerism", "Same formula, atoms joined differently, so different properties.", ["Chain, position, functional group and metamerism.", "C₄H₁₀O includes both alcohols and ethers."],
  ["C₄H₁₀O: butan-1-ol.", "Position isomer: butan-2-ol (the OH has moved). It is also chiral.", "Chain isomer: 2-methylpropan-1-ol (the chain is branched).", "Functional isomer: ethoxyethane (an ether instead of an alcohol). It and methyl propyl ether are metamers."]],
"DNA base pairing": ["DNA base pairing", "Biomolecules", "The two strands of DNA are held by hydrogen bonds between bases.", ["A=T has two bonds, G≡C three.", "RNA has uracil instead of thymine."],
  ["Two strands, bases facing inwards.", "A–T has 2 hydrogen bonds, G–C has 3. So the strands are complementary. RNA has U instead of T."]]
};
if (LANG === "en") for (const s of SCENES) {
  const [title, group, text, points, steps] = EN[s.t];
  s.label = title; s.g = group;
  ABOUT[s.t] = [text, points, ABOUT[s.t][2]];
  s.steps = s.steps.map((x, i) => [steps[i], ...x.slice(1)]);
}
}

// Turns <figure data-scene="title"> into a step-by-step mechanism animation.
function player(box) {
  const s = SCENES.find(x => x.t === box.dataset.scene);
  const name = s.label || s.t;
  box.innerHTML = `<figcaption><b>${name}</b></figcaption><svg viewBox="0 0 520 300" role="img" aria-label="${name}"></svg>
    <p aria-live="polite"></p><div class="row"><button>${tr("Back", "Peeche")}</button><button></button><span></span></div>`;
  const svg = box.querySelector("svg"), view = stage(svg), text = box.querySelector("p"), count = box.querySelector("span");
  const [prev, next] = box.querySelectorAll("button");
  let step = 0, timer;
  function show(moved) {
    clearTimeout(timer);
    const [caption, molecule, arrows, half] = s.steps[step];
    view.fit(s.steps.map(x => x[1]));             // one scale per scene, so atoms move only when chemistry moves them
    svg.querySelector(".arrows")?.remove();
    if (moved) view.morph(molecule); else view.draw(molecule);
    if (arrows) timer = setTimeout(() => view.arrows(molecule, arrows, half), moved ? 1300 : 200);
    text.textContent = caption;
    count.textContent = `Step ${step + 1} / ${s.steps.length}`;
    prev.disabled = step === 0;
    next.textContent = step === s.steps.length - 1 ? tr("Start again", "Shuru se") : tr("Next step", "Agla step");
  }
  next.onclick = () => { const last = step === s.steps.length - 1; step = last ? 0 : step + 1; show(!last); };
  prev.onclick = () => { step--; show(false); };
  show(false);
}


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

addEventListener("pagehide", () => window.speechSynthesis?.cancel());

// Interactive animation types beyond the molecule board:
// 3D rotate, energy profile, Newman rotation, comparison bars, reaction map.  Needs tr() from lang.js.
const WIDGETS = (() => {
  const el = (box, title, help, body) => {
    box.innerHTML = `<figcaption><b>${title}</b></figcaption><p class="help">${help}</p>${body}`;
    return s => box.querySelector(s);
  };
  const range = (id, label, min, max, value, step = 1) => `<label class="slide">${label}<input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
  const chips = list => `<div class="row chips">${list.map((t, i) => `<button data-i="${i}">${t}</button>`).join("")}</div>`;
  const wire = (box, fn) => box.querySelectorAll(".chips button").forEach(b => b.onclick = () => fn(+b.dataset.i));
  const press = (box, i) => box.querySelectorAll(".chips button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === i));
  let uid = 0;

  // ---------- 3D molecule you can turn ----------
  const t = 1 / Math.sqrt(3);
  const hexagon = (r, label) => [0, 1, 2, 3, 4, 5].map(i => [label, r * Math.cos(i * Math.PI / 3), r * Math.sin(i * Math.PI / 3), 0]);
  const chiral = flip => ({ atoms: [["C", 0, 0, 0], ["OH", flip * t, t, t], ["CH₃", flip * -t, -t, t], ["C₂H₅", flip * -t, t, -t], ["H", flip * t, -t, -t]].map(([l, x, y, z]) => [l, x * 1.5, y * 1.5, z * 1.5]), bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] });
  const SHAPES = {
    methane: { atoms: [["C", 0, 0, 0], ["H", t, t, t], ["H", -t, -t, t], ["H", -t, t, -t], ["H", t, -t, -t]].map(([l, x, y, z]) => [l, x * 1.5, y * 1.5, z * 1.5]), bonds: [[0, 1], [0, 2], [0, 3], [0, 4]], note: ["sp³: tetrahedral, 109.5°", "sp³: tetrahedral, 109.5°"] },
    ethene: { atoms: [["C", -.6, 0, 0], ["C", .6, 0, 0], ["H", -1.2, 1, 0], ["H", -1.2, -1, 0], ["H", 1.2, 1, 0], ["H", 1.2, -1, 0]], bonds: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], note: ["sp²: all six atoms in one plane, 120°. Turn it edge-on to check.", "sp²: chhe atom ek plane mein, 120°. Ghuma kar kinare se dekho."] },
    ethyne: { atoms: [["H", -1.7, 0, 0], ["C", -.6, 0, 0], ["C", .6, 0, 0], ["H", 1.7, 0, 0]], bonds: [[0, 1], [1, 2, 3], [2, 3]], note: ["sp: a straight line, 180°", "sp: seedhi line, 180°"] },
    benzene: { atoms: [...hexagon(1.1, "C"), ...hexagon(1.9, "H")], bonds: [0, 1, 2, 3, 4, 5].flatMap(i => [[i, (i + 1) % 6, i % 2 ? 1 : 2], [i, i + 6]]), note: ["Planar ring: that is what lets the six π electrons delocalise.", "Planar ring: isi wajah se chhe π electron ghoom paate hain."] },
    mirrorA: { ...chiral(1), note: ["Butan-2-ol, one enantiomer. Try to match it with the next one: you cannot.", "Butan-2-ol, ek enantiomer. Agle wale se milane ki koshish karo: nahi milega."] },
    mirrorB: { ...chiral(-1), note: ["Its mirror image: the other enantiomer.", "Iski mirror image: doosra enantiomer."] }
  };
  const atomColour = l => l === "H" ? "#fff" : l.startsWith("O") ? "#ff9d94" : l.startsWith("C") ? "#cfd8dc" : "#9fd3ff";
  function threeD(box, names) {
    const labels = { methane: "CH₄", ethene: "C₂H₄", ethyne: "C₂H₂", benzene: "C₆H₆", mirrorA: tr("Chiral A", "Chiral A"), mirrorB: tr("Mirror B", "Mirror B") };
    const $ = el(box, tr("Turn the molecule in 3D", "Molecule ko 3D mein ghumao"), tr("Drag on the picture to rotate it.", "Chitra par ungli ya mouse se kheench kar ghumao."),
      chips(names.map(n => labels[n])) + `<svg viewBox="0 0 330 260" class="spin" role="img" aria-label="3D molecule"></svg><p class="note"></p><div class="row"><button class="auto" aria-pressed="false">${tr("Auto spin", "Apne aap ghume")}</button></div>`);
    const svg = $("svg");
    let cur = 0, ax = -.4, ay = .6, drag = null, spinning = false, frame = 0, last = 0;
    const redraw = () => { frame ||= requestAnimationFrame(() => { frame = 0; draw(); }); };   // one draw per screen frame
    function draw() {
      const m = SHAPES[names[cur]];
      const p = m.atoms.map(([label, x, y, z]) => {
        const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = -x * Math.sin(ay) + z * Math.cos(ay);
        const y2 = y * Math.cos(ax) - z1 * Math.sin(ax), z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
        const depth = 1 + z2 * .11;
        return { label, x: 165 + x1 * 62 * depth, y: 130 - y2 * 62 * depth, z: z2, r: Math.max(13, label.length * 5 + 6) * depth };
      });
      const items = m.bonds.map(([a, b, n = 1]) => {
        const A = p[a], B = p[b], len = Math.hypot(B.x - A.x, B.y - A.y) || 1, ox = -(B.y - A.y) / len, oy = (B.x - A.x) / len;
        const offs = n === 1 ? [0] : n === 2 ? [-4, 4] : [-6, 0, 6];
        // stop at the circle edges, so a bond never crosses the letters of its own atoms
        const ux = (B.x - A.x) / len, uy = (B.y - A.y) / len, from = A.r - 1, to = len - B.r + 1;
        return { z: (A.z + B.z) / 2, s: to <= from ? "" : offs.map(o => `<line x1="${A.x + ux * from + ox * o}" y1="${A.y + uy * from + oy * o}" x2="${A.x + ux * to + ox * o}" y2="${A.y + uy * to + oy * o}" stroke="#1c1c1c" stroke-width="3"/>`).join("") };
      }).concat(p.map(a => ({ z: a.z, s: `<circle cx="${a.x}" cy="${a.y}" r="${a.r}" fill="${atomColour(a.label)}" stroke="#1c1c1c" stroke-width="2"/><text x="${a.x}" y="${a.y}" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="700">${a.label}</text>` })));
      svg.innerHTML = items.sort((u, v) => u.z - v.z).map(i => i.s).join("");
      $(".note").textContent = tr(...m.note);
      press(box, cur);
    }
    wire(box, i => { cur = i; draw(); });
    svg.onpointerdown = e => { e.preventDefault(); drag = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); };
    svg.onpointermove = e => { if (!drag) return; ay += (e.clientX - drag[0]) * .012; ax += (e.clientY - drag[1]) * .012; drag = [e.clientX, e.clientY]; redraw(); };
    svg.onpointerup = svg.onpointercancel = () => { drag = null; };
    const turn = now => {
      if (!spinning || !svg.isConnected) return;
      ay += Math.min(now - last, 50) * .00075; last = now; draw();
      requestAnimationFrame(turn);
    };
    $(".auto").onclick = e => {
      spinning = !spinning;
      e.target.setAttribute("aria-pressed", spinning);
      if (spinning) { last = performance.now(); requestAnimationFrame(turn); }
    };
    draw();
  }

  // ---------- energy profile with a ball you can push along ----------
  const PROFILES = {
    sn2: { name: "SN2", pts: [[0, 40], [50, 100], [100, 20]], stops: [[0, "R–X + Nu⁻", "R–X + Nu⁻"], [50, "one transition state", "ek hi transition state"], [100, "product", "product"]] },
    sn1: { name: "SN1", pts: [[0, 40], [28, 110], [50, 70], [68, 88], [100, 20]], stops: [[0, "R–X", "R–X"], [28, "high first hill: slow step", "pehla ooncha pahaad: dheema step"], [50, "carbocation in a valley", "ghaati mein carbocation"], [68, "small second hill", "chhota doosra pahaad"], [100, "product", "product"]] },
    cat: { name: tr("Catalyst", "Catalyst"), pts: [[0, 40], [50, 112], [100, 25]], low: [[0, 40], [50, 72], [100, 25]], stops: [[0, "reactant", "reactant"], [50, "catalyst lowers the hill, not the start or end", "catalyst pahaad ghatata hai, shuru aur ant wahi"], [100, "product", "product"]] }
  };
  const curve = pts => {
    const at = x => {                                   // smooth step between neighbouring control points
      let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++;
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], u = (x - x0) / (x1 - x0);
      return y0 + (y1 - y0) * (1 - Math.cos(Math.PI * u)) / 2;
    };
    return { at, path: "M" + Array.from({ length: 101 }, (_, x) => `${30 + x * 2.8},${230 - at(x) * 1.7}`).join("L") };
  };
  function energy(box, names) {
    const $ = el(box, tr("Energy profile: climb the hill", "Energy profile: pahaad chadho"), tr("Move the slider to push the reaction forward.", "Slider khiskao aur reaction ko aage badhao."),
      chips(names.map(n => PROFILES[n].name)) + `<svg viewBox="0 0 330 260" role="img" aria-label="energy diagram"></svg>` + range("x" + ++uid, tr("Progress of reaction", "Reaction ki progress"), 0, 100, 0) + `<p class="note"></p>`);
    const svg = $("svg"), slider = $("input");
    let cur = 0;
    function draw() {
      const P = PROFILES[names[cur]], c = curve(P.pts), x = +slider.value, low = P.low && curve(P.low);
      const near = P.stops.reduce((a, b) => Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a);
      svg.innerHTML = `<path d="M30 20V232H318" fill="none" stroke="#1c1c1c" stroke-width="2"/><text x="12" y="130" transform="rotate(-90 12 130)" text-anchor="middle" font-size="12">${tr("energy", "energy")}</text>
        <path d="${c.path}" fill="none" stroke="#1c1c1c" stroke-width="3"/>${low ? `<path d="${low.path}" fill="none" stroke="#23764a" stroke-width="3" stroke-dasharray="7 5"/>` : ""}
        <circle cx="${30 + x * 2.8}" cy="${230 - c.at(x) * 1.7 - 9}" r="9" fill="#e8730c" stroke="#1c1c1c" stroke-width="2"/>
        ${low ? `<circle cx="${30 + x * 2.8}" cy="${230 - low.at(x) * 1.7 - 9}" r="9" fill="#6fcf97" stroke="#1c1c1c" stroke-width="2"/>` : ""}`;
      $(".note").textContent = tr(near[1], near[2]);
      press(box, cur);
    }
    wire(box, i => { cur = i; slider.value = 0; draw(); });
    slider.oninput = draw;
    draw();
  }

  // ---------- Newman projection with a live strain curve ----------
  function newman(box) {
    const $ = el(box, tr("Rotate ethane", "Ethane ko ghumao"), tr("Turn the back carbon and watch the strain energy.", "Peeche wale carbon ko ghumao aur strain energy dekho."),
      `<svg viewBox="0 0 330 330" role="img" aria-label="Newman projection"></svg>` + range("x" + ++uid, tr("Dihedral angle", "Dihedral angle"), 0, 360, 60) + `<p class="note"></p>`);
    const svg = $("svg"), slider = $("input");
    const spoke = (deg, r) => [165 + r * Math.sin(deg * Math.PI / 180), 100 - r * Math.cos(deg * Math.PI / 180)];
    const hydrogen = ([x, y], fill) => `<circle cx="${x}" cy="${y}" r="13" fill="${fill}" stroke="#1c1c1c" stroke-width="2"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="700">H</text>`;
    function draw() {
      const a = +slider.value, e = 12.5 * (1 + Math.cos(3 * a * Math.PI / 180)) / 2;
      const back = [0, 120, 240].map(d => { const [x, y] = spoke(d + a, 82); return `<path d="M165 100L${x} ${y}" stroke="#7b8a90" stroke-width="4"/>${hydrogen([x, y], "#cfd8dc")}`; }).join("");
      const front = [0, 120, 240].map(d => { const [x, y] = spoke(d, 64); return `<path d="M165 100L${x} ${y}" stroke="#1c1c1c" stroke-width="4"/>${hydrogen([x, y], "#fff")}`; }).join("");
      const graph = "M" + Array.from({ length: 73 }, (_, i) => `${30 + i * 3.75},${305 - 12.5 * (1 + Math.cos(15 * i * Math.PI / 180)) / 2 * 6}`).join("L");
      svg.innerHTML = `${back}<circle cx="165" cy="100" r="34" fill="#fff" stroke="#1c1c1c" stroke-width="3"/>${front}<circle cx="165" cy="100" r="5" fill="#1c1c1c"/>
        <path d="M30 220V305H302" fill="none" stroke="#1c1c1c" stroke-width="2"/><path d="${graph}" fill="none" stroke="#a86a00" stroke-width="3"/>
        <circle cx="${30 + a * .75}" cy="${305 - e * 6}" r="7" fill="#e8730c"/><text x="30" y="322" font-size="11">0°</text><text x="282" y="322" font-size="11">360°</text><text x="34" y="216" font-size="11">kJ/mol</text>`;
      const name = a % 120 === 0 ? tr("Eclipsed: maximum strain", "Eclipsed: sabse zyada strain") : (a - 60) % 120 === 0 ? tr("Staggered: most stable", "Staggered: sabse stable") : "Skew";
      $(".note").textContent = `${a}°  ${name}.  ${e.toFixed(1)} kJ/mol`;
    }
    slider.oninput = draw;
    draw();
  }

  // ---------- comparison bars from NCERT tables ----------
  const SETS = {
    pka: { name: ["Acid strength (pKa)", "Acid strength (pKa)"], note: ["Smaller pKa = stronger acid.", "pKa chhota = acid zyada strong."], rows: [["CF₃COOH", 0.23], ["C₆H₅COOH", 4.19], ["CH₃COOH", 4.76], ["p-O₂NC₆H₄OH", 7.1], ["C₆H₅OH", 10.0], ["p-CH₃C₆H₄OH", 10.2], ["C₂H₅OH", 15.9]] },
    pkb: { name: ["Base strength (pKb)", "Base strength (pKb)"], note: ["Smaller pKb = stronger base.", "pKb chhota = base zyada strong."], rows: [["(C₂H₅)₂NH", 3.0], ["(C₂H₅)₃N", 3.25], ["(CH₃)₂NH", 3.27], ["C₂H₅NH₂", 3.29], ["CH₃NH₂", 3.38], ["(CH₃)₃N", 4.22], ["NH₃", 4.75], ["C₆H₅NH₂", 9.38]] },
    bpAlkane: { name: ["Branching and boiling point", "Branching aur boiling point"], note: ["Same formula C₅H₁₂: more branching, lower boiling point (K).", "Same formula C₅H₁₂: zyada branching, kam boiling point (K)."], rows: [["pentane", 309], ["2-methylbutane", 301], ["2,2-dimethylpropane", 282.5]] },
    bpOxygen: { name: ["Hydrogen bonding and b.p.", "Hydrogen bonding aur b.p."], note: ["Similar mass: H-bonding raises the boiling point (K).", "Lagbhag same mass: H-bond boiling point badhata hai (K)."], rows: [["n-butane", 273], ["methoxyethane", 281], ["propanal", 322], ["acetone", 329], ["propan-1-ol", 370]] },
    bpAmine: { name: ["Amine boiling points", "Amine ke boiling points"], note: ["Isomers (K): 1° > 2° > 3°, alcohol higher still.", "Isomers (K): 1° > 2° > 3°, alcohol sabse upar."], rows: [["(CH₃)₂CHC₂H₅", 300.8], ["C₂H₅N(CH₃)₂ (3°)", 310.5], ["(C₂H₅)₂NH (2°)", 329.3], ["n-C₄H₉NH₂ (1°)", 350.8], ["n-C₄H₉OH", 390.3]] },
    bond: { name: ["C–X bond strength", "C–X bond ki taakat"], note: ["Bond enthalpy in kJ/mol: C–I breaks most easily.", "Bond enthalpy kJ/mol: C–I sabse aasani se tootta hai."], rows: [["C–F", 452], ["C–Cl", 351], ["C–Br", 293], ["C–I", 234]] }
  };
  function bars(box, names) {
    const $ = el(box, tr("Compare the numbers", "Numbers compare karo"), tr("First guess the order, then press Show.", "Pehle kram ka andaza lagao, phir Dikhao dabao."),
      chips(names.map(n => tr(...SETS[n].name))) + `<div class="bars"></div><p class="note"></p><div class="row"><button class="go">${tr("Show", "Dikhao")}</button></div>`);
    let cur = 0;
    function draw(show) {
      const S = SETS[names[cur]], max = Math.max(...S.rows.map(r => r[1]));
      $(".bars").innerHTML = S.rows.map(([label, v]) => `<div class="bar"><span>${label}</span><i><b data-w="${v / max * 100}" style="width:${show ? v / max * 100 : 0}%"></b></i><em>${show ? v : "?"}</em></div>`).join("");
      $(".note").textContent = show ? tr(...S.note) : "";
      press(box, cur);
    }
    wire(box, i => { cur = i; draw(false); });
    $(".go").onclick = () => { draw(false); const S = SETS[names[cur]]; $(".note").textContent = tr(...S.note); const max = Math.max(...S.rows.map(r => r[1]));
      requestAnimationFrame(() => requestAnimationFrame(() => box.querySelectorAll(".bar").forEach((d, i) => { d.querySelector("b").style.width = S.rows[i][1] / max * 100 + "%"; d.querySelector("em").textContent = S.rows[i][1]; }))); };
    draw(false);
  }

  return { threeD, energy, newman, bars };
})();

// Conversions as a graph: [from, to, reagent]. Pick two compounds and see a route.
const ROUTES = [
  ["Alkane", "Haloalkane", "X₂, UV light"], ["Haloalkane", "Alcohol", "aq. KOH"], ["Haloalkane", "Alkene", "alc. KOH, heat"], ["Haloalkane", "Nitrile", "KCN"], ["Haloalkane", "Grignard", "Mg, dry ether"], ["Haloalkane", "Alkane", "LiAlH₄"], ["Haloalkane", "Amine", "NH₃ (excess)"], ["Haloalkane", "Ether", "RONa"],
  ["Alkene", "Alcohol", "H₂O, H⁺"], ["Alkene", "Haloalkane", "HX"], ["Alkene", "Alkane", "H₂, Ni"], ["Alkene", "Aldehyde", "O₃, then Zn/H₂O"], ["Alkyne", "Alkene", "H₂, Lindlar"], ["Alkyne", "Aldehyde", "ethyne: HgSO₄, H₂SO₄"], ["Alkyne", "Benzene", "red hot Fe, 873 K (ethyne)"],
  ["Alcohol", "Alkene", "conc. H₂SO₄, 443 K"], ["Alcohol", "Haloalkane", "SOCl₂"], ["Alcohol", "Aldehyde", "PCC (1° alcohol)"], ["Alcohol", "Acid", "KMnO₄, H⁺"], ["Alcohol", "Ether", "conc. H₂SO₄, 413 K"], ["Alcohol", "Ester", "RCOOH, H⁺"],
  ["Aldehyde", "Alcohol", "NaBH₄"], ["Aldehyde", "Acid", "Tollens, then H⁺"], ["Aldehyde", "Alkane", "Zn–Hg / HCl"], ["Grignard", "Alcohol", "carbonyl compound, then H₂O"], ["Grignard", "Acid", "CO₂, then H⁺"],
  ["Nitrile", "Acid", "H₃O⁺, heat"], ["Nitrile", "Amine", "LiAlH₄"], ["Nitrile", "Aldehyde", "SnCl₂/HCl, then H₂O"], ["Acid", "Alcohol", "LiAlH₄"], ["Acid", "Ester", "ROH, H⁺"], ["Acid", "Acyl chloride", "SOCl₂"], ["Acid", "Amide", "NH₃, heat"], ["Acid", "Alkane", "sodalime (one C less)"],
  ["Acyl chloride", "Aldehyde", "H₂, Pd/BaSO₄"], ["Amide", "Amine", "Br₂/NaOH (one C less)"], ["Ester", "Acid", "H₃O⁺"],
  ["Benzene", "Nitrobenzene", "conc. HNO₃ + H₂SO₄"], ["Nitrobenzene", "Aniline", "Fe/HCl"], ["Aniline", "Diazonium salt", "NaNO₂ + HCl, 273 K"], ["Diazonium salt", "Phenol", "warm H₂O"], ["Diazonium salt", "Chlorobenzene", "Cu₂Cl₂/HCl"], ["Diazonium salt", "Benzene", "H₃PO₂"], ["Benzene", "Chlorobenzene", "Cl₂, FeCl₃"], ["Phenol", "Benzene", "Zn dust, heat"], ["Chlorobenzene", "Phenol", "NaOH, 623 K, 300 atm"]
];
function findRoute(from, to) {                           // shortest chain of reactions (breadth first)
  const queue = [[from, []]], seen = new Set([from]);
  while (queue.length) {
    const [here, path] = queue.shift();
    if (here === to) return path;
    for (const step of ROUTES) if (step[0] === here && !seen.has(step[1])) { seen.add(step[1]); queue.push([step[1], [...path, step]]); }
  }
  return null;
}

// Depth for each topic: extra animation types, deeper points, and worked examples revealed step by step.
// point = [English, Hinglish]; example = [question en, question hi, steps en, steps hi] with steps separated by "|"
const DEEP = {};
const deep = (id, widgets, points, examples) => { DEEP[id] = { widgets, points, examples }; };

deep("b-structure", [["threeD", ["methane", "ethene", "ethyne", "benzene"]]], [
  ["Count σ and π quickly: every single bond is 1σ, a double bond 1σ + 1π, a triple bond 1σ + 2π.", "σ aur π jaldi gino: single bond 1σ, double 1σ + 1π, triple 1σ + 2π."],
  ["Hybridisation shortcut: count σ bonds + lone pairs on the atom. 4 means sp³, 3 means sp², 2 means sp.", "Hybridisation shortcut: atom par σ bonds + lone pairs gino. 4 = sp³, 3 = sp², 2 = sp."],
  ["In allene, CH₂=C=CH₂, the two CH₂ planes are at 90° to each other because the two π bonds are perpendicular.", "Allene CH₂=C=CH₂ mein dono CH₂ ke plane 90° par hote hain, kyunki dono π bond perpendicular hain."],
  ["A carbocation is sp², a carbanion (CH₃⁻) is sp³ with a lone pair, a methyl radical is nearly planar.", "Carbocation sp², carbanion (CH₃⁻) lone pair ke saath sp³, methyl radical lagbhag planar."]
], [
  ["Hybridisation of each carbon in CH₃–CH=CH–C≡N?", "CH₃–CH=CH–C≡N mein har carbon ka hybridisation?", "CH₃ has 4 σ bonds: sp³|Each CH of C=C has 3 σ bonds: sp²|C of C≡N has 2 σ bonds: sp", "CH₃ par 4 σ bond: sp³|C=C ke dono CH par 3 σ bond: sp²|C≡N wale C par 2 σ bond: sp"],
  ["How many σ and π bonds in CH₂=CH–C≡CH?", "CH₂=CH–C≡CH mein kitne σ aur π?", "C–C σ bonds: 3|C–H σ bonds: 2 + 1 + 1 = 4|π: one in C=C and two in C≡C = 3|Answer: 7 σ, 3 π", "C–C σ: 3|C–H σ: 2 + 1 + 1 = 4|π: C=C ka 1, C≡C ke 2 = 3|Jawab: 7 σ, 3 π"]
]);
deep("b-naming", [], [
  ["The parent chain must contain the principal functional group, even if a longer chain exists without it.", "Parent chain mein principal functional group hona hi chahiye, chahe usse lambi chain doosri ho."],
  ["Carbon of –CHO, –COOH and –CN is counted in the chain and is C-1.", "–CHO, –COOH aur –CN ka carbon chain mein gina jata hai aur wahi C-1 hai."],
  ["With both C=C and C≡C and equal numbering both ways, the double bond gets the lower number.", "C=C aur C≡C dono ho aur numbering barabar pade, to double bond ko chhota number."],
  ["Compare locant sets at the first point of difference, not by their sum.", "Locant sets ko pehle fark par compare karo, jod (sum) se nahi."]
], [
  ["Name CH₂=CH–CH₂–CH(OH)–CH₃", "Naam batao: CH₂=CH–CH₂–CH(OH)–CH₃", "Principal group is –OH: suffix -ol|Number from the end nearer –OH: OH on C-2|Double bond then starts at C-4|Pent-4-en-2-ol", "Principal group –OH: suffix -ol|–OH ke paas wale sire se number: OH C-2 par|Double bond C-4 se shuru|Pent-4-en-2-ol"],
  ["Name OHC–CH₂–CH₂–COOH", "Naam batao: OHC–CH₂–CH₂–COOH", "–COOH outranks –CHO, so it is C-1|The chain has 4 carbons: butanoic acid|The CHO carbon is C-4, named as oxo|4-Oxobutanoic acid", "–COOH, –CHO se upar, isliye C-1|Chain 4 carbon: butanoic acid|CHO wala carbon C-4, prefix oxo|4-Oxobutanoic acid"]
]);
deep("b-isomer", [["threeD", ["mirrorA", "mirrorB"]]], [
  ["Degree of unsaturation for CₓHᵧ = (2x + 2 − y) / 2. It tells how many rings plus π bonds exist.", "Degree of unsaturation = (2x + 2 − y) / 2. Isse rings + π bonds ki ginti milti hai."],
  ["Ring and chain isomers share formulas: cyclopropane and propene are both C₃H₆.", "Ring aur chain isomer ka formula same ho sakta hai: cyclopropane aur propene dono C₃H₆."],
  ["Tautomers are a special functional isomerism in equilibrium, such as keto and enol forms.", "Tautomers equilibrium mein rehne wale functional isomer hain, jaise keto aur enol."],
  ["A meso compound has chiral carbons but is optically inactive because of internal symmetry (tartaric acid).", "Meso compound mein chiral carbon hote hain par andar ki symmetry se optically inactive (tartaric acid)."]
], [
  ["How many structural alcohols have formula C₄H₁₀O?", "C₄H₁₀O ke kitne alcohol isomer?", "Straight chain: butan-1-ol, butan-2-ol|Branched: 2-methylpropan-1-ol, 2-methylpropan-2-ol|Four alcohols", "Seedhi chain: butan-1-ol, butan-2-ol|Branched: 2-methylpropan-1-ol, 2-methylpropan-2-ol|Chaar alcohol"],
  ["Does butan-2-ol show optical isomerism?", "Kya butan-2-ol optical isomerism dikhata hai?", "C-2 carries H, OH, CH₃ and C₂H₅|All four differ, so C-2 is chiral|Yes: two enantiomers", "C-2 par H, OH, CH₃ aur C₂H₅|Chaaron alag, C-2 chiral|Haan: do enantiomer"]
]);
deep("b-intermediates", [["energy", ["sn1", "sn2"]]], [
  ["Allylic and benzylic cations and radicals are extra stable because resonance spreads the charge or electron.", "Allylic aur benzylic cation/radical resonance ki wajah se extra stable."],
  ["Carbanion stability runs opposite to carbocations: CH₃⁻ > 1° > 2° > 3°.", "Carbanion stability carbocation ke ulti: CH₃⁻ > 1° > 2° > 3°."],
  ["Carbocations rearrange by a hydride or methyl shift whenever a more stable cation results.", "Zyada stable cation banta ho to carbocation hydride ya methyl shift se rearrange karta hai."],
  ["A transition state is the top of a hill and cannot be isolated; an intermediate sits in a valley.", "Transition state pahaad ki choti hai, alag nahi kar sakte; intermediate ghaati mein hota hai."]
], [
  ["Which is more stable: CH₂=CH–CH₂⁺ or CH₃CH₂CH₂⁺?", "Kaun zyada stable: CH₂=CH–CH₂⁺ ya CH₃CH₂CH₂⁺?", "Both look primary|The allyl cation has resonance: charge on both end carbons|The allyl cation is far more stable", "Dono 1° dikhte hain|Allyl cation mein resonance: charge dono kinare|Allyl cation bahut zyada stable"],
  ["(CH₃)₂CH–CH₂⁺ forms in a reaction. What happens next?", "(CH₃)₂CH–CH₂⁺ banta hai. Aage?", "It is a 1° cation next to a CH carbon|A hydride shifts from that carbon|A 3° cation, (CH₃)₃C⁺, results", "Yeh 1° cation hai, bagal mein CH|Wahan se hydride shift|3° cation (CH₃)₃C⁺ banta hai"]
]);
deep("b-effects", [["bars", ["pka", "pkb"]]], [
  ["Order of influence when effects compete is usually resonance over inductive; halogens on benzene are the famous exception for reactivity.", "Effects takraayein to aam taur par resonance, inductive par bhaari; benzene par halogen reactivity mein mashhoor exception."],
  ["Ortho effect: ortho-substituted benzoic acids are usually stronger than the meta and para isomers.", "Ortho effect: ortho-substituted benzoic acid aksar meta aur para se zyada strong."],
  ["Resonance needs planarity: if a group is twisted out of the ring plane, its resonance is lost (steric inhibition).", "Resonance ke liye planarity chahiye: group twist ho jaye to resonance khatam (steric inhibition)."],
  ["Heat of hydrogenation falls as an alkene gets more stable: more alkyl groups, more hyperconjugation.", "Alkene jitna stable, heat of hydrogenation utni kam: zyada alkyl, zyada hyperconjugation."]
], [
  ["Arrange by acid strength: CH₃COOH, FCH₂COOH, ClCH₂COOH", "Acid strength ka kram: CH₃COOH, FCH₂COOH, ClCH₂COOH", "−I of F > Cl, and CH₃ is +I|Stronger −I stabilises the anion more|FCH₂COOH > ClCH₂COOH > CH₃COOH", "F ka −I, Cl se zyada; CH₃ +I hai|Zyada −I se anion zyada stable|FCH₂COOH > ClCH₂COOH > CH₃COOH"],
  ["Which butene is most stable: but-1-ene, cis- or trans-but-2-ene?", "Sabse stable butene: but-1-ene, cis ya trans but-2-ene?", "But-2-enes have more α C–H than but-1-ene|In cis the two CH₃ crowd each other|trans > cis > but-1-ene", "But-2-ene mein α C–H zyada|cis mein do CH₃ takraate hain|trans > cis > but-1-ene"]
]);
deep("b-purify", [], [
  ["Choose by the property that differs: volatility, solubility, boiling point or adsorption.", "Method us property se chuno jisme fark hai: volatility, solubility, boiling point ya adsorption."],
  ["A mixed melting point that stays sharp and unchanged shows two samples are the same compound.", "Mixed melting point sharp aur same rahe to dono sample ek hi compound hain."],
  ["Azeotropes boil unchanged and cannot be separated by ordinary distillation (95% ethanol and water).", "Azeotrope bina badle ubalte hain, saadharan distillation se alag nahi hote (95% ethanol-paani)."]
], [
  ["A solvent moves 8 cm and a spot moves 2 cm. Find Rf.", "Solvent 8 cm chala, spot 2 cm. Rf?", "Rf = distance of substance / distance of solvent|= 2 / 8|= 0.25", "Rf = substance ki doori / solvent ki doori|= 2 / 8|= 0.25"],
  ["How would you separate o- and p-nitrophenol?", "o- aur p-nitrophenol alag kaise karoge?", "o-isomer has intramolecular H-bonding and is volatile|p-isomer molecules stick to each other|Use steam distillation: o comes over", "o mein intramolecular H-bond, volatile|p molecules aapas mein judte hain|Steam distillation: o ud kar aata hai"]
]);
deep("b-qual", [], [
  ["Lassaigne's test needs carbon along with nitrogen: hydrazine (no carbon) gives a negative nitrogen test.", "N test ke liye carbon bhi chahiye: hydrazine mein carbon nahi, isliye N test negative."],
  ["Beilstein test (green flame on copper wire) is a quick halogen check but not specific.", "Beilstein test (copper wire par hari lau) halogen ka jaldi test hai, par specific nahi."],
  ["Sulphuric acid is avoided in the sulphur test because it would give lead sulphate, a white precipitate.", "S test mein H₂SO₄ nahi lete, warna safed lead sulphate aa jayega."]
], [
  ["An extract gives blood red colour with Fe³⁺ but no Prussian blue. Which elements?", "Extract Fe³⁺ se blood red deta hai, Prussian blue nahi. Kaunse element?", "Blood red means thiocyanate, SCN⁻|SCN⁻ needs both N and S|Both nitrogen and sulphur are present", "Blood red matlab SCN⁻|SCN⁻ ke liye N aur S dono|Dono maujood hain"],
  ["Why boil the extract with HNO₃ before AgNO₃?", "AgNO₃ se pehle HNO₃ ke saath kyun ubaalte hain?", "CN⁻ and S²⁻ also precipitate with Ag⁺|HNO₃ removes them as HCN and H₂S|Only halide is left to test", "CN⁻ aur S²⁻ bhi Ag⁺ se precipitate dete hain|HNO₃ unhe HCN, H₂S bana kar hata deta hai|Sirf halide bachta hai"]
]);
deep("b-quant", [], [
  ["Convert gas volume to STP before using the Dumas formula, and subtract aqueous tension first.", "Dumas formula se pehle volume ko STP par lao, aur aqueous tension ghatao."],
  ["In Kjeldahl, moles of NH₃ = moles of acid used × its basicity.", "Kjeldahl mein NH₃ ke mole = kharch acid ke mole × basicity."],
  ["Empirical formula: divide each percentage by atomic mass, then by the smallest value.", "Empirical formula: har % ko atomic mass se bhaag do, phir sabse chhote se."]
], [
  ["A compound has C 40%, H 6.67%, O 53.33%. Empirical formula?", "C 40%, H 6.67%, O 53.33%. Empirical formula?", "Moles: C 40/12 = 3.33, H 6.67/1 = 6.67, O 53.33/16 = 3.33|Divide by 3.33: C 1, H 2, O 1|CH₂O", "Mole: C 40/12 = 3.33, H 6.67/1 = 6.67, O 53.33/16 = 3.33|3.33 se bhaag: C 1, H 2, O 1|CH₂O"],
  ["0.2 g of an organic compound gives 0.188 g AgBr. %Br?", "0.2 g compound se 0.188 g AgBr. %Br?", "AgBr = 188 g/mol contains 80 g Br|Br in sample = 80 × 0.188 / 188 = 0.08 g|%Br = 0.08 × 100 / 0.2 = 40%", "188 g AgBr mein 80 g Br|Br = 80 × 0.188 / 188 = 0.08 g|%Br = 0.08 × 100 / 0.2 = 40%"]
]);
deep("hc-alkanes", [["newman"], ["bars", ["bpAlkane"]]], [
  ["Monochlorination gives as many isomers as there are different kinds of hydrogen.", "Monochlorination se utne isomer, jitne alag tarah ke hydrogen."],
  ["Bromination is selective: H removal by Br• is endothermic, so its transition state resembles the radical, and 3° wins clearly.", "Bromination selective hai: Br• ka H nikalna endothermic hai, isliye transition state radical jaisa hota hai aur 3° saaf jeetta hai."],
  ["Octane number rises with branching: 2,2,4-trimethylpentane is rated 100.", "Branching se octane number badhta hai: 2,2,4-trimethylpentane ki rating 100."]
], [
  ["How many monochloro isomers does 2-methylbutane give?", "2-methylbutane ke kitne monochloro isomer?", "(CH₃)₂CH–CH₂–CH₃ has four kinds of H|The two CH₃ on C-2 are equivalent|Four isomers", "(CH₃)₂CH–CH₂–CH₃ mein chaar tarah ke H|C-2 ke dono CH₃ barabar|Chaar isomer"],
  ["Which C₅H₁₂ gives only one monochloride?", "Kaunsa C₅H₁₂ sirf ek monochloride deta hai?", "All 12 H must be equivalent|Only 2,2-dimethylpropane fits", "Saare 12 H barabar hone chahiye|Sirf 2,2-dimethylpropane"]
]);
deep("hc-alkenes", [["energy", ["cat"]]], [
  ["Addition of Br₂ is anti: the two Br enter from opposite faces. H₂ on a metal is syn.", "Br₂ ka addition anti hai: dono Br ulti taraf se. Metal par H₂ syn judta hai."],
  ["Markovnikov is really a statement about the more stable carbocation, so watch for rearrangements.", "Markovnikov asal mein stable carbocation ki baat hai, isliye rearrangement par nazar rakho."],
  ["Ozonolysis in reverse: join the two C=O carbons to rebuild the alkene.", "Ozonolysis ulta socho: dono C=O carbon jod do, alkene mil jayega."]
], [
  ["3-Methylbut-1-ene + HCl: major product?", "3-methylbut-1-ene + HCl: major product?", "H⁺ gives a 2° cation at C-2|A hydride shifts from C-3 to give a 3° cation|2-Chloro-2-methylbutane (rearranged)", "H⁺ se C-2 par 2° cation|C-3 se hydride shift: 3° cation|2-Chloro-2-methylbutane (rearranged)"],
  ["An alkene gives only propanone on ozonolysis. Identify it.", "Ozonolysis se sirf propanone. Alkene?", "Two molecules of propanone come from one alkene|Join the two carbonyl carbons|(CH₃)₂C=C(CH₃)₂, 2,3-dimethylbut-2-ene", "Ek alkene se do propanone|Dono carbonyl carbon jodo|(CH₃)₂C=C(CH₃)₂"]
]);
deep("hc-alkynes", [["threeD", ["ethyne", "ethene"]]], [
  ["Acidity test order: water > alcohol > terminal alkyne > ammonia > alkene > alkane.", "Acidity: paani > alcohol > terminal alkyne > ammonia > alkene > alkane."],
  ["Acetylide ions are nucleophiles: with a 1° halide they lengthen the carbon chain.", "Acetylide ion nucleophile hai: 1° halide ke saath chain lambi karta hai."],
  ["Alkynes add electrophiles more slowly than alkenes because the vinyl cation is poorly stabilised.", "Alkyne par electrophilic addition alkene se dheema, kyunki vinyl cation kam stable."]
], [
  ["Make but-2-yne from ethyne.", "Ethyne se but-2-yne banao.", "NaNH₂ then CH₃I gives propyne|NaNH₂ again, then CH₃I|But-2-yne", "NaNH₂ phir CH₃I: propyne|Dobara NaNH₂, phir CH₃I|But-2-yne"],
  ["How do you tell but-1-yne from but-2-yne?", "But-1-yne aur but-2-yne mein fark kaise?", "Only a terminal alkyne has ≡C–H|Add ammoniacal AgNO₃|But-1-yne gives a white precipitate", "≡C–H sirf terminal alkyne mein|Ammoniacal AgNO₃ daalo|But-1-yne safed precipitate dega"]
]);
deep("hc-benzene", [["threeD", ["benzene"]]], [
  ["Resonance energy of benzene is about 150 kJ/mol: hydrogenation releases that much less than expected.", "Benzene ki resonance energy lagbhag 150 kJ/mol: hydrogenation mein utni heat kam nikalti hai."],
  ["Cyclopentadienyl anion and cycloheptatrienyl cation are aromatic with 6 π electrons.", "Cyclopentadienyl anion aur cycloheptatrienyl cation 6 π ke saath aromatic."],
  ["Friedel-Crafts alkylation tends to over-substitute and rearrange; acylation then Clemmensen avoids both.", "FC alkylation mein over-substitution aur rearrangement; acylation phir Clemmensen se dono se bachte hain."],
  ["With two groups, the stronger activator decides where the next one goes.", "Do group hon to zyada activating wala agli jagah tay karta hai."]
], [
  ["Make n-propylbenzene from benzene.", "Benzene se n-propylbenzene banao.", "Direct alkylation rearranges to isopropylbenzene|Acylate with CH₃CH₂COCl / AlCl₃|Reduce C=O with Zn–Hg / HCl", "Seedha alkylation isopropylbenzene deta hai|CH₃CH₂COCl / AlCl₃ se acylation|Zn–Hg / HCl se C=O reduce"],
  ["m-Nitrochlorobenzene from benzene: which step first?", "Benzene se m-nitrochlorobenzene: pehle kya?", "The final groups are meta to each other|–NO₂ directs meta, –Cl directs o/p|Nitrate first, then chlorinate", "Dono group meta chahiye|–NO₂ meta director, –Cl o/p|Pehle nitration, phir chlorination"]
]);
deep("rx-basics", [["bars", ["bond"]]], [
  ["Dipole moment CH₃Cl > CH₃F: the shorter C–F bond outweighs fluorine's higher electronegativity.", "Dipole moment CH₃Cl > CH₃F: C–F bond chhota hai, isliye."],
  ["Among isomeric halides the most branched boils lowest and often melts highest.", "Isomer halides mein sabse branched ka b.p. sabse kam, m.p. aksar zyada."],
  ["Iodoalkanes darken in light because they release iodine.", "Iodoalkane roshni mein iodine chhodkar gehre ho jate hain."]
], [
  ["Best way to make 1-iodopropane from 1-chloropropane?", "1-chloropropane se 1-iodopropane?", "Halogen exchange is the tool|NaI in dry acetone|NaCl precipitates and drives it forward (Finkelstein)", "Halogen exchange karo|Dry acetone mein NaI|NaCl precipitate hota hai (Finkelstein)"],
  ["Why can CH₃F not be made by direct fluorination?", "CH₃F seedhe fluorination se kyun nahi?", "Fluorination is violently exothermic|It cannot be controlled|Use the Swarts reaction instead", "Fluorination bahut tez exothermic|Control nahi hota|Swarts reaction use karo"]
]);
deep("rx-sn", [["energy", ["sn1", "sn2"]], ["bars", ["bond"]]], [
  ["Neopentyl halides are 1° yet barely react by SN2: the bulk next door blocks the back side.", "Neopentyl halide 1° hote hue bhi SN2 mushkil se: bagal ki bheed peeche ka raasta rokti hai."],
  ["Polar aprotic solvents (DMSO, acetone) speed SN2 because they leave the nucleophile bare.", "Polar aprotic solvent (DMSO, acetone) nucleophile ko khula chhodkar SN2 tez karte hain."],
  ["Inversion does not always flip R to S: priorities of the new group can differ.", "Inversion se R hamesha S nahi banta: naye group ki priority alag ho sakti hai."]
], [
  ["Order for SN2: CH₃Br, (CH₃)₂CHBr, (CH₃)₃CBr, C₂H₅Br", "SN2 ka kram: CH₃Br, (CH₃)₂CHBr, (CH₃)₃CBr, C₂H₅Br", "SN2 depends on crowding|Methyl is the most open, 3° the most blocked|CH₃Br > C₂H₅Br > (CH₃)₂CHBr > (CH₃)₃CBr", "SN2 bheed par depend|Methyl sabse khula, 3° sabse band|CH₃Br > C₂H₅Br > (CH₃)₂CHBr > (CH₃)₃CBr"],
  ["Why does benzyl chloride react fast by SN1?", "Benzyl chloride SN1 mein tez kyun?", "Loss of Cl⁻ gives C₆H₅CH₂⁺|The ring delocalises the charge|A stable cation forms easily", "Cl⁻ nikalne par C₆H₅CH₂⁺|Ring charge phaila deta hai|Stable cation aasani se banta hai"]
]);
deep("rx-elim", [["energy", ["sn2"]]], [
  ["A bulky base such as potassium tert-butoxide gives the less substituted (Hofmann) alkene.", "Bhaari base (potassium tert-butoxide) kam substituted (Hofmann) alkene deta hai."],
  ["E2 needs the β-H and the leaving group anti to each other.", "E2 mein β-H aur leaving group ulti taraf (anti) hone chahiye."],
  ["Higher temperature favours elimination over substitution.", "Zyada temperature elimination ko favour karta hai."],
  ["A Grignard cannot be made if the molecule also carries –OH, –NH₂ or C=O.", "Molecule mein –OH, –NH₂ ya C=O ho to Grignard nahi ban sakta."]
], [
  ["Convert 1-bromopropane to 2-bromopropane.", "1-bromopropane se 2-bromopropane banao.", "Eliminate with alcoholic KOH: propene|Add HBr without peroxide (Markovnikov)|2-Bromopropane", "Alcoholic KOH se propene|Bina peroxide HBr (Markovnikov)|2-Bromopropane"],
  ["How do you turn C₂H₅Br into C₂H₅D?", "C₂H₅Br se C₂H₅D kaise?", "Make the Grignard with Mg in dry ether|Add D₂O|C₂H₅D forms", "Dry ether mein Mg se Grignard|D₂O daalo|C₂H₅D milta hai"]
]);
deep("rx-aryl", [], [
  ["With –NO₂ at o and p, chlorobenzene hydrolyses at far lower temperatures; three nitro groups allow warm water.", "o/p par –NO₂ se hydrolysis kam temperature par; teen nitro ho to garam paani kaafi."],
  ["Benzyl chloride is not an aryl halide: its Cl is on sp³ carbon and substitutes easily.", "Benzyl chloride aryl halide nahi: Cl sp³ carbon par hai, aasani se hat-ta hai."],
  ["The para product usually dominates over ortho because it is less crowded.", "Para product aksar ortho se zyada, kyunki bheed kam."]
], [
  ["Which gives a precipitate with AgNO₃: C₆H₅Cl or C₆H₅CH₂Cl?", "AgNO₃ se precipitate kaun: C₆H₅Cl ya C₆H₅CH₂Cl?", "A precipitate needs free Cl⁻|Benzyl chloride ionises to a stable cation|Only C₆H₅CH₂Cl precipitates", "Precipitate ke liye Cl⁻ chahiye|Benzyl chloride stable cation deta hai|Sirf C₆H₅CH₂Cl"],
  ["Make toluene from chlorobenzene.", "Chlorobenzene se toluene banao.", "Use Wurtz-Fittig|C₆H₅Cl + CH₃Cl + 2Na in dry ether|Toluene", "Wurtz-Fittig lagao|C₆H₅Cl + CH₃Cl + 2Na, dry ether|Toluene"]
]);
deep("rx-poly", [], [
  ["Chloroform is stored with about 1% ethanol, which turns any phosgene into harmless ethyl carbonate.", "Chloroform mein thoda ethanol milate hain, jo phosgene ko ethyl carbonate bana deta hai."],
  ["The ozone problem is a chain: one Cl• destroys many O₃ molecules before it is removed.", "Ozone ki dikkat chain hai: ek Cl• bahut saare O₃ todta hai."]
], [
  ["How is chloroform's purity checked before use?", "Chloroform shuddh hai, kaise jaanchein?", "Impure chloroform contains HCl from phosgene formation|Add AgNO₃|A white precipitate shows it has decomposed", "Kharab chloroform mein HCl hota hai|AgNO₃ daalo|Safed precipitate matlab kharab"],
  ["Why is DDT found in higher animals?", "DDT bade jaanwaron mein kyun milta hai?", "It breaks down very slowly|It is fat soluble and stored|It accumulates up the food chain", "Bahut dheere tootta hai|Fat mein ghulta aur jama hota hai|Food chain mein badhta jata hai"]
]);

// Depth for Class 12, Units 7 to 10
deep("pehchaan", [["threeD", ["mirrorA", "methane"]]], [
  ["An enol, with OH on a C=C carbon, usually changes at once into the carbonyl compound.", "Enol (OH, C=C wale carbon par) aam taur par turant carbonyl compound ban jata hai."],
  ["Alcohols and ethers of the same formula are functional isomers.", "Same formula wale alcohol aur ether functional isomer hain."],
  ["Glycerol has two 1° and one 2° –OH groups.", "Glycerol mein do 1° aur ek 2° –OH."]
], [
  ["Classify C₆H₅CH(OH)CH₃", "C₆H₅CH(OH)CH₃ kaunsa alcohol?", "OH is not on the ring itself|Its carbon holds C₆H₅ and CH₃: two carbons|A 2° benzylic alcohol", "OH seedha ring par nahi|Us carbon par C₆H₅ aur CH₃: do carbon|2° benzylic alcohol"],
  ["How many isomers of C₇H₈O contain a benzene ring?", "Benzene ring wale C₇H₈O ke kitne isomer?", "Three cresols (o, m, p)|Benzyl alcohol|Anisole|Five isomers", "Teen cresol (o, m, p)|Benzyl alcohol|Anisole|Paanch isomer"]
]);
deep("banana", [["energy", ["cat"]]], [
  ["Acid hydration can rearrange; hydroboration never does, which makes it the cleaner route.", "Acid hydration mein rearrangement ho sakta hai; hydroboration mein kabhi nahi."],
  ["Grignard reagents add twice to esters, giving a 3° alcohol with two identical groups.", "Grignard ester par do baar judta hai: do same group wala 3° alcohol."],
  ["NaBH₄ reduces aldehydes and ketones but leaves esters and acids; LiAlH₄ reduces all.", "NaBH₄ sirf aldehyde/ketone; LiAlH₄ ester aur acid bhi."],
  ["To plan a Grignard synthesis, cut one C–C bond next to the C–OH: one half is RMgX, the other the carbonyl.", "Grignard planning: C–OH ke bagal ka ek C–C bond kaato: ek tukda RMgX, doosra carbonyl."]
], [
  ["Make 2-phenylpropan-2-ol with a Grignard reagent.", "Grignard se 2-phenylpropan-2-ol banao.", "The carbon with OH holds C₆H₅ and two CH₃|Cut off one CH₃|CH₃MgBr + acetophenone, then H₂O", "OH wale carbon par C₆H₅ aur do CH₃|Ek CH₃ alag karo|CH₃MgBr + acetophenone, phir H₂O"],
  ["CH₂=CH–CH₂–CHO + NaBH₄: product?", "CH₂=CH–CH₂–CHO + NaBH₄?", "NaBH₄ reduces only C=O|The C=C survives|But-3-en-1-ol", "NaBH₄ sirf C=O reduce karta hai|C=C bacha rehta hai|But-3-en-1-ol"]
]);
deep("acidity", [["bars", ["pka", "bpOxygen"]]], [
  ["Compare acids by their anions: more places to spread the charge means a stronger acid.", "Acid ko uske anion se compare karo: charge phailne ki zyada jagah = strong acid."],
  ["m-Nitrophenol is weaker than o and p because the charge never reaches the nitro group by resonance.", "m-nitrophenol kamzor, kyunki charge resonance se NO₂ tak pahunchta hi nahi."],
  ["o-Nitrophenol boils lower than p: its H-bond is inside the molecule.", "o-nitrophenol ka b.p. p se kam: H-bond molecule ke andar."]
], [
  ["Which dissolves in NaHCO₃: phenol, picric acid or ethanol?", "NaHCO₃ mein kaun ghulega: phenol, picric acid ya ethanol?", "Needs an acid stronger than carbonic acid|Three nitro groups make picric acid very strong|Only picric acid", "Carbonic acid se strong chahiye|Teen NO₂ se picric acid bahut strong|Sirf picric acid"],
  ["Order by acidity: ethanol, water, phenol, ethanoic acid", "Acidity ka kram: ethanol, paani, phenol, ethanoic acid", "Carboxylate has two equal resonance forms|Phenoxide has resonance, ethoxide none|Ethanoic acid > phenol > water > ethanol", "Carboxylate ke do barabar forms|Phenoxide mein resonance, ethoxide mein nahi|Ethanoic acid > phenol > paani > ethanol"]
]);
deep("co", [["energy", ["sn1"]]], [
  ["Dehydration may rearrange the carbocation; predict the most substituted alkene after any shift.", "Dehydration mein carbocation rearrange ho sakta hai; shift ke baad sabse substituted alkene socho."],
  ["SOCl₂ is preferred over PCl₅ because both by-products leave as gases.", "SOCl₂, PCl₅ se behtar: dono by-product gas."],
  ["Conc. HCl alone turns 3° alcohols into chlorides at room temperature.", "3° alcohol sirf conc. HCl se room temperature par chloride."]
], [
  ["Major alkene from 3,3-dimethylbutan-2-ol with acid?", "3,3-dimethylbutan-2-ol + acid: major alkene?", "A 2° cation forms first|A methyl group shifts to give a 3° cation|2,3-Dimethylbut-2-ene", "Pehle 2° cation|Methyl shift: 3° cation|2,3-Dimethylbut-2-ene"],
  ["A, C₄H₁₀O, is not oxidised by PCC. Identify A.", "A (C₄H₁₀O) PCC se oxidise nahi hota. A?", "It is an alcohol or ether|A 3° alcohol resists oxidation|2-Methylpropan-2-ol (an ether would also resist)", "Alcohol ya ether|3° alcohol oxidise nahi hota|2-Methylpropan-2-ol (ether bhi nahi hota)"]
]);
deep("phenol", [["bars", ["pka"]]], [
  ["In Reimer-Tiemann the main product is the ortho aldehyde, held by an internal H-bond.", "Reimer-Tiemann mein ortho aldehyde mukhya, andar ke H-bond se."],
  ["Phenol couples with diazonium salts in mildly alkaline medium, where it exists as phenoxide.", "Phenol halke alkaline medium mein diazonium se couple karta hai (phenoxide roop)."],
  ["Phenol does not give the Lucas test: its C–O bond does not break.", "Phenol Lucas test nahi deta: C–O bond nahi tootta."]
], [
  ["Make aspirin from phenol.", "Phenol se aspirin banao.", "Kolbe: NaOH, CO₂, then H⁺ gives salicylic acid|Acetylate with acetic anhydride|Aspirin", "Kolbe: NaOH, CO₂, H⁺ se salicylic acid|Acetic anhydride se acetylation|Aspirin"],
  ["Distinguish phenol and ethanol with two tests.", "Phenol aur ethanol alag karne ke do test.", "Neutral FeCl₃: violet only with phenol|I₂ + NaOH: yellow iodoform only with ethanol", "Neutral FeCl₃: violet sirf phenol|I₂ + NaOH: peela iodoform sirf ethanol"]
]);
deep("ether", [], [
  ["Ethers are good solvents for Grignard reagents because oxygen's lone pairs hold Mg.", "Ether Grignard ka achha solvent: O ke lone pair Mg ko sambhalte hain."],
  ["Old ether can explode on distillation because of peroxides; test with KI (iodine is released).", "Purana ether distil karne par phat sakta hai (peroxide); KI se jaancho."],
  ["With a 3° alkyl group the cleavage turns SN1 and the 3° group gets the halide.", "3° alkyl ho to cleavage SN1 aur halide 3° group ko."]
], [
  ["Make ethyl phenyl ether.", "Ethyl phenyl ether banao.", "Aryl halide cannot take SN2|So use phenoxide + ethyl bromide|C₆H₅ONa + C₂H₅Br → C₆H₅OC₂H₅ + NaBr", "Aryl halide SN2 nahi deta|Phenoxide + ethyl bromide lo|C₆H₅ONa + C₂H₅Br → C₆H₅OC₂H₅ + NaBr"],
  ["Products of CH₃OCH₂CH₂CH₃ with cold HI?", "CH₃OCH₂CH₂CH₃ + HI?", "Both groups are non-3°: SN2|I⁻ takes the smaller carbon|CH₃I and propan-1-ol", "Dono 3° nahi: SN2|I⁻ chhote carbon par|CH₃I aur propan-1-ol"]
]);
deep("co-basics", [], [
  ["Resonance in C=O gives it a larger dipole than C–O in ethers.", "C=O ke resonance se dipole ether ke C–O se zyada."],
  ["DIBAL-H at low temperature stops an ester at the aldehyde.", "Kam temperature par DIBAL-H ester ko aldehyde par rokta hai."],
  ["Dialkylcadmium is used because it does not attack the ketone it makes, unlike a Grignard.", "R₂Cd bane ketone par attack nahi karta, Grignard karta hai."]
], [
  ["Make benzaldehyde from toluene.", "Toluene se benzaldehyde banao.", "Strong oxidisers would go on to benzoic acid|Use CrO₂Cl₂, then water (Etard)|Benzaldehyde", "Strong oxidiser benzoic acid bana dega|CrO₂Cl₂ phir paani (Etard)|Benzaldehyde"],
  ["Make ethanal from ethanoic acid.", "Ethanoic acid se ethanal.", "SOCl₂ gives ethanoyl chloride|H₂ with Pd/BaSO₄ (Rosenmund)|Ethanal", "SOCl₂ se ethanoyl chloride|H₂, Pd/BaSO₄ (Rosenmund)|Ethanal"]
]);
deep("co-addition", [["energy", ["cat"]]], [
  ["Electron-withdrawing groups on a benzaldehyde speed addition: p-nitro > H > p-methyl.", "Benzaldehyde par EWG addition tez karta hai: p-nitro > H > p-methyl."],
  ["Imine formation is fastest near pH 4-5: enough acid to activate C=O, not so much that the amine is all protonated.", "Imine pH 4–5 par sabse tez: C=O activate ho, par amine poora protonate na ho."],
  ["Chloral forms a stable hydrate because three Cl make the carbon very electron poor.", "Chloral stable hydrate banata hai: teen Cl carbon ko bahut δ+ karte hain."]
], [
  ["Order for HCN addition: acetophenone, ethanal, benzaldehyde, propanone", "HCN addition ka kram: acetophenone, ethanal, benzaldehyde, propanone", "Aldehydes beat ketones|Ring resonance lowers reactivity|Ethanal > benzaldehyde > propanone > acetophenone", "Aldehyde ketone se aage|Ring resonance reactivity ghatata hai|Ethanal > benzaldehyde > propanone > acetophenone"],
  ["How do you protect a ketone while reducing an ester in the same molecule?", "Ester reduce karte waqt ketone ko kaise bachayein?", "Convert the ketone to a cyclic ketal with ethylene glycol|Reduce the ester with LiAlH₄|Aqueous acid gives the ketone back", "Ethylene glycol se ketone ko ketal banao|LiAlH₄ se ester reduce|Aqueous acid se ketone wapas"]
]);
deep("co-redox", [], [
  ["α-Hydroxy ketones also give Tollens and Fehling tests.", "α-hydroxy ketone bhi Tollens aur Fehling dete hain."],
  ["Methanoic acid reduces Tollens because it has an aldehyde-like H.", "Methanoic acid Tollens reduce karta hai: usme aldehyde jaisa H hai."],
  ["Iodoform is also given by alcohols CH₃CH(OH)R since they are first oxidised to methyl ketones.", "CH₃CH(OH)R wale alcohol bhi iodoform dete hain: pehle methyl ketone bante hain."]
], [
  ["C₃H₆O gives iodoform but not Tollens. Identify.", "C₃H₆O iodoform deta hai, Tollens nahi. Kya hai?", "No Tollens: not an aldehyde|Iodoform: a methyl ketone|Propanone", "Tollens nahi: aldehyde nahi|Iodoform: methyl ketone|Propanone"],
  ["Distinguish pentan-2-one from pentan-3-one.", "Pentan-2-one aur pentan-3-one mein fark?", "Only pentan-2-one has CH₃CO|Add I₂ + NaOH|It alone gives yellow CHI₃", "CH₃CO sirf pentan-2-one mein|I₂ + NaOH daalo|Wahi peela CHI₃ dega"]
]);
deep("co-aldol", [], [
  ["To read an aldol product backwards, break the bond between the α and β carbons.", "Aldol product ko ulta padho: α aur β carbon ke beech ka bond todo."],
  ["Cross aldol is useful when one partner has no α-H, such as benzaldehyde (Claisen-Schmidt).", "Ek partner mein α-H na ho to cross aldol kaam ka (Claisen-Schmidt)."],
  ["In crossed Cannizzaro, formaldehyde is the one oxidised to formate.", "Crossed Cannizzaro mein formaldehyde oxidise hokar formate banta hai."]
], [
  ["Aldol condensation product of benzaldehyde with ethanal?", "Benzaldehyde + ethanal ka aldol condensation?", "Only ethanal has α-H and gives the enolate|It attacks benzaldehyde, then water is lost|C₆H₅CH=CHCHO (cinnamaldehyde)", "α-H sirf ethanal mein, wahi enolate|Benzaldehyde par attack, phir paani nikla|C₆H₅CH=CHCHO (cinnamaldehyde)"],
  ["HCHO + C₆H₅CHO with conc. NaOH?", "HCHO + C₆H₅CHO + conc. NaOH?", "Neither has α-H: crossed Cannizzaro|Formaldehyde is oxidised|Sodium formate and benzyl alcohol", "Dono mein α-H nahi: crossed Cannizzaro|Formaldehyde oxidise hota hai|Sodium formate aur benzyl alcohol"]
]);
deep("co-acids", [["bars", ["pka", "bpOxygen"]]], [
  ["The closer an electron-withdrawing group is to –COOH, the stronger the acid.", "EWG jitna –COOH ke paas, acid utna strong."],
  ["Carboxylic acids show doubled molar mass in benzene because they pair into dimers.", "Benzene mein acid dimer banata hai, isliye molar mass doguna dikhta hai."],
  ["Both C–O bonds of a carboxylate are equal in length.", "Carboxylate ke dono C–O bond barabar lambai ke."]
], [
  ["Order: 2-chlorobutanoic, 3-chlorobutanoic, butanoic acid", "Kram: 2-chlorobutanoic, 3-chlorobutanoic, butanoic acid", "Cl has −I|Its effect is strongest nearest COOH|2-chloro > 3-chloro > butanoic", "Cl ka −I|COOH ke paas sabse zyada asar|2-chloro > 3-chloro > butanoic"],
  ["Turn bromobenzene into benzoic acid.", "Bromobenzene se benzoic acid.", "Make C₆H₅MgBr in dry ether|Add dry ice|Acidify", "Dry ether mein C₆H₅MgBr|Dry ice daalo|Acid se acidify"]
]);
deep("co-acidrxn", [], [
  ["In Fischer esterification the O of water comes from the acid, not from the alcohol.", "Fischer esterification mein paani ka O acid se aata hai, alcohol se nahi."],
  ["Reactivity of derivatives: acyl chloride > anhydride > ester > amide.", "Derivatives ki reactivity: acyl chloride > anhydride > ester > amide."],
  ["β-Keto acids lose CO₂ easily on gentle heating.", "β-keto acid halke garam karne par hi CO₂ chhodte hain."]
], [
  ["Convert ethanoic acid to methanamine.", "Ethanoic acid se methanamine.", "NH₃ then heat gives ethanamide|Hoffmann: Br₂ + NaOH removes one carbon|Methanamine", "NH₃ phir heat: ethanamide|Hoffmann: Br₂ + NaOH, ek carbon kam|Methanamine"],
  ["Convert ethanoic acid to propanoic acid.", "Ethanoic acid se propanoic acid.", "LiAlH₄ gives ethanol; SOCl₂ gives chloroethane|KCN gives propanenitrile|Acid hydrolysis gives propanoic acid", "LiAlH₄ se ethanol; SOCl₂ se chloroethane|KCN se propanenitrile|Acid hydrolysis se propanoic acid"]
]);
deep("am-basics", [["bars", ["bpAmine"]]], [
  ["Gabriel and Hoffmann both give pure 1° amines; ammonolysis gives a mixture.", "Gabriel aur Hoffmann shuddh 1° amine; ammonolysis mixture."],
  ["Track the carbon count: nitrile reduction keeps all carbons, Hoffmann loses one.", "Carbon ginte raho: nitrile reduction mein sab rehte, Hoffmann mein ek kam."],
  ["Amines invert like an umbrella very fast, so a simple chiral amine cannot be resolved.", "Amine bahut tez ulat-te rehte hain, isliye simple chiral amine alag nahi hote."]
], [
  ["How many amines have formula C₃H₉N?", "C₃H₉N ke kitne amine?", "1°: propan-1-amine, propan-2-amine|2°: N-methylethanamine|3°: N,N-dimethylmethanamine|Four", "1°: propan-1-amine, propan-2-amine|2°: N-methylethanamine|3°: N,N-dimethylmethanamine|Chaar"],
  ["Make propan-1-amine from chloroethane.", "Chloroethane se propan-1-amine.", "One carbon more is needed|KCN gives propanenitrile|LiAlH₄ gives propan-1-amine", "Ek carbon badhana hai|KCN se propanenitrile|LiAlH₄ se propan-1-amine"]
]);
deep("am-basicity", [["bars", ["pkb"]]], [
  ["Benzylamine is much stronger than aniline: its lone pair does not enter the ring.", "Benzylamine aniline se bahut strong: lone pair ring mein nahi jata."],
  ["p-Methoxyaniline is more basic than aniline, p-nitroaniline far less.", "p-methoxyaniline aniline se zyada basic, p-nitroaniline bahut kam."],
  ["Amides are barely basic because the nitrogen lone pair is shared with C=O.", "Amide lagbhag basic nahi: N ka lone pair C=O ke saath."]
], [
  ["Order: aniline, p-nitroaniline, p-toluidine", "Kram: aniline, p-nitroaniline, p-toluidine", "CH₃ gives electrons, NO₂ pulls them|p-toluidine > aniline > p-nitroaniline", "CH₃ electron deta, NO₂ kheenchta|p-toluidine > aniline > p-nitroaniline"],
  ["Why is ethanamine soluble in water but aniline is not?", "Ethanamine paani mein ghulta hai, aniline kyun nahi?", "Both can H-bond through N|Aniline has a large water-hating ring|The ring dominates, so low solubility", "Dono N se H-bond kar sakte hain|Aniline mein bada paani-virodhi ring|Ring bhaari, isliye kam ghulta"]
]);
deep("am-tests", [], [
  ["Hinsberg separates a mixture too: alkali dissolves only the 1° product; the 3° amine stays unreacted.", "Hinsberg se mixture bhi alag: alkali sirf 1° product ghulata hai; 3° bina react."],
  ["Aromatic 1° amines give an azo dye with β-naphthol after diazotisation, a test aliphatic ones fail.", "Aromatic 1° amine diazotisation ke baad β-naphthol se rang dete hain, aliphatic nahi."],
  ["To get p-nitroaniline: acetylate, nitrate, then hydrolyse.", "p-nitroaniline ke liye: acetylation, nitration, phir hydrolysis."]
], [
  ["Distinguish ethanamine from N-methylmethanamine.", "Ethanamine aur N-methylmethanamine mein fark?", "Ethanamine is 1°, the other 2°|Warm with CHCl₃ + KOH|Only ethanamine gives the foul isocyanide", "Ethanamine 1°, doosra 2°|CHCl₃ + KOH ke saath garam|Buri gandh sirf ethanamine"],
  ["Make 4-bromoaniline from aniline.", "Aniline se 4-bromoaniline.", "Direct Br₂ gives the tribromo product|First acetylate with acetic anhydride|Brominate, then hydrolyse the amide", "Seedha Br₂ se tribromo banega|Pehle acetic anhydride se acetylate|Bromination, phir amide hydrolysis"]
]);
deep("am-diazo", [], [
  ["Diazonium salts are the gateway to groups you cannot place directly: F, I, CN, OH.", "Diazonium salt un groups ka darwaza jo seedhe nahi lagte: F, I, CN, OH."],
  ["To remove –NH₂ after using its directing power: diazotise, then H₃PO₂.", "–NH₂ ka directing use karke hatana ho: diazotise, phir H₃PO₂."],
  ["Coupling happens para to –OH or –NH₂; if para is blocked, ortho.", "Coupling –OH/–NH₂ ke para par; para bhara ho to ortho."]
], [
  ["Make m-bromophenol from nitrobenzene.", "Nitrobenzene se m-bromophenol.", "Brominate nitrobenzene: Br goes meta|Reduce NO₂ with Fe/HCl|Diazotise and warm with water", "Nitrobenzene ka bromination: Br meta|Fe/HCl se NO₂ reduce|Diazotise karke paani ke saath garam"],
  ["Make 1,3,5-tribromobenzene from aniline.", "Aniline se 1,3,5-tribromobenzene.", "Bromine water gives 2,4,6-tribromoaniline|Diazotise at 273 K|H₃PO₂ replaces N₂ by H", "Br₂ water se 2,4,6-tribromoaniline|273 K par diazotise|H₃PO₂ se N₂ ki jagah H"]
]);
deep("bio-carbs", [["threeD", ["mirrorA", "mirrorB"]]], [
  ["Mutarotation: α and β glucose slowly interconvert in water through the open chain.", "Mutarotation: α aur β glucose paani mein open chain ke raaste badalte rehte hain."],
  ["Glucose and mannose differ only at C-2; glucose and galactose only at C-4 (epimers).", "Glucose-mannose sirf C-2 par, glucose-galactose sirf C-4 par alag (epimers)."],
  ["Starch and cellulose differ only in the linkage (α vs β), yet one is food and the other wood.", "Starch aur cellulose ka fark sirf linkage (α vs β): ek khana, doosra lakdi."]
], [
  ["What does lactose give on hydrolysis?", "Lactose ke hydrolysis se?", "Lactose is a disaccharide|Linkage between galactose C1 and glucose C4|D-galactose and D-glucose", "Lactose disaccharide hai|Galactose C1 aur glucose C4 judte hain|D-galactose aur D-glucose"],
  ["Why does glucose pentaacetate not react with NH₂OH?", "Glucose pentaacetate NH₂OH se react kyun nahi?", "The ring has no free CHO|Acetylating C1–OH locks the ring shut|So no carbonyl is available", "Ring mein free CHO nahi|C1–OH acetylate hone se ring band|Carbonyl milta hi nahi"]
]);
deep("bio-protein", [["energy", ["cat"]]], [
  ["At its isoelectric point an amino acid has no net charge and does not move in an electric field.", "Isoelectric point par net charge zero, electric field mein nahi chalta."],
  ["A change in one amino acid can cause disease: sickle-cell haemoglobin.", "Ek amino acid badalne se bimari: sickle-cell haemoglobin."],
  ["n different amino acids can be arranged in n! sequences when each is used once.", "n alag amino acid, har ek ek baar: n! sequences."]
], [
  ["How many tripeptides contain Gly, Ala and Val once each?", "Gly, Ala, Val ek-ek baar: kitne tripeptide?", "Order matters|3! = 6|Six tripeptides", "Kram mayne rakhta hai|3! = 6|Chhe tripeptide"],
  ["How many peptide bonds in a straight chain of 10 amino acids?", "10 amino acid ki seedhi chain mein kitne peptide bond?", "Each bond joins two neighbours|n residues need n − 1 bonds|9", "Har bond do padosi jodta hai|n ke liye n − 1 bond|9"]
]);
deep("bio-vitdna", [], [
  ["Chargaff's rule: in DNA, A = T and G = C, so A + G = T + C.", "Chargaff rule: DNA mein A = T, G = C, isliye A + G = T + C."],
  ["More G–C pairs make DNA melt at a higher temperature (three H-bonds each).", "Zyada G–C pair = zyada melting temperature (teen H-bond)."],
  ["Vitamin C is lost on cooking because it dissolves in water and oxidises easily.", "Vitamin C pakane mein nikal jata hai: paani mein ghulta aur oxidise hota hai."]
], [
  ["A DNA sample has 20% adenine. Find %G.", "DNA mein 20% adenine. %G?", "A = T, so T = 20%|G + C = 100 − 40 = 60%|G = C, so G = 30%", "A = T, isliye T = 20%|G + C = 100 − 40 = 60%|G = C, G = 30%"],
  ["Strand 5′-ATGC-3′. Write the partner.", "Strand 5′-ATGC-3′ ka partner?", "A pairs T, G pairs C|The partner runs the opposite way|3′-TACG-5′", "A ke saath T, G ke saath C|Partner ulti disha mein|3′-TACG-5′"]
]);

// Things the previous year papers ask that the seven unit chapters did not teach.
// Two extra topics (polymers, everyday chemistry) and extra points and examples for existing topics.
// Needs tr(), LESSONS, TOPICS, DEEP, deep(), row(), apart(), arom(). Loaded after the deep files.
{
const lesson = (key, en, hi, lines) => { LESSONS[key] = { title: tr(en, hi), beats: lines.map(([e, h, m, b]) => ({ t: tr(e, h), m, b })) }; };
// quiz row = [qEn, qHi, optionsEn, optionsHi, right, whyEn, whyHi, lesson, line]
const topic = (id, title, hook, lessons, quiz, card) => {
  TOPICS[id] = { ncert: "Exam extras", title: tr(...title), hook: [tr(hook[0], hook[1]), tr(hook[2], hook[3])], lessons,
    quiz: quiz.map(([qe, qh, oe, oh, right, we, wh, l, n]) => [tr(qe, qh), tr(oe, oh), right, tr(we, wh), l, n]),
    card: card.map(([ke, kh, ve, vh]) => [tr(ke, kh), tr(ve, vh)]) };
};
const same = o => [o, o];

// ================================================================ polymers
lesson("poly-add", "Addition polymers", "Addition polymer", [
  ["A polymer is a very long molecule made of one small unit repeated. Start with ethene.", "Polymer bahut lamba molecule hai jisme ek chhoti unit dohrati hai. Ethene se shuru karo.", row("CH₂ CH₂", "="), "monomer: ethene"],
  ["The double bonds open and the units join end to end. Nothing is lost: addition polymerisation.", "Double bond khulte hain aur unit sire se judte hain. Kuch nahi nikalta: addition polymerisation.", row("CH₂ CH₂ CH₂ CH₂"), "polythene"],
  ["Change the groups on ethene and you get new materials. CF₂=CF₂ gives PTFE (Teflon).", "Ethene ke group badlo to naya padarth. CF₂=CF₂ se PTFE (Teflon).", row("CF₂ CF₂", "="), "PTFE"],
  ["Acrylonitrile gives polyacrylonitrile (acrilan, orlon), used as synthetic wool.", "Acrylonitrile se polyacrylonitrile (acrilan, orlon): synthetic wool.", row("CH₂ CH CN", "=-"), "acrilan"],
  ["Chloroprene gives neoprene, a rubber that resists oil: used for gaskets and hoses.", "Chloroprene se neoprene, tel-rodhi rubber: gasket aur hose.", row("CH₂ CCl CH CH₂", "=-="), "neoprene"]]);
lesson("poly-cond", "Condensation polymers", "Condensation polymer", [
  ["Here each monomer has two reactive ends, and a small molecule such as water leaves at every joint.", "Yahan har monomer ke do reactive sire hain, aur har jod par paani jaisa chhota molecule nikalta hai.", apart("diacid diamine"), "– H₂O each time"],
  ["Hexamethylenediamine and adipic acid give nylon-6,6, joined by amide links.", "Hexamethylenediamine aur adipic acid se nylon-6,6, amide link.", row("NH (CH₂)₆ NH CO (CH₂)₄ CO"), "nylon-6,6"],
  ["Caprolactam alone gives nylon-6.", "Akela caprolactam nylon-6 deta hai.", row("NH (CH₂)₅ CO"), "nylon-6"],
  ["Ethylene glycol with terephthalic acid gives terylene, a polyester. With phthalic acid it gives glyptal, used in paints.", "Ethylene glycol aur terephthalic acid se terylene (polyester). Phthalic acid se glyptal, paint mein.", row("O CH₂CH₂ O CO C₆H₄ CO"), "terylene / glyptal"],
  ["Phenol and formaldehyde give bakelite, a hard cross-linked solid.", "Phenol aur formaldehyde se bakelite: sakht, cross-linked.", arom("OH", "CH₂", "CH₂"), "bakelite"],
  ["PHBV, from two hydroxy acids, can be broken down by microbes: it is biodegradable.", "Do hydroxy acid se bana PHBV keetanu tod sakte hain: biodegradable.", apart("PHBV microbes"), "biodegradable"]]);
topic("x-polymers", ["Polymers", "Polymers"],
  ["A non-stick pan, a nylon rope and a car gasket are all very long molecules. What makes them so different?", "Non-stick tava, nylon rassi aur gaadi ka gasket, teeno bahut lambe molecule hain. Phir itne alag kyun?",
   "The small unit that repeats (the monomer) and how the units are joined.", "Dohraane wali chhoti unit (monomer) aur unke judne ka tareeka."],
  ["poly-add", "poly-cond"],
  [["The monomers of nylon-6,6 are:", "Nylon-6,6 ke monomer:", ["Hexamethylenediamine and adipic acid", "Caprolactam only", "Ethylene glycol and terephthalic acid"], ["Hexamethylenediamine aur adipic acid", "Sirf caprolactam", "Ethylene glycol aur terephthalic acid"], 0, "Six carbons in the diamine, six in the diacid.", "Diamine mein chhe carbon, diacid mein chhe.", "poly-cond", 1],
   ["Which is an addition polymer?", "Addition polymer kaun?", ...same(["Terylene", "PTFE", "Bakelite"]), 1, "PTFE forms from CF₂=CF₂ without losing anything.", "PTFE CF₂=CF₂ se bina kuch khoye banta hai.", "poly-add", 2],
   ["Which polymer is biodegradable?", "Biodegradable polymer kaun?", ...same(["PVC", "PHBV", "Polythene"]), 1, "Microbes can break its ester links.", "Keetanu iske ester link tod sakte hain.", "poly-cond", 5]],
  [["Addition", "Addition", "polythene, PTFE, PVC, acrilan, neoprene, natural rubber", "polythene, PTFE, PVC, acrilan, neoprene, natural rubber"],
   ["Condensation", "Condensation", "nylon-6, nylon-6,6, terylene, glyptal, bakelite, melamine", "nylon-6, nylon-6,6, terylene, glyptal, bakelite, melamine"],
   ["Rubbers", "Rubber", "Buna-S: butadiene + styrene; Buna-N: butadiene + acrylonitrile", "Buna-S: butadiene + styrene; Buna-N: butadiene + acrylonitrile"],
   ["Biodegradable", "Biodegradable", "PHBV, nylon-2–nylon-6", "PHBV, nylon-2–nylon-6"]]);
deep("x-polymers", [], [
  ["Not part of the current rationalised NCERT. Older ISC and JEE papers in this book ask it, so check your own syllabus.", "Yeh ab rationalised NCERT mein nahi hai. Is kitab ke purane ISC aur JEE papers mein poocha gaya hai, isliye apna syllabus check karo."],
  ["Low density polythene is made under high pressure with a peroxide: branched chains, flexible, used for pipes and bags. High density polythene uses a Ziegler–Natta catalyst: straight chains, tough.", "LDP high pressure aur peroxide se: branched chain, lachila, pipe aur thaili. HDP Ziegler–Natta catalyst se: seedhi chain, mazboot."],
  ["Natural rubber is cis-polyisoprene. Heating it with sulphur (vulcanisation) cross-links the chains and makes it strong and elastic.", "Natural rubber cis-polyisoprene hai. Sulphur ke saath garam karna (vulcanisation) chain jodta hai aur mazboot banata hai."],
  ["Thermoplastics soften on heating (polythene, PVC). Thermosetting polymers set once and stay hard (bakelite, melamine).", "Thermoplastic garam karne par naram (polythene, PVC). Thermosetting ek baar jam kar sakht (bakelite, melamine)."]],
  [["Name the monomers of Buna-S.", "Buna-S ke monomer batao.", "Bu stands for butadiene.|S stands for styrene.|Buta-1,3-diene and styrene.", "Bu matlab butadiene.|S matlab styrene.|Buta-1,3-diene aur styrene."],
   ["Is nylon-6 made from one monomer or two?", "Nylon-6 ek monomer se banta hai ya do se?", "The number 6 appears once.|It comes from caprolactam, a six carbon ring amide.|One monomer.", "Number 6 ek hi baar hai.|Yeh chhe carbon wale ring amide caprolactam se.|Ek monomer."]]);

// ================================================================ chemistry in everyday life
lesson("life-drugs", "Medicines by what they do", "Dawa, kaam ke hisaab se", [
  ["An analgesic reduces pain; aspirin is one. Morphine is a narcotic analgesic. An antipyretic lowers fever; paracetamol is one.", "Analgesic dard ghatata hai, jaise aspirin. Morphine narcotic analgesic hai. Antipyretic bukhaar ghatata hai, jaise paracetamol.", apart("aspirin paracetamol"), "pain / fever"],
  ["An antacid works against stomach acid: ranitidine and cimetidine stop its release.", "Antacid pet ke acid ke khilaaf: ranitidine aur cimetidine uska nikalna rokte hain.", apart("ranitidine"), "antacid"],
  ["A tranquilizer calms anxiety and stress, for example equanil.", "Tranquilizer chinta aur tanaav shaant karta hai, jaise equanil.", apart("equanil"), "tranquilizer"]]);
lesson("life-anti", "Antiseptic, disinfectant, antibiotic", "Antiseptic, disinfectant, antibiotic", [
  ["An antiseptic is put on living tissue: furacin, soframycin, or 0.2% phenol.", "Antiseptic jeevit tissue par: furacin, soframycin, ya 0.2% phenol.", apart("skin furacin"), "living"],
  ["A disinfectant is used on objects and water: 1% phenol, chlorine, or very dilute sulphur dioxide.", "Disinfectant cheezon aur paani par: 1% phenol, chlorine, ya bahut halka sulphur dioxide.", apart("floor SO₂"), "non-living"],
  ["A narrow spectrum antibiotic acts on few kinds of bacteria: penicillin G.", "Narrow spectrum antibiotic kam tarah ke bacteria par: penicillin G.", apart("PenicillinG"), "narrow"],
  ["A broad spectrum antibiotic acts on many: ampicillin, amoxycillin, chloramphenicol.", "Broad spectrum bahut tarah par: ampicillin, amoxycillin, chloramphenicol.", apart("Chloramphenicol"), "broad"]]);
lesson("life-food", "Food additives and cleaning agents", "Khaane ke additive aur saabun", [
  ["Artificial sweeteners taste sweet with very few calories: saccharin, aspartame, sucralose, alitame. Aspartame breaks down on cooking.", "Artificial sweetener kam calorie mein meetha: saccharin, aspartame, sucralose, alitame. Aspartame pakane par toot jata hai.", apart("saccharin aspartame"), "sweeteners"],
  ["A preservative stops spoiling by microbes: sodium benzoate. An antioxidant such as BHT or BHA is attacked by oxygen before the fat is.", "Preservative keetanu se kharabi rokta hai: sodium benzoate. BHT ya BHA jaisa antioxidant fat se pehle oxygen se react karta hai.", apart("BHA O₂"), "preserve"],
  ["Soap is the sodium or potassium salt of a long chain fatty acid. In hard water it forms an insoluble scum.", "Saabun lambe fatty acid ka sodium ya potassium salt hai. Hard water mein na ghulne wala jhaag-kachra banata hai.", row("C₁₇H₃₅ COO⁻Na⁺"), "soap"],
  ["Synthetic detergents such as sodium lauryl sulphate work even in hard water.", "Sodium lauryl sulphate jaise detergent hard water mein bhi kaam karte hain.", row("C₁₂H₂₅ OSO₃⁻Na⁺"), "anionic detergent"]]);
topic("x-everyday", ["Chemistry in everyday life", "Roz ki zindagi mein chemistry"],
  ["Phenol cleans a wound and also scrubs a floor. How can one compound be both?", "Phenol ghaav bhi saaf karta hai aur farsh bhi. Ek compound dono kaise?",
   "Its concentration decides: about 0.2% on skin, about 1% on objects.", "Concentration tay karti hai: twacha par lagbhag 0.2%, cheezon par lagbhag 1%."],
  ["life-drugs", "life-anti", "life-food"],
  [["Which is a broad spectrum antibiotic?", "Broad spectrum antibiotic kaun?", ...same(["Penicillin G", "Chloramphenicol", "Aspirin"]), 1, "It acts on a wide range of bacteria.", "Yeh bahut tarah ke bacteria par asar karta hai.", "life-anti", 3],
   ["Which sweetener is not suitable for cooking?", "Pakane ke liye kaunsa sweetener theek nahi?", ...same(["Aspartame", "Sucralose", "Saccharin"]), 0, "It decomposes at cooking temperature.", "Yeh pakane ke temperature par toot jata hai.", "life-food", 0],
   ["Why is BHA added to butter?", "Butter mein BHA kyun daalte hain?", ["As a sweetener", "As an antioxidant", "As a colour"], ["Meetha karne ke liye", "Antioxidant ke roop mein", "Rang ke liye"], 1, "It takes up oxygen before the fat does.", "Yeh fat se pehle oxygen le leta hai.", "life-food", 1]],
  [["Pain, fever", "Dard, bukhaar", "analgesic: aspirin; antipyretic: paracetamol", "analgesic: aspirin; antipyretic: paracetamol"],
   ["Antimicrobials", "Antimicrobial", "antiseptic: living tissue; disinfectant: objects", "antiseptic: jeevit tissue; disinfectant: cheezein"],
   ["Antibiotics", "Antibiotic", "narrow: penicillin G; broad: chloramphenicol", "narrow: penicillin G; broad: chloramphenicol"],
   ["Food", "Khaana", "sweetener, preservative (sodium benzoate), antioxidant (BHT, BHA)", "sweetener, preservative (sodium benzoate), antioxidant (BHT, BHA)"]]);
deep("x-everyday", [], [
  ["Not part of the current rationalised NCERT. Older ISC and JEE papers in this book ask it, so check your own syllabus.", "Yeh ab rationalised NCERT mein nahi hai. Is kitab ke purane ISC aur JEE papers mein poocha gaya hai, isliye apna syllabus check karo."],
  ["Bactericidal drugs kill bacteria (penicillin, ofloxacin). Bacteriostatic drugs stop their growth (erythromycin, tetracycline, chloramphenicol).", "Bactericidal dawa bacteria maarti hai (penicillin, ofloxacin). Bacteriostatic unki badhat rokti hai (erythromycin, tetracycline, chloramphenicol)."],
  ["Dettol is a mixture of chloroxylenol and terpineol. Iodine in alcohol (tincture of iodine) is also an antiseptic.", "Dettol chloroxylenol aur terpineol ka mixture hai. Alcohol mein iodine (tincture of iodine) bhi antiseptic hai."],
  ["Detergents are anionic (sodium lauryl sulphate), cationic (cetyltrimethylammonium bromide) or non-ionic.", "Detergent anionic (sodium lauryl sulphate), cationic (cetyltrimethylammonium bromide) ya non-ionic hote hain."]],
  [["Why does soap work badly in hard water?", "Hard water mein saabun theek kaam kyun nahi karta?", "Hard water has Ca²⁺ and Mg²⁺ ions.|They form insoluble salts with the soap anion.|The soap is lost as scum.", "Hard water mein Ca²⁺ aur Mg²⁺ hote hain.|Woh saabun ke anion se na ghulne wale salt banate hain.|Saabun kachre mein chala jata hai."]]);

// ================================================================ additions to existing topics
const more = (id, points, examples = []) => { DEEP[id].points.push(...points); DEEP[id].examples.push(...examples); };

more("hc-alkanes",
  [["Butane about C2–C3: anti (methyls 180°) is most stable, then gauche (60°, about 4 kJ/mol higher), then the eclipsed forms. Methyl eclipsing methyl is the highest.", "Butane ka C2–C3: anti (methyl 180°) sabse stable, phir gauche (60°, lagbhag 4 kJ/mol upar), phir eclipsed. Methyl-methyl eclipsed sabse upar."]],
  [["Which is more stable, gauche or anti butane, and why?", "Gauche ya anti butane, zyada stable kaun aur kyun?", "Look at the angle between the two methyl groups.|Gauche: 60°, they crowd each other.|Anti: 180°, farthest apart, so anti is more stable.", "Dono methyl ke beech angle dekho.|Gauche: 60°, takraav.|Anti: 180°, sabse door, isliye anti stable."]]);
more("co-aldol",
  [["Benzoin condensation: two aromatic aldehyde molecules join with alcoholic KCN, 2C₆H₅CHO → C₆H₅CH(OH)COC₆H₅.", "Benzoin condensation: alcoholic KCN se do aromatic aldehyde judte hain, 2C₆H₅CHO → C₆H₅CH(OH)COC₆H₅."]]);
more("co-addition",
  [["Methanal with ammonia gives urotropine, 6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O, used as a urinary antiseptic.", "Methanal aur ammonia se urotropine, 6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O, urinary antiseptic."],
   ["An acetal survives bases but is broken by aqueous acid. That is why it is used to protect a C=O group.", "Acetal base mein bacha rehta hai par aqueous acid use todta hai. Isliye C=O ko bachane mein use hota hai."]]);
more("co-acidrxn",
  [["Hunsdiecker reaction: RCOOAg + Br₂ (in CCl₄) → RBr + CO₂ + AgBr. The product has one carbon less.", "Hunsdiecker reaction: RCOOAg + Br₂ (CCl₄ mein) → RBr + CO₂ + AgBr. Product mein ek carbon kam."]],
  [["Which bromide forms from silver propanoate and bromine?", "Silver propanoate aur bromine se kaunsa bromide?", "Propanoate has three carbons.|CO₂ takes one away.|Bromoethane, C₂H₅Br.", "Propanoate mein teen carbon.|CO₂ ek le jati hai.|Bromoethane, C₂H₅Br."]]);
more("phenol",
  [["Chlorobenzene to phenol with NaOH at 623 K and 300 atm, then acid, is called Dow's process.", "623 K aur 300 atm par NaOH, phir acid se chlorobenzene → phenol ko Dow process kehte hain."]]);
more("b-purify",
  [["In thin layer chromatography, Rf = distance moved by the compound ÷ distance moved by the solvent, both measured from the baseline. It is never more than 1.", "TLC mein Rf = compound ki doori ÷ solvent ki doori, dono baseline se. Yeh 1 se zyada nahi hota."]],
  [["From the baseline a spot moves 3.0 cm and the solvent 5.0 cm. Find Rf.", "Baseline se spot 3.0 cm aur solvent 5.0 cm chala. Rf nikalo.", "Rf = spot distance ÷ solvent distance.|3.0 ÷ 5.0|Rf = 0.6", "Rf = spot ki doori ÷ solvent ki doori.|3.0 ÷ 5.0|Rf = 0.6"]]);
more("b-isomer",
  [["Tautomers are isomers that change into each other by the shift of an H atom and a double bond: keto and enol, amide and imidic acid.", "Tautomer woh isomer hain jo H atom aur double bond ke khisakne se ek doosre mein badalte hain: keto-enol, amide-imidic acid."]]);
more("bio-vitdna",
  [["DNA has adenine, guanine, cytosine and thymine; RNA has uracil in place of thymine. A and G are purines; C, T and U are pyrimidines.", "DNA mein adenine, guanine, cytosine, thymine; RNA mein thymine ki jagah uracil. A, G purine; C, T, U pyrimidine."]],
  [["One strand of DNA reads A T G C. What does the other strand read?", "DNA ki ek strand A T G C hai. Doosri kya?", "A pairs with T (two hydrogen bonds).|G pairs with C (three).|T A C G", "A, T se judta hai (do hydrogen bond).|G, C se (teen).|T A C G"]]);
more("bio-vitdna",
  [["Deficiency list: A night blindness; B₁ beriberi; B₂ cracked lips; B₆ convulsions; B₁₂ pernicious anaemia; C scurvy; D rickets; E fragile red blood cells; K slow blood clotting.", "Kami ki list: A raat mein na dikhna; B₁ beriberi; B₂ hont phatna; B₆ convulsions; B₁₂ pernicious anaemia; C scurvy; D rickets; E kamzor RBC; K khoon der se jamna."]]);
more("bio-carbs",
  [["Haworth drawing of a D sugar: OH on the anomeric carbon down is α, up is β. A six membered ring is a pyranose, a five membered ring a furanose.", "D sugar ka Haworth: anomeric carbon ka OH neeche to α, upar to β. Chhe wali ring pyranose, paanch wali furanose."],
   ["Links: sucrose C1 of α-glucose to C2 of β-fructose; maltose α-1,4 between two glucose; lactose β-1,4 from galactose to glucose.", "Link: sucrose mein α-glucose C1 se β-fructose C2; maltose mein do glucose α-1,4; lactose mein galactose se glucose β-1,4."]],
  [["A glucose ring is drawn with the C1 OH pointing up. Is it α or β?", "Glucose ring mein C1 ka OH upar hai. α hai ya β?", "C1 is the anomeric carbon.|Up means β for a D sugar.|β-D-glucopyranose.", "C1 anomeric carbon hai.|D sugar mein upar matlab β.|β-D-glucopyranose."]]);
more("co-addition",
  [["Semicarbazide gives a semicarbazone: R₂C=O + H₂NNHCONH₂ → R₂C=NNHCONH₂ + H₂O. Only the NH₂ far from C=O attacks.", "Semicarbazide se semicarbazone: R₂C=O + H₂NNHCONH₂ → R₂C=NNHCONH₂ + H₂O. C=O se door wala NH₂ hi hamla karta hai."]]);
more("rx-sn",
  [["Silver oxide: moist Ag₂O turns an alkyl halide into an alcohol; dry Ag₂O turns it into an ether (2RX + Ag₂O → ROR + 2AgX).", "Silver oxide: geela Ag₂O alkyl halide ko alcohol banata hai; sookha Ag₂O ether (2RX + Ag₂O → ROR + 2AgX)."]]);
}

// Step-by-step animation for a "Go deeper" point: [topic, start of the English point, steps].
// step = [English, Hinglish, molecule, board, arrows?]. Loaded after extras.js.
// Adds the steps to the point (as p[2]) and makes a lesson named pt-<topic>-<number>.
// also used by point-anim-*.js
function animatePoints(A) {
  for (const [id, start, steps] of A) {
    const i = DEEP[id].points.findIndex(p => p[0].startsWith(start));
    if (i < 0) throw new Error(`animation for a missing point: ${id} "${start}"`);
    DEEP[id].points[i] = [DEEP[id].points[i][0], DEEP[id].points[i][1], steps.length];
    LESSONS[`pt-${id}-${i}`] = { title: tr("Step by step", "Ek-ek step"), beats: steps.map(([en, hi, m, b, a]) => ({ t: tr(en, hi), m, b, a })) };
  }
}
{
const A = [
["x-polymers", "Low density polythene", [
  ["Start with ethene under very high pressure with a little peroxide.", "Ethene, bahut high pressure aur thoda peroxide.", row("CH₂ CH₂", "="), "peroxide, high pressure"],
  ["Free radicals grow the chain in a messy way, so side branches form. Branched chains cannot pack closely: soft, flexible LDP.", "Free radical chain ko bedhange tareeke se badhate hain, isliye branch banti hai. Branched chain paas nahi aa sakti: naram, lachila LDP.", mol("a:CH₂@0,1.4 b:CH@1.3,1.4 c:CH₂@2.6,1.4 d:CH₂@3.9,1.4 s:CH₃@1.3,0", "a-b b-c c-d b-s"), "LDP: branched"],
  ["With a Ziegler–Natta catalyst the chain grows straight. Straight chains pack tightly: tough HDP.", "Ziegler–Natta catalyst se chain seedhi badhti hai. Seedhi chain kas kar judti hai: mazboot HDP.", row("CH₂ CH₂ CH₂ CH₂"), "HDP: straight"]]],
["x-polymers", "Natural rubber", [
  ["Natural rubber is a chain of isoprene units, with the chain on the same side of each double bond: cis.", "Natural rubber isoprene units ki chain hai, har double bond par chain ek hi taraf: cis.", row("CH₂ CMe CH CH₂", "-=-"), "cis-polyisoprene"],
  ["The chains are separate and slide past each other: soft and sticky.", "Chain alag-alag hain aur phisalti hain: naram aur chipchipa.", apart("chain chain"), "no cross links"],
  ["Heating with sulphur ties neighbouring chains together. This is vulcanisation: strong and springy.", "Sulphur ke saath garam karne par padosi chain judti hain. Yahi vulcanisation: mazboot aur lachila.", row("chain S S chain"), "sulphur bridges"]]],
["x-polymers", "Thermoplastics soften", [
  ["In a thermoplastic the chains are held only by weak forces.", "Thermoplastic mein chain sirf kamzor force se judi hain.", apart("chain chain"), "weak forces"],
  ["Heat lets them slide: it softens and can be moulded again.", "Garmi se woh phisalti hain: naram, dobara dhal sakta hai.", apart("chain chain"), "polythene, PVC"],
  ["In a thermosetting polymer, heating builds strong bonds between chains. It sets once and cannot be remoulded.", "Thermosetting mein garam karne par chain ke beech mazboot bond bante hain. Ek baar jam gaya to dobara nahi dhalta.", row("chain CH₂ chain"), "bakelite, melamine"]]],
["x-everyday", "Bactericidal drugs", [
  ["Bacteria are multiplying.", "Bacteria badh rahe hain.", apart("germ germ germ"), "infection"],
  ["A bactericidal drug kills them: their number falls.", "Bactericidal dawa unhe maarti hai: ginti ghatti hai.", apart("drug germ"), "penicillin, ofloxacin: kill", [["p0", "p1"]]],
  ["A bacteriostatic drug only stops them from multiplying. The body's defences clear the rest.", "Bacteriostatic dawa sirf unka badhna rokti hai. Baaki shareer saaf karta hai.", apart("drug germ germ"), "erythromycin, tetracycline: stop"]]],
["x-everyday", "Dettol is a mixture", [
  ["Dettol joins two compounds. One is chloroxylenol, a phenol with chlorine and two methyl groups.", "Dettol do compound ka mel hai. Ek chloroxylenol: chlorine aur do methyl wala phenol.", arom("OH", "CH₃", "Cl", "CH₃"), "chloroxylenol"],
  ["The other is terpineol. Together they act as an antiseptic.", "Doosra terpineol. Dono milkar antiseptic.", apart("terpineol"), "Dettol"],
  ["Tincture of iodine, 2–3% iodine in alcohol and water, is also an antiseptic.", "Tincture of iodine, alcohol-paani mein 2–3% iodine, bhi antiseptic hai.", apart("I₂ C₂H₅OH"), "tincture of iodine"]]],
["x-everyday", "Detergents are anionic", [
  ["Every detergent has a long oily tail and a water-loving head. The charge on the head gives the type.", "Har detergent mein lambi tel-pasand poonch aur paani-pasand sir hota hai. Sir ka charge uska prakar batata hai.", row("tail head"), "tail + head"],
  ["Head is negative: anionic, such as sodium lauryl sulphate.", "Sir negative: anionic, jaise sodium lauryl sulphate.", row("C₁₂H₂₅ OSO₃⁻"), "anionic"],
  ["Head is positive: cationic, such as cetyltrimethylammonium bromide.", "Sir positive: cationic, jaise cetyltrimethylammonium bromide.", row("C₁₆H₃₃ N⁺Me₃"), "cationic"],
  ["Head has no charge: non-ionic.", "Sir par charge nahi: non-ionic.", row("tail OH"), "non-ionic"]]],
["hc-alkanes", "Butane about C2–C3", [
  ["Look along the C2–C3 bond. Here the two methyl groups are right on top of each other: highest energy.", "C2–C3 bond ke saath dekho. Yahan dono methyl ek ke upar ek: sabse zyada energy.", mol("a:CH₃@1.4,0 c:C@2,1.5 b:CH₃@2.6,0", "a-c c-b"), "0°: fully eclipsed"],
  ["Turn by 60°. The bonds are staggered, but the methyl groups are still close: gauche.", "60° ghumao. Bond staggered, par methyl abhi paas: gauche.", mol("a:CH₃@2,0 c:C@2,1.5 b:CH₃@3.5,0.7", "a-c c-b"), "60°: gauche"],
  ["At 120° a methyl group eclipses a hydrogen: another high point.", "120° par methyl hydrogen ke saamne: phir ooncha.", mol("a:CH₃@2,0 c:C@2,1.5 b:CH₃@3.4,2.2", "a-c c-b"), "120°: eclipsed"],
  ["At 180° the methyl groups are opposite: anti, the most stable.", "180° par methyl aamne-saamne: anti, sabse stable.", mol("a:CH₃@2,0 c:C@2,1.5 b:CH₃@2,3", "a-c c-b"), "180°: anti"]]],
["co-aldol", "Benzoin condensation", [
  ["Cyanide attacks the carbonyl carbon of one benzaldehyde.", "Cyanide ek benzaldehyde ke carbonyl carbon par hamla karta hai.", apart("CN⁻ PhCHO"), "CN⁻ adds", [["p0", "p1"]]],
  ["The H moves from carbon to oxygen. That carbon is now negative: it can attack, though before it was positive.", "H carbon se oxygen par jata hai. Woh carbon ab negative: pehle δ+ tha, ab hamla kar sakta hai.", mol("p:Ph@0,1.4 c:C⁻@1.4,1.4 o:OH@2.8,1.4 n:CN@1.4,0", "p-c c-o c-n"), "carbanion"],
  ["It attacks the second benzaldehyde.", "Woh doosre benzaldehyde par hamla karta hai.", apart("carbanion PhCHO"), "new C–C bond", [["p0", "p1"]]],
  ["Cyanide leaves. Benzoin has a CHOH next to a C=O.", "Cyanide nikal jata hai. Benzoin mein C=O ke bagal CHOH.", row("Ph CHOH CO Ph"), "benzoin"]]],
["co-addition", "Methanal with ammonia", [
  ["Ammonia adds to methanal.", "Ammonia methanal par judta hai.", apart("NH₃ HCHO"), "addition", [["p0", "p1"]]],
  ["This repeats until each nitrogen holds three CH₂ groups.", "Yeh dohrata hai jab tak har nitrogen par teen CH₂ na ho.", mol("n:N@2,1.4 a:CH₂@0.6,1.4 b:CH₂@3.4,1.4 c:CH₂@2,0", "n-a n-b n-c"), "N(CH₂)₃"],
  ["Four nitrogen atoms and six CH₂ groups close into a cage: urotropine.", "Chaar nitrogen aur chhe CH₂ ek pinjra band karte hain: urotropine.", mol("t:N@2,0 a:CH₂@1,1 b:CH₂@3,1 n:N@0.2,2.2 m:N@3.8,2.2 c:CH₂@2,2.6", "t-a t-b a-n b-m n-c c-m"), "(CH₂)₆N₄"]]],
["co-addition", "An acetal survives", [
  ["Protect: two alcohol molecules turn the C=O into two C–OR bonds, in dry acid.", "Protect karo: sookhe acid mein do alcohol C=O ko do C–OR bond banate hain.", mol("c:C@2,1.4 o:OR@3.4,1.4 p:OR@2,0 r:R@0.6,1.4", "c-o c-p c-r"), "acetal"],
  ["Now a base or a Grignard reagent does something elsewhere in the molecule. The acetal is untouched.", "Ab base ya Grignard molecule mein kahin aur kaam karta hai. Acetal ko kuch nahi.", apart("base acetal"), "stable to base"],
  ["Aqueous acid then gives the C=O back.", "Phir aqueous acid C=O wapas deta hai.", row("R CH O", "-="), "H₃O⁺: C=O back"]]],
["co-addition", "Semicarbazide gives", [
  ["Semicarbazide has two NH₂ groups. The one next to C=O shares its lone pair with that C=O, so it is not free.", "Semicarbazide mein do NH₂. C=O ke paas wale ka lone pair us C=O mein phans jata hai.", row("NH₂ NH CO NH₂"), "two NH₂"],
  ["The far NH₂ attacks the carbonyl carbon of the aldehyde or ketone.", "Door wala NH₂ aldehyde/ketone ke carbonyl carbon par hamla karta hai.", apart("NH₂R R₂C=O"), "attack", [["p0", "p1"]]],
  ["Water leaves and a semicarbazone forms.", "Paani nikalta hai aur semicarbazone banta hai.", row("R₂C N NH CO NH₂", "=---"), "semicarbazone"]]],
["co-acidrxn", "Hunsdiecker reaction", [
  ["Take the silver salt of an acid and bromine.", "Acid ka silver salt aur bromine lo.", apart("RCOOAg Br₂"), "in CCl₄"],
  ["Silver leaves as AgBr. An acyl hypobromite forms.", "Silver AgBr bankar nikalta hai. Acyl hypobromite banta hai.", row("R CO O Br"), "RCOOBr"],
  ["The weak O–Br bond breaks and CO₂ escapes, leaving an alkyl radical.", "Kamzor O–Br bond tootta hai, CO₂ nikalti hai, alkyl radical bachta hai.", apart("R• CO₂"), "radical"],
  ["The radical takes bromine. The product has one carbon less than the acid.", "Radical bromine leta hai. Product mein acid se ek carbon kam.", row("R Br"), "RBr"]]],
["phenol", "Chlorobenzene to phenol", [
  ["The C–Cl bond on a ring is short and strong, so mild alkali does nothing.", "Ring ka C–Cl bond chhota aur mazboot, isliye halke alkali se kuch nahi.", arom("Cl"), "inert normally"],
  ["At 623 K and 300 atm, NaOH forces chlorine out and sodium phenoxide forms.", "623 K, 300 atm par NaOH chlorine ko nikal deta hai: sodium phenoxide.", arom("ONa"), "623 K, 300 atm"],
  ["Acid then frees phenol. This industrial route is Dow's process.", "Phir acid phenol deta hai. Industry ka yeh raasta Dow process.", arom("OH"), "Dow's process"]]],
["b-purify", "In thin layer chromatography", [
  ["A spot of the mixture is put on the baseline.", "Mixture ka dhabba baseline par.", mol("f:front@2,0 s:spot@2,3", ""), "start"],
  ["The solvent climbs the plate and carries each compound a different distance.", "Solvent plate par chadhta hai aur har compound ko alag doori le jata hai.", mol("f:front@2,0.2 s:spot@2,1.4 b:base@0.4,3", ""), "solvent rising"],
  ["Divide the spot's distance by the solvent's distance, both from the baseline. For 3 cm and 5 cm, Rf = 0.6.", "Spot ki doori ko solvent ki doori se bhaag do, dono baseline se. 3 cm aur 5 cm ho to Rf = 0.6.", mol("f:5cm@2,0 s:3cm@2,1.4 b:base@2,3", ""), "Rf = 3/5 = 0.6"]]],
["b-isomer", "Tautomers are isomers", [
  ["Propanone is a ketone: C=O, and hydrogens on the carbon next to it.", "Propanone ketone hai: C=O, aur bagal wale carbon par hydrogen.", mol("a:CH₃@0,1.4 c:C@1.4,1.4 o:O@1.4,0 b:CH₂@2.8,1.4 h:H@4,1.4", "a-c c=o c-b b-h"), "keto"],
  ["One H moves from carbon to oxygen, and the double bond shifts to C=C.", "Ek H carbon se oxygen par jata hai, aur double bond C=C ban jata hai.", mol("a:CH₃@0,1.4 c:C@1.4,1.4 o:O@1.4,0 b:CH₂@2.8,1.4 h:H@2.8,0", "a-c c-o c=b o-h"), "enol"],
  ["The two forms keep changing into each other. The keto form is far more common.", "Dono ek doosre mein badalte rehte hain. Keto form kahin zyada hoti hai.", mol("a:CH₃@0,1.4 c:C@1.4,1.4 o:O@1.4,0 b:CH₂@2.8,1.4 h:H@4,1.4", "a-c c=o c-b b-h"), "keto ⇌ enol"]]],
["bio-vitdna", "DNA has adenine", [
  ["DNA uses four bases: A and G are the larger purines, C and T the smaller pyrimidines.", "DNA mein chaar base: A aur G bade purine, C aur T chhote pyrimidine.", apart("A G C T"), "DNA"],
  ["A pairs with T through two hydrogen bonds.", "A, T se do hydrogen bond se judta hai.", row("A T", "="), "A=T"],
  ["G pairs with C through three.", "G, C se teen se.", row("G C", "#"), "G≡C"],
  ["RNA replaces thymine with uracil.", "RNA mein thymine ki jagah uracil.", apart("A G C U"), "RNA"]]],
["bio-vitdna", "Deficiency list", [
  ["Fat soluble vitamins: A (night blindness), D (rickets), E (fragile red cells), K (slow clotting).", "Fat soluble: A (raat mein na dikhna), D (rickets), E (kamzor RBC), K (khoon der se jamna).", apart("A D E K"), "fat soluble"],
  ["Water soluble B group: B₁ beriberi, B₂ cracked lips, B₆ convulsions, B₁₂ pernicious anaemia.", "Water soluble B group: B₁ beriberi, B₂ hont phatna, B₆ convulsions, B₁₂ pernicious anaemia.", apart("B₁ B₂ B₆ B₁₂"), "water soluble"],
  ["Vitamin C: scurvy, bleeding gums. Water soluble ones are not stored much, so they are needed regularly.", "Vitamin C: scurvy, masoodon se khoon. Water soluble zyada jama nahi hote, isliye roz chahiye.", apart("C scurvy"), "vitamin C"]]],
["bio-carbs", "Haworth drawing", [
  ["Open glucose has an aldehyde at C1 and an OH at C5.", "Khuli glucose mein C1 par aldehyde aur C5 par OH.", row("C1HO chain C5OH"), "open form"],
  ["The C5 oxygen attacks C1 and a six membered ring closes: pyranose. C1 is now the anomeric carbon.", "C5 ki oxygen C1 par hamla karti hai, chhe wali ring: pyranose. C1 ab anomeric carbon.", mol("o:O@2.8,0.4 a:C1@3.8,1.5 b:C2@2.8,2.6 c:C3@1.4,2.6 d:C4@0.4,1.5 e:C5@1.4,0.4", "o-a a-b b-c c-d d-e e-o"), "ring"],
  ["OH on C1 pointing down is α.", "C1 ka OH neeche: α.", mol("o:O@2.8,0.4 a:C1@3.8,1.5 b:C2@2.8,2.6 c:C3@1.4,2.6 d:C4@0.4,1.5 e:C5@1.4,0.4 h:OH@4.6,2.8", "o-a a-b b-c c-d d-e e-o a-h"), "α: down"],
  ["Pointing up it is β.", "Upar ho to β.", mol("o:O@2.8,0.4 a:C1@3.8,1.5 b:C2@2.8,2.6 c:C3@1.4,2.6 d:C4@0.4,1.5 e:C5@1.4,0.4 h:OH@4.6,0.2", "o-a a-b b-c c-d d-e e-o a-h"), "β: up"]]],
["bio-carbs", "Links: sucrose", [
  ["A glycosidic link is an oxygen bridge between two sugar units, formed with loss of water.", "Glycosidic link do sugar ke beech oxygen ka pul hai, paani nikal kar banta hai.", row("sugar O sugar"), "– H₂O"],
  ["Sucrose: C1 of glucose to C2 of fructose. Both anomeric carbons are used, so it is non-reducing.", "Sucrose: glucose C1 se fructose C2. Dono anomeric carbon band, isliye non-reducing.", row("Glc O Fru"), "C1–C2: non-reducing"],
  ["Maltose: α-1,4 between two glucose units. One anomeric carbon stays free: reducing.", "Maltose: do glucose ke beech α-1,4. Ek anomeric carbon free: reducing.", row("Glc O Glc"), "α-1,4: reducing"],
  ["Lactose: β-1,4 from galactose to glucose: also reducing.", "Lactose: galactose se glucose β-1,4: yeh bhi reducing.", row("Gal O Glc"), "β-1,4: reducing"]]],
["rx-sn", "Silver oxide", [
  ["Moist Ag₂O behaves like silver hydroxide and supplies OH⁻.", "Geela Ag₂O silver hydroxide jaisa hai aur OH⁻ deta hai.", apart("OH⁻ R X"), "moist Ag₂O", [["p0", "p1"]]],
  ["The product is an alcohol, and silver halide precipitates.", "Product alcohol, aur silver halide precipitate.", row("R OH"), "ROH + AgX↓"],
  ["Dry Ag₂O has no water: its oxygen joins two alkyl groups.", "Sookhe Ag₂O mein paani nahi: uski oxygen do alkyl jodti hai.", row("R O R"), "dry: ether"]]],
];

animatePoints(A);
}

// Step animations for the "Go deeper" points of Class 11, Unit 8. Format and loader: point-anim.js.
animatePoints([
["b-structure", "Count σ and π", [
  ["Take ethane. Every single bond is one σ bond: 6 C–H and 1 C–C.", "Ethane lo. Har single bond ek σ bond: 6 C–H aur 1 C–C.", row("CH₃ CH₃"), "7σ, 0π"],
  ["In ethene the double bond is 1σ + 1π.", "Ethene mein double bond 1σ + 1π.", row("CH₂ CH₂", "="), "5σ, 1π"],
  ["In ethyne the triple bond is 1σ + 2π.", "Ethyne mein triple bond 1σ + 2π.", row("CH CH", "#"), "3σ, 2π"]]],
["b-structure", "Hybridisation shortcut", [
  ["Carbon in methane has 4 σ bonds and no lone pair: total 4, so sp³.", "Methane ke carbon par 4 σ bond, lone pair nahi: total 4, yaani sp³.", row("H₃C H"), "4 → sp³"],
  ["Carbon in ethene has 3 σ bonds: total 3, so sp².", "Ethene ke carbon par 3 σ bond: total 3, yaani sp².", row("CH₂ CH₂", "="), "3 → sp²"],
  ["Carbon in ethyne has 2 σ bonds: total 2, so sp.", "Ethyne ke carbon par 2 σ bond: total 2, yaani sp.", row("CH CH", "#"), "2 → sp"],
  ["Nitrogen in ammonia: 3 σ bonds + 1 lone pair = 4, so sp³.", "Ammonia ka nitrogen: 3 σ bond + 1 lone pair = 4, yaani sp³.", apart("NH₃"), "3 + 1 → sp³"]]],
["b-structure", "In allene", [
  ["The middle carbon of allene makes two double bonds. It is sp.", "Allene ka beech wala carbon do double bond banata hai. Woh sp hai.", row("CH₂ C CH₂", "=="), "middle C: sp"],
  ["It has two unhybridised p orbitals at 90° to each other, one for each π bond.", "Iske do bache p orbital aapas mein 90° par hain, har π bond ke liye ek.", row("CH₂ C CH₂", "=="), "π ⊥ π"],
  ["So the two H atoms of one end lie in a plane at 90° to the two H atoms of the other end.", "Isliye ek sire ke do H, doosre sire ke do H se 90° wale plane mein hote hain.", mol("a:C@1,1.4 b:C@2.4,1.4 c:C@3.8,1.4 h1:H@0,0.4 h2:H@0,2.4 h3:H↑@4.8,0.8 h4:H↓@4.8,2", "a=b b=c a-h1 a-h2 c-h3 c-h4"), "planes at 90°"]]],
["b-structure", "A carbocation is sp²", [
  ["Methyl cation: three bonds and an empty p orbital. sp² and flat.", "Methyl cation: teen bond aur ek khali p orbital. sp² aur flat.", apart("CH₃⁺"), "sp², planar"],
  ["Methyl anion: three bonds and one lone pair. sp³ and pyramidal.", "Methyl anion: teen bond aur ek lone pair. sp³, pyramid jaisa.", apart("CH₃⁻"), "sp³, pyramidal"],
  ["Methyl radical: three bonds and one single electron. It is nearly flat.", "Methyl radical: teen bond aur ek akela electron. Lagbhag flat.", apart("CH₃•"), "almost planar"]]],
["b-naming", "The parent chain must contain", [
  ["This molecule has a –COOH group and also a longer carbon path that misses it.", "Is molecule mein –COOH hai, aur ek lamba rasta bhi jo use chhod deta hai.", mol("c:COOH@0,0 a:CH@1.3,1 b:CH₂@2.6,1 d:CH₂@3.9,1 e:CH₃@5.2,1 f:CH₂@1.3,2.4 g:CH₃@2.6,2.4", "c-a a-b b-d d-e a-f f-g"), "which chain?"],
  ["The chain must start at the COOH carbon. The longer path without it is rejected.", "Chain COOH ke carbon se shuru honi chahiye. Use chhodne wala lamba rasta nahi chalega.", row("COOH CH CH₂ CH₂ CH₃"), "pentanoic acid"],
  ["What is left over is named as a branch: 2-ethylpentanoic acid.", "Jo bacha woh branch hai: 2-ethylpentanoic acid.", mol("c:COOH@0,1 a:CH@1.3,1 b:CH₂@2.6,1 d:CH₂@3.9,1 e:CH₃@5.2,1 f:C₂H₅@1.3,2.4", "c-a a-b b-d d-e a-f"), "2-ethylpentanoic acid"]]],
["b-naming", "Carbon of –CHO", [
  ["The carbon inside –CHO, –COOH or –CN belongs to the chain: count it.", "–CHO, –COOH ya –CN ka carbon chain ka hissa hai: use gino.", row("CH₃ CH₂ CHO"), "propanal: 3 C"],
  ["It is at an end, so it is always C-1 and no number is written.", "Yeh sire par hota hai, isliye hamesha C-1 aur number nahi likhte.", row("CH₃ CH₂ COOH"), "propanoic acid"],
  ["CH₃CH₂CN has three carbons: propanenitrile, not ethanenitrile.", "CH₃CH₂CN mein teen carbon: propanenitrile, ethanenitrile nahi.", row("CH₃ CH₂ C N", "--#"), "propanenitrile"]]],
["b-naming", "With both C=C", [
  ["This chain has a double bond at one end and a triple bond at the other.", "Is chain mein ek sire par double bond, doosre par triple bond hai.", row("CH₂ CH CH₂ C CH", "=--#"), "tie"],
  ["Numbering from either end gives the locants 1 and 4.", "Dono taraf se number karne par locant 1 aur 4 hi aate hain.", row("CH₂ CH CH₂ C CH", "=--#"), "{1,4} = {1,4}"],
  ["In a tie the double bond wins the lower number: pent-1-en-4-yne.", "Tie mein chhota number double bond ko: pent-1-en-4-yne.", row("CH₂ CH CH₂ C CH", "=--#"), "pent-1-en-4-yne"]]],
["b-naming", "Compare locant sets", [
  ["One way of numbering gives {2,7,8}, the other gives {3,4,9}.", "Ek taraf se {2,7,8}, doosri taraf se {3,4,9}.", apart("{2,7,8} {3,4,9}", 2.4), "two choices"],
  ["Look only at the first numbers that differ: 2 against 3.", "Sirf pehla alag number dekho: 2 aur 3.", apart("2 3"), "2 < 3"],
  ["So {2,7,8} is correct, although its sum, 17, is bigger than 16.", "Isliye {2,7,8} sahi, chahe uska jod 17, 16 se bada hai.", apart("{2,7,8}"), "first difference, not sum"]]],
["b-isomer", "Degree of unsaturation", [
  ["Take C₆H₆. A saturated open chain with 6 carbons would have 2×6 + 2 = 14 H.", "C₆H₆ lo. 6 carbon ki saturated khuli chain mein 2×6 + 2 = 14 H hote.", apart("C₆H₁₄"), "14 H"],
  ["Eight H are missing. Each ring or π bond removes two.", "Aath H kam hain. Har ring ya π bond do H kam karta hai.", apart("C₆H₆"), "(14 − 6) / 2 = 4"],
  ["Four: in benzene that is one ring and three π bonds.", "Chaar: benzene mein ek ring aur teen π bond.", apart("ring"), "1 ring + 3 π"]]],
["b-isomer", "Ring and chain isomers", [
  ["Propene is an open chain with one double bond: C₃H₆.", "Propene ek double bond wali khuli chain hai: C₃H₆.", row("CH₂ CH CH₃", "="), "C₃H₆"],
  ["Cyclopropane is a three-carbon ring with only single bonds: also C₃H₆.", "Cyclopropane teen carbon ki ring, sirf single bond: yeh bhi C₃H₆.", mol("a:CH₂@1.2,0.4 b:CH₂@0.4,1.9 c:CH₂@2,1.9", "a-b b-c c-a"), "C₃H₆"],
  ["Same formula, one ring and one chain: ring-chain isomers.", "Same formula, ek ring ek chain: ring-chain isomer.", apart("ring chain"), "ring ↔ chain"]]],
["b-isomer", "Tautomers are", [
  ["The keto form has C=O and an H on the next carbon.", "Keto form mein C=O hai aur bagal wale carbon par H.", row("CH₃ C CH₃", "-="), "keto form"],
  ["That H moves to oxygen and the double bond shifts to C=C: the enol form.", "Woh H oxygen par jata hai aur double bond C=C ban jata hai: enol form.", mol("a:CH₂@0,1.4 b:C@1.3,1.4 o:OH@1.3,0 c:CH₃@2.6,1.4", "a=b b-o b-c"), "enol form"],
  ["The two keep changing into each other. For propanone the keto form wins by far.", "Dono ek doosre mein badalte rehte hain. Propanone mein keto form bahut zyada.", apart("keto ⇌ enol"), "equilibrium"]]],
["b-isomer", "A meso compound", [
  ["Tartaric acid has two chiral carbons.", "Tartaric acid mein do chiral carbon hain.", row("COOH CHOH CHOH COOH"), "2 chiral C"],
  ["In the meso form one half is the mirror image of the other.", "Meso form mein ek aadha doosre aadhe ka mirror image hai.", mol("a:COOH@1,0 b:C@1,1.1 c:C@1,2.4 d:COOH@1,3.5 e:OH@2.3,1.1 f:OH@2.3,2.4 g:H@0,1.1 h:H@0,2.4", "a-b b-c c-d b-e c-f b-g c-h"), "mirror plane in the middle"],
  ["The two halves rotate light equally in opposite ways, so the total is zero.", "Dono aadhe light ko barabar ulti disha mein ghumate hain, isliye total zero.", apart("+θ −θ"), "optically inactive"]]],
["b-intermediates", "Allylic and benzylic", [
  ["The allyl cation has a positive carbon next to a double bond.", "Allyl cation mein positive carbon double bond ke bagal mein hai.", row("CH₂ CH CH₂⁺", "="), "CH₂=CH–CH₂⁺"],
  ["The π electrons move over, and the charge appears at the other end.", "π electron khisakte hain aur charge doosre sire par dikhta hai.", row("CH₂⁺ CH CH₂", "-="), "⁺CH₂–CH=CH₂"],
  ["Benzyl cation does the same with the ring. A spread charge is a stable charge.", "Benzyl cation ring ke saath yahi karta hai. Phaila hua charge stable hota hai.", arom("CH₂⁺"), "charge shared with the ring"]]],
["b-intermediates", "Carbanion stability", [
  ["A carbanion already has extra electrons on carbon.", "Carbanion ke carbon par pehle se extra electron hain.", apart("CH₃⁻"), "CH₃⁻ most stable"],
  ["Alkyl groups push electrons towards it, which makes it worse.", "Alkyl group aur electron dhakelte hain, jisse halat bigadti hai.", row("CH₃ CH₂⁻"), "1°: less stable"],
  ["Three alkyl groups push the most.", "Teen alkyl group sabse zyada dhakelte hain.", mol("c:C⁻@1.3,1.4 a:CH₃@0,1.4 b:CH₃@1.3,0 d:CH₃@2.6,1.4", "c-a c-b c-d"), "CH₃⁻ > 1° > 2° > 3°"]]],
["b-intermediates", "Carbocations rearrange", [
  ["A secondary cation forms next to a carbon that carries an H.", "Ek 2° cation bana, bagal ke carbon par H hai.", mol("a:CH₃@0,1.4 b:CMeH@1.4,1.4 c:CH⁺@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "2° cation"],
  ["That H moves across with its electron pair: a hydride shift.", "Woh H apne electron pair ke saath khisakta hai: hydride shift.", mol("a:CH₃@0,2 b:CMe@1.4,2 h:H@1.4,0.5 c:CH⁺@2.8,2 d:CH₃@4.2,2", "a-b b-c c-d b-h"), "hydride shift", [["b-h", "c"]]],
  ["The charge is now on a carbon with three alkyl groups: more stable.", "Ab charge teen alkyl wale carbon par hai: zyada stable.", mol("a:CH₃@0,1.4 b:C⁺Me@1.4,1.4 c:CH₂@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "3° cation"]]],
["b-intermediates", "A transition state", [
  ["Reactants climb an energy hill. The very top is the transition state.", "Reactant energy ki pahadi chadhte hain. Sabse upar transition state hai.", apart("A TS‡"), "top of hill"],
  ["There bonds are half made and half broken. It cannot be taken out and bottled.", "Wahan bond aadhe bane, aadhe toote hote hain. Ise nikal kar rakh nahi sakte.", apart("HO···C···Br", 3), "half bonds"],
  ["An intermediate sits in a dip between two hills. It lives for a short time and can sometimes be detected.", "Intermediate do pahadiyon ke beech gaddhe mein hota hai. Thodi der jeeta hai, kabhi pakda bhi ja sakta hai.", apart("TS₁ R⁺ TS₂"), "valley: intermediate"]]],
["b-effects", "Order of influence", [
  ["A group on a ring can pull through the σ bond and give through the π system.", "Ring par laga group σ bond se kheench sakta hai aur π system se de sakta hai.", arom("OH"), "−I and +R"],
  ["In OH or NH₂, resonance wins: the ring becomes richer and reacts faster.", "OH ya NH₂ mein resonance jeetta hai: ring ameer hoti hai, tez react karti hai.", arom("NH₂"), "+R > −I"],
  ["In halogens the pull wins for speed, so the ring is slower, but resonance still sends the new group ortho and para.", "Halogen mein speed ke liye kheench jeetti hai, ring dheemi; par resonance naya group ortho-para hi bhejta hai.", arom("Cl"), "slow, but o/p"]]],
["b-effects", "Ortho effect", [
  ["Put a group right next to –COOH on the benzene ring.", "Benzene ring par –COOH ke theek bagal mein ek group lagao.", arom("COOH", "CH₃"), "o-substituted"],
  ["It pushes the –COOH out of the plane of the ring, so the ring no longer feeds electrons into it.", "Woh –COOH ko ring ke plane se bahar dhakelta hai, to ring use electron nahi de pati.", arom("COOH", "CH₃"), "twisted COOH"],
  ["The acid gives up H⁺ more readily: usually stronger than the meta and para isomers.", "Acid H⁺ aasani se deta hai: aam taur par meta aur para se strong.", arom("COO⁻", "CH₃"), "o- is strongest"]]],
["b-effects", "Resonance needs planarity", [
  ["Resonance needs the p orbitals to stand parallel, side by side.", "Resonance ke liye p orbital parallel, bagal-bagal chahiye.", arom("NMe₂"), "flat: overlap"],
  ["Bulky groups on both sides force the group to twist.", "Dono taraf bade group use ghumne par majboor karte hain.", arom("NMe₂", "Me", "", "Me"), "twisted"],
  ["Now the orbitals do not overlap, and that resonance is lost.", "Ab orbital overlap nahi karte, aur woh resonance khatam.", arom("NMe₂", "Me", "", "Me"), "steric inhibition"]]],
["b-effects", "Heat of hydrogenation", [
  ["Adding H₂ to an alkene gives out heat. A stable alkene starts lower, so it gives out less.", "Alkene mein H₂ jodne par garmi nikalti hai. Stable alkene pehle se neeche hai, isliye kam nikalti hai.", apart("alkene H₂"), "less heat = more stable"],
  ["But-1-ene has one alkyl group on the double bond.", "But-1-ene mein double bond par ek alkyl group.", row("CH₂ CH CH₂ CH₃", "="), "more heat"],
  ["But-2-ene has two. More hyperconjugation, more stable, less heat.", "But-2-ene mein do. Zyada hyperconjugation, zyada stable, kam garmi.", row("CH₃ CH CH CH₃", "-="), "less heat"]]],
["b-purify", "Choose by the property", [
  ["One part evaporates easily and the other does not: sublimation or distillation.", "Ek aasani se udta hai, doosra nahi: sublimation ya distillation.", apart("camphor NaCl", 2), "volatility"],
  ["One dissolves in a hot solvent and the impurity does not: crystallisation.", "Ek garam solvent mein ghulta hai, impurity nahi: crystallisation.", apart("solid solvent", 2), "solubility"],
  ["Parts stick to a surface with different strength: chromatography.", "Hisse surface par alag taakat se chipakte hain: chromatography.", apart("dye paper", 2), "adsorption"]]],
["b-purify", "A mixed melting point", [
  ["You have an unknown solid and a known sample that melt at the same temperature.", "Ek anjaan solid aur ek pehchana sample same temperature par pighalte hain.", apart("unknown known", 2), "same m.p."],
  ["Grind a little of both together and find the melting point of the mixture.", "Dono ko saath peeso aur mixture ka melting point nikalo.", apart("mixture"), "mix"],
  ["Same and sharp: same compound. Lower and spread out: they are different.", "Wahi aur sharp: ek hi compound. Kam aur phaila hua: alag-alag.", apart("same? lower?", 2), "impurity lowers m.p."]]],
["b-purify", "Azeotropes boil", [
  ["Distil ethanol and water: the vapour becomes richer in ethanol.", "Ethanol-paani distil karo: bhaap mein ethanol badhta jata hai.", apart("C₂H₅OH H₂O", 2), "distil"],
  ["At about 95% ethanol, the vapour has the same composition as the liquid.", "Lagbhag 95% ethanol par bhaap aur liquid ki banawat ek jaisi ho jati hai.", apart("95% 95%"), "vapour = liquid"],
  ["So more distillation changes nothing. The last water is removed in another way, for example with a drying agent.", "Isliye aur distil karne se kuch nahi badalta. Bacha paani doosre tareeke se, jaise drying agent se, hatate hain.", apart("CaO H₂O"), "azeotrope"]]],
["b-qual", "Lassaigne", [
  ["Fusing with sodium turns carbon and nitrogen of the compound into NaCN.", "Sodium ke saath fuse karne par compound ke C aur N se NaCN banta hai.", apart("Na C N"), "Na + C + N → NaCN"],
  ["NaCN with FeSO₄ and then Fe³⁺ gives Prussian blue.", "NaCN, FeSO₄ aur phir Fe³⁺ se Prussian blue deta hai.", apart("CN⁻ Fe²⁺ Fe³⁺"), "Prussian blue"],
  ["Hydrazine has nitrogen but no carbon, so no CN⁻ forms: the test is negative.", "Hydrazine mein nitrogen hai par carbon nahi, CN⁻ nahi banta: test negative.", row("H₂N NH₂"), "no C, no CN⁻"]]],
["b-qual", "Beilstein test", [
  ["Heat a copper wire in a flame until it gives no colour.", "Copper wire ko flame mein tab tak garam karo jab tak rang na de.", apart("Cu CuO"), "clean wire"],
  ["Touch the sample and heat again. A copper halide forms and is volatile.", "Sample lagakar phir garam karo. Copper halide banta hai jo udta hai.", apart("Cu X"), "CuX₂ forms"],
  ["A green flame suggests halogen, but some other compounds also give it, so confirm with another test.", "Hari flame halogen ka ishara hai, par kuch aur compound bhi deti hain, isliye doosre test se pakka karo.", apart("green?"), "quick, not specific"]]],
["b-qual", "Sulphuric acid is avoided", [
  ["For sulphur, the sodium extract has S²⁻. We add lead acetate.", "Sulphur ke liye sodium extract mein S²⁻ hota hai. Lead acetate milate hain.", apart("S²⁻ Pb²⁺"), "PbS: black"],
  ["The extract is first acidified with acetic acid.", "Pehle extract ko acetic acid se acidify karte hain.", apart("CH₃COOH"), "correct acid"],
  ["H₂SO₄ would bring SO₄²⁻, and white PbSO₄ would confuse the result.", "H₂SO₄ se SO₄²⁻ aata, aur safed PbSO₄ natija bigad deta.", apart("Pb²⁺ SO₄²⁻"), "white PbSO₄ ✗"]]],
["b-quant", "Convert gas volume", [
  ["In Dumas method the N₂ is collected over water, so the gas also contains water vapour.", "Dumas method mein N₂ paani ke upar jama hoti hai, isliye usme bhaap bhi hai.", apart("N₂ H₂O"), "wet gas"],
  ["Pressure of dry N₂ = total pressure − aqueous tension.", "Sookhi N₂ ka pressure = total pressure − aqueous tension.", apart("N₂"), "p = P − f"],
  ["Then change the volume to STP: p₁V₁/T₁ = p₂V₂/T₂, and use 22400 mL = 28 g.", "Phir STP par badlo: p₁V₁/T₁ = p₂V₂/T₂, aur 22400 mL = 28 g lagao.", apart("STP"), "% N = 28 × V × 100 / (22400 × w)"]]],
["b-quant", "In Kjeldahl", [
  ["The nitrogen of the compound leaves as NH₃ and goes into a known amount of acid.", "Compound ki nitrogen NH₃ ban kar naape hue acid mein jati hai.", apart("NH₃ H⁺"), "NH₃ absorbed"],
  ["HCl takes one NH₃ per molecule.", "HCl ka ek molecule ek NH₃ leta hai.", apart("HCl NH₃"), "1 : 1"],
  ["H₂SO₄ has two H⁺, so it takes two NH₃.", "H₂SO₄ mein do H⁺, isliye do NH₃ leta hai.", apart("H₂SO₄ 2NH₃", 2), "1 : 2"]]],
["b-quant", "Empirical formula", [
  ["A compound has 40% C, 6.7% H and 53.3% O. Divide each by its atomic mass.", "Compound mein 40% C, 6.7% H, 53.3% O. Har ek ko atomic mass se bhaag do.", apart("C H O"), "3.33 : 6.7 : 3.33"],
  ["Now divide all by the smallest number.", "Ab sabko sabse chhote number se bhaag do.", apart("C H O"), "1 : 2 : 1"],
  ["Write them as subscripts: CH₂O.", "Inhe subscript mein likho: CH₂O.", apart("CH₂O"), "empirical formula"]]],
]);

// Step animations for the "Go deeper" points of hydrocarbons and haloalkanes. Format and loader: point-anim.js.
animatePoints([
["hc-alkanes", "Monochlorination gives", [
  ["Propane has two kinds of hydrogen: on the end carbons and on the middle carbon.", "Propane mein do tarah ke H: sire wale carbon par aur beech wale par.", row("CH₃ CH₂ CH₃"), "2 kinds of H"],
  ["Replace an end H: 1-chloropropane.", "Sire ka H badlo: 1-chloropropane.", row("Cl CH₂ CH₂ CH₃"), "product 1"],
  ["Replace a middle H: 2-chloropropane. Two kinds of H, two isomers.", "Beech ka H badlo: 2-chloropropane. Do tarah ke H, do isomer.", mol("a:CH₃@0,1.4 b:CH@1.3,1.4 c:CH₃@2.6,1.4 x:Cl@1.3,0", "a-b b-c b-x"), "product 2"]]],
["hc-alkanes", "Bromination is selective", [
  ["Br• takes an H atom from the alkane. This step needs energy.", "Br• alkane se H atom leta hai. Is step mein energy lagti hai.", apart("Br• H R"), "endothermic", [["p0", "p1"]]],
  ["So the top of the hill comes late and already looks like the radical.", "Isliye pahadi ki choti der se aati hai aur radical jaisi dikhti hai.", apart("R• HBr"), "late transition state"],
  ["A more stable radical means a clearly lower hill: 3° is chosen strongly.", "Zyada stable radical matlab kaafi neechi pahadi: 3° saaf jeetta hai.", mol("c:C•@1.3,1.4 a:CH₃@0,1.4 b:CH₃@1.3,0 d:CH₃@2.6,1.4", "c-a c-b c-d"), "3° >> 2° > 1°"]]],
["hc-alkanes", "Octane number", [
  ["A straight chain such as heptane knocks badly in an engine: octane number 0.", "Seedhi chain jaise heptane engine mein bahut knock karti hai: octane number 0.", row("CH₃ CH₂ CH₂ CH₂ CH₂ CH₂ CH₃"), "heptane = 0"],
  ["2,2,4-Trimethylpentane is highly branched and burns smoothly.", "2,2,4-Trimethylpentane bahut branched hai aur aaram se jalta hai.", mol("a:CH₃@0,1.4 b:C@1.3,1.4 c:CH₂@2.6,1.4 d:CH@3.9,1.4 e:CH₃@5.2,1.4 f:CH₃@1.3,0 g:CH₃@1.3,2.8 h:CH₃@3.9,0", "a-b b-c c-d d-e b-f b-g d-h"), "isooctane = 100"],
  ["More branching, higher octane number, less knocking.", "Zyada branching, zyada octane number, kam knocking.", apart("branched"), "better fuel"]]],
["hc-alkenes", "Addition of Br₂", [
  ["The alkene attacks Br₂ and a three-membered bromonium ion forms.", "Alkene Br₂ par hamla karta hai aur teen member wala bromonium ion banta hai.", mol("a:CH₂@0.4,2 b:CH₂@2.2,2 x:Br⁺@1.3,0.6", "a-b a-x b-x"), "bromonium ion"],
  ["Br⁻ can only come from the opposite face: anti addition.", "Br⁻ sirf ulti taraf se aa sakta hai: anti addition.", mol("a:CH₂@0.4,1.4 b:CH₂@2.2,1.4 x:Br⁺@1.3,0 y:Br⁻@3.4,2.8", "a-b a-x b-x"), "anti", [["y", "b"]]],
  ["On a metal surface both H atoms come from the same face: syn addition.", "Metal surface par dono H ek hi taraf se aate hain: syn addition.", mol("a:C@1,1 b:C@2.4,1 h:H@1,2.3 i:H@2.4,2.3 m:Ni@1.7,3.5", "a-b a-h b-i"), "H₂/Ni: syn"]]],
["hc-alkenes", "Markovnikov is really", [
  ["H⁺ adds first. It adds so that the more stable cation is left.", "Pehle H⁺ judta hai, is tarah ki zyada stable cation bache.", mol("a:CH₃@0,1.4 b:CMeH@1.4,1.4 c:CH@2.8,1.4 d:CH₂@4.2,1.4", "a-b b-c c=d"), "3-methylbut-1-ene + HBr"],
  ["A 2° cation forms next to a carbon with one H.", "Ek 2° cation banta hai, jiske bagal wale carbon par ek H hai.", mol("a:CH₃@0,1.4 b:CMeH@1.4,1.4 c:CH⁺@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "2° cation"],
  ["A hydride shift gives a 3° cation, and Br⁻ ends up there: 2-bromo-2-methylbutane.", "Hydride shift se 3° cation, aur Br⁻ wahin judta hai: 2-bromo-2-methylbutane.", mol("a:CH₃@0,1.4 b:CMeBr@1.4,1.4 c:CH₂@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "rearranged product"]]],
["hc-alkenes", "Ozonolysis in reverse", [
  ["Suppose ozonolysis gave ethanal and propanone.", "Maan lo ozonolysis se ethanal aur propanone mile.", mol("a:CH₃CH@0,1.4 o:O@1.5,1.4 p:O@3,1.4 b:CMe₂@4.5,1.4", "a=o p=b"), "two C=O"],
  ["Remove both oxygen atoms.", "Dono oxygen hata do.", apart("CH₃CH CMe₂", 2), "remove O"],
  ["Join the two carbons with a double bond: 2-methylbut-2-ene.", "Dono carbon ko double bond se jodo: 2-methylbut-2-ene.", row("CH₃CH CMe₂", "=", 1.4, "a", 0, 1.8), "2-methylbut-2-ene"]]],
["hc-alkynes", "Acidity test order", [
  ["An acid is stronger when its anion holds the electron pair more comfortably.", "Acid tab strong jab uska anion electron pair aaram se sambhale.", apart("OH⁻ OR⁻"), "water > alcohol"],
  ["A terminal alkyne's carbon is sp: half s character holds the pair close.", "Terminal alkyne ka carbon sp hai: aadha s character pair ko paas rakhta hai.", row("RC C⁻", "#"), "alkyne > ammonia"],
  ["Then come NH₃, then alkene (sp²), then alkane (sp³).", "Phir NH₃, phir alkene (sp²), phir alkane (sp³).", apart("NH₃ sp² sp³"), "H₂O > ROH > HC≡CH > NH₃ > alkene > alkane"]]],
["hc-alkynes", "Acetylide ions", [
  ["NaNH₂ removes the end H and leaves a negative carbon.", "NaNH₂ sire ka H nikalta hai aur negative carbon chhodta hai.", row("CH₃ C C⁻", "-#"), "CH₃C≡C⁻"],
  ["That carbon attacks a 1° halide from the back.", "Woh carbon 1° halide par peeche se hamla karta hai.", apart("C⁻ CH₃CH₂ Br", 1.8), "SN2", [["p0", "p1"]]],
  ["A new C–C bond: the chain is longer by two carbons.", "Naya C–C bond: chain do carbon lambi.", row("CH₃ C C CH₂ CH₃", "-#"), "pent-2-yne"]]],
["hc-alkynes", "Alkynes add electrophiles", [
  ["Adding H⁺ to an alkyne puts the positive charge on a double-bonded carbon.", "Alkyne par H⁺ jodne se positive charge double bond wale carbon par aata hai.", row("CH₂ C⁺ CH₃", "="), "vinyl cation"],
  ["That carbon is sp and holds the charge badly.", "Woh carbon sp hai aur charge theek se nahi sambhalta.", row("CH₂ C⁺ CH₃", "="), "poorly stabilised"],
  ["A harder step means a slower reaction than for an alkene.", "Mushkil step matlab alkene se dheemi reaction.", row("CH₃ C⁺H CH₃"), "alkyl cation is easier"]]],
["hc-benzene", "Resonance energy", [
  ["One C=C in cyclohexene releases about 120 kJ/mol on hydrogenation.", "Cyclohexene ke ek C=C par hydrogenation se lagbhag 120 kJ/mol nikalta hai.", apart("C₆H₁₀"), "−120"],
  ["Three separate double bonds should release about 360.", "Teen alag double bond se lagbhag 360 nikalna chahiye.", apart("expected"), "−360"],
  ["Benzene releases only about 208. It was about 150 kJ/mol more stable than expected.", "Benzene se sirf lagbhag 208 nikalta hai. Woh ummeed se lagbhag 150 kJ/mol zyada stable tha.", apart("C₆H₆"), "360 − 208 ≈ 150"]]],
["hc-benzene", "Cyclopentadienyl anion", [
  ["Aromatic needs a flat ring, all atoms with a p orbital, and 4n + 2 π electrons.", "Aromatic ke liye flat ring, har atom par p orbital, aur 4n + 2 π electron.", apart("4n+2"), "n = 1 → 6"],
  ["C₅H₅⁻: two double bonds give 4, the lone pair gives 2. Total 6.", "C₅H₅⁻: do double bond se 4, lone pair se 2. Total 6.", apart("C₅H₅⁻"), "6 π: aromatic"],
  ["C₇H₇⁺: three double bonds give 6, the positive carbon adds none. Total 6.", "C₇H₇⁺: teen double bond se 6, positive carbon se kuch nahi. Total 6.", apart("C₇H₇⁺"), "6 π: aromatic"]]],
["hc-benzene", "Friedel-Crafts alkylation", [
  ["With 1-chloropropane the 1° cation shifts to 2°, so mostly isopropylbenzene forms.", "1-chloropropane se 1° cation 2° ban jata hai, isliye zyadatar isopropylbenzene.", arom("CHMe₂"), "rearranged"],
  ["The alkyl ring is more reactive than benzene, so it can be alkylated again.", "Alkyl wali ring benzene se zyada reactive, isliye dobara alkylate ho sakti hai.", arom("R", "", "R"), "poly-substitution"],
  ["Acylation gives one product that cannot rearrange; Clemmensen then gives the straight chain.", "Acylation se ek hi product, rearrange nahi hota; phir Clemmensen se seedhi chain.", arom("COC₂H₅"), "then Zn–Hg/HCl → propylbenzene"]]],
["hc-benzene", "With two groups", [
  ["p-Methylphenol has two directors: OH and CH₃.", "p-Methylphenol mein do director: OH aur CH₃.", arom("OH", "", "CH₃"), "who decides?"],
  ["OH is a far stronger activator than CH₃.", "OH, CH₃ se bahut strong activator hai.", arom("OH", "", "CH₃"), "OH > CH₃"],
  ["The new group goes ortho to OH.", "Naya group OH ke ortho jata hai.", arom("OH", "E", "CH₃"), "ortho to OH"]]],
["rx-basics", "Dipole moment", [
  ["Dipole moment = charge separated × distance between the charges.", "Dipole moment = alag hua charge × charges ke beech doori.", row("δ⁺C Xδ⁻"), "μ = q × d"],
  ["C–F pulls more charge, but the bond is very short.", "C–F zyada charge kheenchta hai, par bond bahut chhota.", row("CH₃ F"), "big q, small d"],
  ["The longer C–Cl bond wins slightly: CH₃Cl > CH₃F.", "Lamba C–Cl bond thoda jeet jata hai: CH₃Cl > CH₃F.", row("CH₃ Cl"), "CH₃Cl > CH₃F"]]],
["rx-basics", "Among isomeric halides", [
  ["A straight chain has a large surface to touch its neighbours: highest boiling.", "Seedhi chain ka surface bada, padosi se zyada sampark: boiling point sabse zyada.", row("CH₃ CH₂ CH₂ CH₂ Br"), "highest b.p."],
  ["A branched, ball-like molecule touches less: boils lowest.", "Branched, gend jaisa molecule kam chhoota hai: sabse jaldi ubalta hai.", mol("c:C@1.3,1.4 a:CH₃@0,1.4 b:CH₃@1.3,0 d:CH₃@1.3,2.8 x:Br@2.6,1.4", "c-a c-b c-d c-x"), "lowest b.p."],
  ["But its neat shape packs well in a crystal, so it often melts highest.", "Par uska gol aakar crystal mein achhe se bhar jata hai, isliye melting point aksar zyada.", apart("● ● ●"), "packs well"]]],
["rx-basics", "Iodoalkanes darken", [
  ["The C–I bond is long and weak.", "C–I bond lamba aur kamzor hai.", row("R I"), "weak C–I"],
  ["Light is enough to break it into radicals.", "Roshni hi use radical mein tod deti hai.", apart("R• I•"), "light"],
  ["Iodine atoms pair up to I₂, which is brown.", "Iodine atom jud kar I₂ banate hain, jo bhoora hai.", row("I I"), "I₂: brown"]]],
["rx-sn", "Neopentyl halides", [
  ["The Br of neopentyl bromide is on a 1° carbon.", "Neopentyl bromide ka Br 1° carbon par hai.", mol("a:CH₂@2.6,1.4 x:Br@3.9,1.4 c:C@1.3,1.4 m:Me@0,1.4 n:Me@1.3,0 o:Me@1.3,2.8", "a-x a-c c-m c-n c-o"), "1° carbon"],
  ["But the next carbon carries three methyl groups, right behind.", "Par bagal ke carbon par teen methyl hain, theek peeche.", mol("a:CH₂@2.6,1.4 x:Br@3.9,1.4 c:C@1.3,1.4 m:Me@0,1.4 n:Me@1.3,0 o:Me@1.3,2.8", "a-x a-c c-m c-n c-o"), "back side blocked"],
  ["The nucleophile cannot reach, so SN2 is extremely slow.", "Nucleophile pahunch nahi pata, isliye SN2 bahut dheema.", apart("Nu⁻ ✗"), "very slow SN2"]]],
["rx-sn", "Polar aprotic", [
  ["In water or alcohol, H-bonds wrap the anion in a coat of solvent.", "Paani ya alcohol mein H-bond anion ko solvent ka coat pehna dete hain.", apart("H₂O Nu⁻ H₂O"), "caged"],
  ["DMSO and acetone have no O–H. They hold the cation, not the anion.", "DMSO aur acetone mein O–H nahi. Woh cation ko pakadte hain, anion ko nahi.", apart("DMSO Na⁺"), "cation held"],
  ["The bare nucleophile attacks much faster.", "Nanga nucleophile bahut tez hamla karta hai.", apart("Nu⁻ R X"), "faster SN2", [["p0", "p1"]]]]],
["rx-sn", "Inversion does not", [
  ["SN2 turns the three other groups inside out, like an umbrella.", "SN2 baaki teen group ko chhatri ki tarah palat deta hai.", apart("Nu⁻ C Br"), "inversion of shape", [["p0", "p1"]]],
  ["R or S is decided by ranking the four groups, not by the shape change alone.", "R ya S chaaron group ki priority se tay hota hai, sirf aakar badalne se nahi.", apart("1 2 3 4"), "CIP priority"],
  ["If the new group ranks differently from the one that left, the letter may stay the same.", "Agar naye group ki priority nikle hue se alag ho, to akshar wahi reh sakta hai.", apart("R → R?"), "check, do not assume"]]],
["rx-elim", "A bulky base", [
  ["2-Bromo-2-methylbutane has β hydrogens inside the chain and on a methyl group.", "2-Bromo-2-methylbutane mein β-H chain ke andar bhi hain aur methyl par bhi.", mol("a:CH₃@0,1.4 b:CH₂@1.3,1.4 c:CMeBr@2.8,1.4 d:CH₃@4.3,1.4", "a-b b-c c-d"), "two choices"],
  ["A small base takes the inner H: the more substituted alkene (Saytzeff).", "Chhota base andar ka H leta hai: zyada substituted alkene (Saytzeff).", mol("a:CH₃@0,1.4 b:CH@1.3,1.4 c:CMe@2.6,1.4 d:CH₃@3.9,1.4", "a-b b=c c-d"), "2-methylbut-2-ene"],
  ["t-BuO⁻ is too big to reach inside, so it takes an outer H: the Hofmann alkene.", "t-BuO⁻ itna bada ki andar nahi pahunchta, bahar ka H leta hai: Hofmann alkene.", mol("a:CH₃@0,1.4 b:CH₂@1.3,1.4 c:CMe@2.6,1.4 d:CH₂@3.9,1.4", "a-b b-c c=d"), "2-methylbut-1-ene"]]],
["rx-elim", "E2 needs", [
  ["E2 happens in one step: the C–H and C–X bonds break together.", "E2 ek hi step mein: C–H aur C–X bond saath tootte hain.", mol("h:H@0,0.4 a:C@1,1.4 b:C@2.4,1.4 x:Br@3.4,2.4", "h-a a-b b-x"), "one step"],
  ["The H and the leaving group must point in opposite directions: anti.", "H aur leaving group ulti disha mein hone chahiye: anti.", mol("h:H@0,0.4 a:C@1,1.4 b:C@2.4,1.4 x:Br@3.4,2.4", "h-a a-b b-x"), "anti-periplanar"],
  ["Then the electrons slide straight into the new π bond.", "Tab electron seedhe naye π bond mein khisakte hain.", row("C C", "="), "alkene"]]],
["rx-elim", "Higher temperature", [
  ["Substitution and elimination compete in the same flask.", "Substitution aur elimination ek hi flask mein muqabla karte hain.", apart("RX OH⁻"), "two paths"],
  ["Elimination makes more particles: alkene, water and halide ion.", "Elimination se zyada particle bante hain: alkene, paani aur halide ion.", apart("alkene H₂O X⁻"), "more disorder"],
  ["Heat rewards that, so a hot reaction gives more alkene.", "Garmi isko fayda deti hai, isliye garam reaction mein zyada alkene.", row("C C", "="), "heat → elimination"]]],
["rx-elim", "A Grignard cannot", [
  ["The carbon bonded to Mg is a very strong base.", "Mg se juda carbon bahut strong base hai.", row("Cδ⁻ MgX"), "R⁻ like"],
  ["Any O–H or N–H nearby gives it a proton and destroys it.", "Paas ka koi O–H ya N–H use proton dekar khatam kar deta hai.", apart("R⁻ H O", 1.4), "R–H forms", [["p0", "p1"]]],
  ["A C=O in the same molecule would be attacked too. Protect such groups or avoid them.", "Usi molecule ka C=O bhi attack ho jata. Aise group ko protect karo ya bachao.", apart("R⁻ C=O"), "self reaction"]]],
["rx-aryl", "With –NO₂ at o and p", [
  ["Chlorobenzene needs 623 K and high pressure to react with NaOH.", "Chlorobenzene ko NaOH se react karne ke liye 623 K aur high pressure chahiye.", arom("Cl"), "623 K, 300 atm"],
  ["A nitro group at ortho or para takes the negative charge of the intermediate.", "Ortho ya para ka nitro group intermediate ka negative charge sambhal leta hai.", arom("Cl", "", "NO₂"), "milder: 443 K"],
  ["With three nitro groups, warm water is enough.", "Teen nitro group ho to garam paani hi kaafi.", arom("Cl", "NO₂", "NO₂", "NO₂"), "2,4,6-trinitro → picric acid"]]],
["rx-aryl", "Benzyl chloride", [
  ["In chlorobenzene the Cl sits on a ring carbon, sp².", "Chlorobenzene mein Cl ring ke carbon par hai, sp².", arom("Cl"), "aryl halide"],
  ["In benzyl chloride a CH₂ stands between the ring and Cl: sp³.", "Benzyl chloride mein ring aur Cl ke beech CH₂ hai: sp³.", arom("CH₂Cl"), "not aryl"],
  ["Its cation is stabilised by the ring, so it substitutes easily.", "Iska cation ring se stable hota hai, isliye substitution aasani se.", arom("CH₂⁺"), "reactive"]]],
["rx-aryl", "The para product", [
  ["An ortho/para director offers two ortho places and one para place.", "Ortho/para director do ortho jagah aur ek para jagah deta hai.", arom("Cl"), "2 ortho, 1 para"],
  ["At ortho the new group is squeezed against the old one.", "Ortho par naya group purane se takrata hai.", arom("Cl", "E"), "crowded"],
  ["At para there is room, so para is usually the major product.", "Para par jagah hai, isliye aam taur par para major.", arom("Cl", "", "E"), "para major"]]],
["rx-poly", "Chloroform is stored", [
  ["In light and air chloroform slowly turns into phosgene, a poisonous gas.", "Roshni aur hawa mein chloroform dheere-dheere phosgene banata hai, ek zehreeli gas.", apart("CHCl₃ O₂"), "COCl₂ forms"],
  ["So it is kept in dark, full bottles with about 1% ethanol.", "Isliye gehre rang ki bhari botal mein lagbhag 1% ethanol ke saath rakhte hain.", apart("COCl₂ C₂H₅OH", 2), "add ethanol"],
  ["Ethanol changes phosgene into harmless diethyl carbonate.", "Ethanol phosgene ko bekhatar diethyl carbonate mein badal deta hai.", mol("c:C@1.5,1.4 o:O@1.5,0 a:OC₂H₅@0,2.2 b:OC₂H₅@3,2.2", "c=o c-a c-b"), "(C₂H₅O)₂CO"]]],
["rx-poly", "The ozone problem", [
  ["UV light breaks a Cl atom off a CFC high in the sky.", "UV light upar aasman mein CFC se Cl atom tod deti hai.", apart("CF₂Cl₂ UV"), "Cl• forms"],
  ["Cl• takes one oxygen from ozone.", "Cl• ozone se ek oxygen le leta hai.", apart("Cl• O₃"), "ClO• + O₂", [["p0", "p1"]]],
  ["ClO• meets an O atom and Cl• is free again to attack more ozone.", "ClO• ek O atom se milta hai aur Cl• phir azad, aur ozone todne ko.", apart("ClO• O"), "Cl• + O₂: chain"]]],
]);

// Step animations for the "Go deeper" points of alcohols, phenols and ethers. Format and loader: point-anim.js.
animatePoints([
["pehchaan", "An enol", [
  ["An enol has OH on a carbon of a double bond.", "Enol mein OH double bond wale carbon par hota hai.", mol("a:CH₂@0,1.4 b:CH@1.3,1.4 o:OH@2.6,1.4", "a=b b-o"), "enol"],
  ["The H moves from oxygen to the other carbon, and the double bond shifts to C=O.", "H oxygen se doosre carbon par jata hai, aur double bond C=O ban jata hai.", row("CH₃ CH O", "-="), "tautomerise"],
  ["C=O is much stronger, so almost everything stays as the carbonyl compound.", "C=O kaafi mazboot hai, isliye lagbhag sab carbonyl compound hi rehta hai.", row("CH₃ CH O", "-="), "ethanal"]]],
["pehchaan", "Alcohols and ethers", [
  ["Ethanol is C₂H₆O: oxygen holds one carbon group and one H.", "Ethanol C₂H₆O hai: oxygen par ek carbon group aur ek H.", row("CH₃ CH₂ OH"), "ethanol"],
  ["Methoxymethane is also C₂H₆O: oxygen sits between two carbons.", "Methoxymethane bhi C₂H₆O: oxygen do carbon ke beech.", row("CH₃ O CH₃"), "ether"],
  ["Same formula, different family: functional isomers. Only the alcohol gives H₂ with sodium.", "Same formula, alag parivar: functional isomer. Sodium se H₂ sirf alcohol deta hai.", apart("Na C₂H₅OH", 2), "Na test"]]],
["pehchaan", "Glycerol has", [
  ["Glycerol is a three-carbon chain with one OH on every carbon.", "Glycerol teen carbon ki chain hai, har carbon par ek OH.", mol("a:CH₂@0,1.4 b:CH@1.3,1.4 c:CH₂@2.6,1.4 x:OH@0,0 y:OH@1.3,0 z:OH@2.6,0", "a-b b-c a-x b-y c-z"), "propane-1,2,3-triol"],
  ["The two end carbons touch only one other carbon: 1°.", "Dono sire wale carbon sirf ek carbon se jude: 1°.", mol("a:1°@0,1.4 b:CH@1.3,1.4 c:1°@2.6,1.4 x:OH@0,0 y:OH@1.3,0 z:OH@2.6,0", "a-b b-c a-x b-y c-z"), "two 1° OH"],
  ["The middle carbon touches two: 2°.", "Beech wala do se juda: 2°.", mol("a:1°@0,1.4 b:2°@1.3,1.4 c:1°@2.6,1.4 x:OH@0,0 y:OH@1.3,0 z:OH@2.6,0", "a-b b-c a-x b-y c-z"), "one 2° OH"]]],
["banana", "Acid hydration can rearrange", [
  ["Acid adds H⁺ first, so a carbocation forms.", "Acid pehle H⁺ jodta hai, isliye carbocation banta hai.", mol("a:CH₃@0,1.4 b:CMeH@1.4,1.4 c:CH⁺@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "cation: may shift"],
  ["It can shift to a better cation, so OH lands in a different place.", "Woh behtar cation mein khisak sakta hai, to OH doosri jagah lagta hai.", mol("a:CH₃@0,1.4 b:CMeOH@1.4,1.4 c:CH₂@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "rearranged alcohol"],
  ["Hydroboration adds B and H together with no cation, so nothing moves.", "Hydroboration B aur H ek saath jodta hai, cation banta hi nahi, kuch nahi khisakta.", mol("a:CH₃@0,1.4 b:CMeH@1.4,1.4 c:CH₂@2.8,1.4 d:CH₂OH@4.4,1.4", "a-b b-c c-d"), "clean: anti-Markovnikov"]]],
["banana", "Grignard reagents add twice", [
  ["RMgX adds to the ester and the OR' group leaves, giving a ketone.", "RMgX ester par judta hai aur OR' group nikalta hai, ketone banta hai.", apart("RMgX CH₃COOC₂H₅", 2.4), "ketone first", [["p0", "p1"]]],
  ["The ketone is more reactive than the ester, so a second RMgX adds at once.", "Ketone ester se zyada reactive hai, isliye doosra RMgX turant judta hai.", apart("RMgX CH₃COR", 2.2), "second addition", [["p0", "p1"]]],
  ["Water gives a 3° alcohol with two identical R groups.", "Paani se 3° alcohol, jisme do ek jaise R group.", mol("c:C@1.3,1.4 a:CH₃@0,1.4 b:R@1.3,0 d:R@1.3,2.8 o:OH@2.6,1.4", "c-a c-b c-d c-o"), "3° alcohol"]]],
["banana", "NaBH₄ reduces", [
  ["NaBH₄ is a gentle source of H⁻. It reduces aldehydes and ketones.", "NaBH₄ H⁻ ka naram source hai. Aldehyde aur ketone reduce karta hai.", apart("H⁻ CHO"), "→ alcohol", [["p0", "p1"]]],
  ["Esters and acids are left untouched.", "Ester aur acid waise hi rehte hain.", apart("COOR COOH"), "NaBH₄: no change"],
  ["LiAlH₄ is much stronger and reduces all of them.", "LiAlH₄ kaafi strong hai, sabko reduce karta hai.", apart("LiAlH₄ COOH"), "all → alcohol"]]],
["banana", "To plan a Grignard", [
  ["Target: butan-2-ol. Find the carbon carrying OH.", "Target: butan-2-ol. OH wala carbon dhoondo.", mol("a:CH₃@0,1.4 b:CH@1.3,1.4 c:CH₂@2.6,1.4 d:CH₃@3.9,1.4 o:OH@1.3,0", "a-b b-c c-d b-o"), "target"],
  ["Cut one C–C bond next to it.", "Uske bagal ka ek C–C bond kaato.", mol("a:CH₃@0,1.4 b:CH@1.3,1.4 c:CH₂@3,1.4 d:CH₃@4.3,1.4 o:OH@1.3,0", "a-b c-d b-o"), "cut here"],
  ["The OH side was an aldehyde, the other side was RMgX: CH₃CHO + C₂H₅MgBr.", "OH wala hissa aldehyde tha, doosra RMgX: CH₃CHO + C₂H₅MgBr.", apart("CH₃CHO C₂H₅MgBr", 2.2), "then H₃O⁺"]]],
["acidity", "Compare acids by their anions", [
  ["Ethoxide keeps the whole negative charge on one oxygen.", "Ethoxide saara negative charge ek oxygen par rakhta hai.", row("C₂H₅ O⁻"), "weak acid"],
  ["Phenoxide shares it with the ring.", "Phenoxide use ring ke saath baant-ta hai.", arom("O⁻"), "stronger"],
  ["Carboxylate shares it equally between two oxygens: stronger still.", "Carboxylate do oxygen mein barabar baant-ta hai: aur strong.", mol("c:C@1.3,1.4 a:CH₃@0,1.4 o:O½⁻@2.6,0.6 p:O½⁻@2.6,2.2", "c-a c-o c-p"), "RCOOH > phenol > ROH"]]],
["acidity", "m-Nitrophenol", [
  ["In o- and p-nitrophenoxide, resonance carries the charge right onto the nitro group.", "o- aur p-nitrophenoxide mein resonance charge ko seedha nitro group tak le jata hai.", arom("O⁻", "", "NO₂"), "para: charge reaches"],
  ["At meta the charge never lands on the carbon holding NO₂.", "Meta par charge kabhi NO₂ wale carbon par nahi aata.", arom("O⁻", "", "", "NO₂"), "meta: does not"],
  ["Meta gets only the inductive pull, so it is the weakest of the three.", "Meta ko sirf inductive khinchav milta hai, isliye teeno mein sabse kamzor.", arom("OH", "", "", "NO₂"), "o, p > m"]]],
["acidity", "o-Nitrophenol boils lower", [
  ["In o-nitrophenol, OH and NO₂ are neighbours and make an H-bond inside the same molecule.", "o-Nitrophenol mein OH aur NO₂ padosi hain, usi molecule ke andar H-bond banta hai.", arom("OH", "NO₂"), "intramolecular"],
  ["So its molecules hardly hold each other: it evaporates easily, even in steam.", "Isliye uske molecule ek doosre ko mushkil se pakadte hain: aasani se udta hai, steam mein bhi.", apart("o o o"), "low b.p."],
  ["p-Nitrophenol H-bonds between molecules, a long chain that is harder to pull apart.", "p-Nitrophenol molecules ke beech H-bond banata hai, lambi chain jo todni mushkil.", apart("p···p···p", 3), "high b.p."]]],
["co", "Dehydration may rearrange", [
  ["Protonated alcohol loses water and a 2° cation forms.", "Protonated alcohol paani chhodta hai, 2° cation banta hai.", mol("a:CH₃@0,1.4 b:CMe₂@1.4,1.4 c:CH⁺@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "3,3-dimethylbutan-2-ol"],
  ["A methyl group shifts across and gives a 3° cation.", "Ek methyl group khisakta hai aur 3° cation banta hai.", mol("a:CH₃@0,1.4 b:C⁺Me@1.4,1.4 c:CHMe@2.8,1.4 d:CH₃@4.2,1.4", "a-b b-c c-d"), "methyl shift"],
  ["Losing H⁺ now gives the most substituted alkene: 2,3-dimethylbut-2-ene.", "Ab H⁺ nikalne se sabse substituted alkene: 2,3-dimethylbut-2-ene.", mol("a:CH₃@0,1.4 b:CMe@1.4,1.4 c:CMe@2.8,1.4 d:CH₃@4.2,1.4", "a-b b=c c-d"), "2,3-dimethylbut-2-ene"]]],
["co", "SOCl₂ is preferred", [
  ["An alcohol reacts with SOCl₂.", "Alcohol SOCl₂ se react karta hai.", apart("ROH SOCl₂"), "ROH + SOCl₂"],
  ["The by-products are SO₂ and HCl, both gases. They fly off.", "By-product SO₂ aur HCl, dono gas. Ud jate hain.", apart("SO₂↑ HCl↑"), "gases leave"],
  ["What stays is nearly pure alkyl chloride. PCl₅ would leave liquid POCl₃ to separate.", "Jo bacha woh lagbhag shuddh alkyl chloride. PCl₅ se POCl₃ liquid alag karna padta.", apart("RCl"), "pure RCl"]]],
["co", "Conc. HCl alone", [
  ["A 3° alcohol is protonated and loses water very easily.", "3° alcohol protonate hokar aasani se paani chhodta hai.", apart("(CH₃)₃COH H⁺", 2.4), "protonation"],
  ["The 3° cation is stable enough to form at room temperature.", "3° cation itna stable ki room temperature par ban jata hai.", apart("(CH₃)₃C⁺", 2), "stable cation"],
  ["Cl⁻ joins it. No ZnCl₂ or heating is needed.", "Cl⁻ jud jata hai. ZnCl₂ ya garmi ki zaroorat nahi.", apart("(CH₃)₃CCl", 2), "SN1"]]],
["phenol", "In Reimer-Tiemann", [
  ["Chloroform and base give :CCl₂, which attacks the phenoxide ring.", "Chloroform aur base se :CCl₂ banta hai jo phenoxide ring par hamla karta hai.", arom("O⁻"), ":CCl₂"],
  ["After hydrolysis the CHO group is mainly ortho.", "Hydrolysis ke baad CHO group mukhya roop se ortho.", arom("OH", "CHO"), "salicylaldehyde"],
  ["There the OH hydrogen bonds to the C=O inside the same molecule, which holds it comfortably.", "Wahan OH usi molecule ke C=O se H-bond banata hai, jo use aaram se thaamta hai.", arom("OH", "CHO"), "intramolecular H-bond"]]],
["phenol", "Phenol couples", [
  ["In mild alkali, phenol becomes phenoxide.", "Halke alkali mein phenol phenoxide ban jata hai.", arom("O⁻"), "pH about 9–10"],
  ["Phenoxide has a richer ring and attacks the weak electrophile ArN₂⁺ at para.", "Phenoxide ki ring ameer hai aur kamzor electrophile ArN₂⁺ par para se hamla karti hai.", arom("O⁻", "", "N₂Ar"), "coupling at para"],
  ["The product is an orange azo dye.", "Product narangi azo dye hai.", arom("OH", "", "N=NPh"), "p-hydroxyazobenzene"]]],
["phenol", "Phenol does not give", [
  ["The Lucas test needs the C–O bond to break and give a cation.", "Lucas test mein C–O bond toot kar cation banna chahiye.", row("R OH"), "alcohol: R⁺ forms"],
  ["In phenol the oxygen lone pair is shared with the ring, so C–O has some double bond character.", "Phenol mein oxygen ka lone pair ring ke saath baant-ta hai, C–O thoda double bond jaisa.", arom("OH"), "strong C–O"],
  ["It does not break, so no cloudiness appears.", "Woh toot-ta nahi, isliye dhundhlapan nahi aata.", arom("OH"), "no turbidity"]]],
["ether", "Ethers are good solvents", [
  ["A Grignard reagent has Mg that is short of electrons.", "Grignard reagent ke Mg ko electron ki kami hai.", row("R Mg X"), "RMgX"],
  ["Ether oxygen shares its lone pairs with Mg from two sides.", "Ether ki oxygen dono taraf se Mg ko lone pair deti hai.", mol("m:Mg@1.5,1.4 r:R@0,1.4 x:X@3,1.4 a:OEt₂@1.5,0 b:OEt₂@1.5,2.8", "r-m m-x m-a m-b"), "stabilised"],
  ["Ether has no O–H, so it does not destroy the reagent.", "Ether mein O–H nahi, isliye reagent ko khatam nahi karta.", row("C₂H₅ O C₂H₅"), "no acidic H"]]],
["ether", "Old ether can explode", [
  ["In air and light, ether slowly takes up oxygen and forms a peroxide.", "Hawa aur roshni mein ether dheere-dheere oxygen lekar peroxide banata hai.", mol("a:CH₃CH@0,1.4 o:O@1.6,1.4 b:C₂H₅@3,1.4 p:OOH@0,0", "a-o o-b a-p"), "ether hydroperoxide"],
  ["Peroxides boil higher than ether, so they collect in the last drops and can explode.", "Peroxide ether se zyada temperature par ubalta hai, aakhri boondon mein jama hokar phat sakta hai.", apart("residue !"), "do not distil dry"],
  ["Test first with KI: peroxide releases brown iodine.", "Pehle KI se jaancho: peroxide bhoora iodine chhodta hai.", apart("KI I₂"), "I₂ = peroxide present"]]],
["ether", "With a 3° alkyl", [
  ["tert-Butyl methyl ether is first protonated.", "tert-Butyl methyl ether pehle protonate hota hai.", mol("m:CH₃@0,1.4 o:O⁺H@1.3,1.4 c:CMe₃@2.8,1.4", "m-o o-c"), "+ H⁺"],
  ["It breaks to give the stable 3° cation and methanol.", "Toot kar stable 3° cation aur methanol deta hai.", apart("CH₃OH Me₃C⁺", 2), "SN1"],
  ["I⁻ joins the cation: the 3° group gets the halide.", "I⁻ cation se judta hai: halide 3° group ko milta hai.", apart("CH₃OH Me₃CI", 2), "(CH₃)₃CI + CH₃OH"]]],
]);

// Step animations for the "Go deeper" points of carbonyls, amines and biomolecules. Format and loader: point-anim.js.
animatePoints([
["co-basics", "Resonance in C=O", [
  ["In C=O, oxygen pulls the π electrons strongly.", "C=O mein oxygen π electron zor se kheenchti hai.", row("C O", "="), "C=O"],
  ["A second form has C⁺ and O⁻, and it contributes to the real molecule.", "Doosra form C⁺ aur O⁻ wala hai, jo asli molecule mein hissa deta hai.", row("C⁺ O⁻"), "charge separation"],
  ["So the carbonyl dipole is much larger than that of the C–O bonds in an ether.", "Isliye carbonyl ka dipole ether ke C–O bond se kaafi bada.", row("R O R"), "C=O > C–O–C"]]],
["co-basics", "DIBAL-H", [
  ["At low temperature DIBAL-H gives one H⁻ to the ester.", "Low temperature par DIBAL-H ester ko ek hi H⁻ deta hai.", apart("H⁻ RCOOR'", 2), "−78 °C", [["p0", "p1"]]],
  ["The intermediate stays locked to aluminium and does not fall apart yet.", "Intermediate aluminium se bandha rehta hai, abhi toot-ta nahi.", mol("c:CHR@1.3,1.4 o:OAl@0,0.4 p:OR'@2.6,0.4", "c-o c-p"), "held"],
  ["Water then releases the aldehyde, with no reducing agent left to go further.", "Phir paani aldehyde chhodta hai, aage reduce karne wala kuch bacha nahi.", row("R CHO"), "aldehyde"]]],
["co-basics", "Dialkylcadmium", [
  ["Start with an acyl chloride and an organometallic reagent.", "Acyl chloride aur organometallic reagent se shuru karo.", apart("RCOCl R'₂Cd", 2), "2RCOCl + R'₂Cd"],
  ["R'₂Cd is mild: it attacks the very reactive acyl chloride.", "R'₂Cd naram hai: bahut reactive acyl chloride par hamla karta hai.", apart("R'⁻ RCOCl", 2), "→ ketone", [["p0", "p1"]]],
  ["It leaves the ketone alone. A Grignard would add again and give an alcohol.", "Ketone ko chhod deta hai. Grignard dobara judkar alcohol bana deta.", row("R CO R'"), "stops at ketone"]]],
["co-addition", "Electron-withdrawing groups", [
  ["The nucleophile looks for a positive carbonyl carbon.", "Nucleophile positive carbonyl carbon dhoondta hai.", arom("CHO"), "benzaldehyde"],
  ["–NO₂ pulls electrons away, so that carbon becomes more positive: faster.", "–NO₂ electron kheenchta hai, carbon aur positive: tez.", arom("CHO", "", "NO₂"), "p-nitro: fastest"],
  ["–CH₃ pushes electrons in: slower.", "–CH₃ electron deta hai: dheema.", arom("CHO", "", "CH₃"), "NO₂ > H > CH₃"]]],
["co-addition", "Imine formation", [
  ["A little acid protonates C=O and makes the carbon easier to attack.", "Thoda acid C=O ko protonate karke carbon par hamla aasan karta hai.", apart("C=O⁺H"), "acid activates"],
  ["Too much acid turns the amine into RNH₃⁺, which has no lone pair to attack with.", "Zyada acid amine ko RNH₃⁺ bana deta hai, jiske paas hamla karne ko lone pair nahi.", apart("RNH₃⁺ ✗"), "amine used up"],
  ["So the middle, about pH 4–5, is fastest.", "Isliye beech ka, lagbhag pH 4–5, sabse tez.", apart("pH4–5"), "best of both"]]],
["co-addition", "Chloral forms", [
  ["Most aldehyde hydrates lose water again at once.", "Zyadatar aldehyde ke hydrate turant paani wapas chhod dete hain.", apart("RCH(OH)₂", 2), "unstable"],
  ["In chloral, CCl₃ pulls electrons hard, so C=O is uncomfortable and water adds readily.", "Chloral mein CCl₃ zor se kheenchta hai, C=O asahaj, paani aasani se judta hai.", row("CCl₃ CH O", "-="), "very electron poor C"],
  ["The hydrate stays: chloral hydrate can be isolated.", "Hydrate tika rehta hai: chloral hydrate alag kiya ja sakta hai.", mol("c:CH@1.3,1.4 a:CCl₃@0,1.4 o:OH@2.6,0.6 p:OH@2.6,2.2", "c-a c-o c-p"), "CCl₃CH(OH)₂"]]],
["co-redox", "α-Hydroxy ketones", [
  ["A ketone with OH on the next carbon.", "Ketone jiske bagal wale carbon par OH.", mol("a:R@0,1.4 b:C@1.3,1.4 o:O@1.3,0 c:CH₂OH@2.8,1.4", "a-b b=o b-c"), "α-hydroxy ketone"],
  ["In alkali it can shift H atoms and change through an enediol into an aldehyde.", "Alkali mein H khisak kar enediol ke raaste aldehyde ban sakta hai.", mol("a:R@0,1.4 b:CHOH@1.5,1.4 c:CHO@3,1.4", "a-b b-c"), "aldehyde form"],
  ["That aldehyde reduces Tollens and Fehling. This is why fructose tests positive.", "Woh aldehyde Tollens aur Fehling ko reduce karta hai. Isiliye fructose positive aata hai.", apart("Ag↓ Cu₂O↓", 2), "positive test"]]],
["co-redox", "Methanoic acid reduces", [
  ["Methanoic acid has an H directly on the C=O carbon, like an aldehyde.", "Methanoic acid mein C=O wale carbon par seedha H, aldehyde jaisa.", mol("c:C@1.3,1.4 h:H@0,1.4 o:O@1.3,0 p:OH@2.6,1.4", "c-h c=o c-p"), "H–COOH"],
  ["That part can be oxidised further, giving CO₂ and water.", "Woh hissa aur oxidise ho sakta hai: CO₂ aur paani.", apart("CO₂ H₂O"), "oxidised"],
  ["Silver ion is reduced to a silver mirror. Ethanoic acid cannot do this.", "Silver ion silver mirror banta hai. Ethanoic acid yeh nahi kar sakta.", apart("Ag⁺ → Ag"), "silver mirror"]]],
["co-redox", "Iodoform is also given", [
  ["Butan-2-ol has the unit CH₃CH(OH)–.", "Butan-2-ol mein CH₃CH(OH)– hissa hai.", mol("a:CH₃@0,1.4 b:CH(OH)@1.5,1.4 c:C₂H₅@3,1.4", "a-b b-c"), "CH₃CH(OH)R"],
  ["I₂ in NaOH first oxidises it to a methyl ketone.", "NaOH mein I₂ pehle use methyl ketone mein oxidise karta hai.", row("CH₃ CO C₂H₅"), "oxidation"],
  ["The methyl ketone then gives yellow CHI₃.", "Phir methyl ketone peela CHI₃ deta hai.", apart("CHI₃↓ C₂H₅COO⁻", 2.4), "yellow precipitate"]]],
["co-aldol", "To read an aldol", [
  ["The product is a β-hydroxy aldehyde.", "Product β-hydroxy aldehyde hai.", mol("a:CH₃@0,1.4 b:CH(OH)@1.5,1.4 c:CH₂@3,1.4 d:CHO@4.3,1.4", "a-b b-c c-d"), "β α"],
  ["Cut the bond between the α and β carbons.", "α aur β carbon ke beech ka bond kaato.", mol("a:CH₃@0,1.4 b:CH(OH)@1.5,1.4 c:CH₂@3.4,1.4 d:CHO@4.7,1.4", "a-b c-d"), "cut Cα–Cβ"],
  ["The β part was the C=O, the α part gave the H: two molecules of ethanal.", "β wala hissa C=O tha, α wale ne H diya: ethanal ke do molecule.", apart("CH₃CHO CH₃CHO", 2.2), "starting materials"]]],
["co-aldol", "Cross aldol is useful", [
  ["Benzaldehyde has no α-H, so it can only be attacked.", "Benzaldehyde mein α-H nahi, isliye sirf hamla jhel sakta hai.", arom("CHO"), "no α-H"],
  ["Ethanal has α-H, so it supplies the enolate.", "Ethanal mein α-H hai, woh enolate deta hai.", apart("⁻CH₂CHO C₆H₅CHO", 2.4), "enolate attacks", [["p0", "p1"]]],
  ["One main product, and heating gives cinnamaldehyde.", "Ek mukhya product, garam karne par cinnamaldehyde.", arom("CH=CHCHO"), "Claisen–Schmidt"]]],
["co-aldol", "In crossed Cannizzaro", [
  ["Neither formaldehyde nor benzaldehyde has an α-H.", "Formaldehyde aur benzaldehyde dono mein α-H nahi.", apart("HCHO C₆H₅CHO", 2), "conc. NaOH"],
  ["OH⁻ adds fastest to formaldehyde, the least crowded one, which then gives away H⁻.", "OH⁻ sabse tez formaldehyde par judta hai, sabse khula, aur wahi H⁻ deta hai.", apart("HCHO OH⁻"), "H⁻ donor", [["p1", "p0"]]],
  ["So formaldehyde becomes formate and benzaldehyde becomes benzyl alcohol.", "To formaldehyde formate banta hai aur benzaldehyde benzyl alcohol.", apart("HCOO⁻ C₆H₅CH₂OH", 2.4), "formate + benzyl alcohol"]]],
["co-acids", "The closer an electron", [
  ["A Cl atom pulls electrons through the chain, helping the carboxylate ion.", "Cl atom chain se electron kheench kar carboxylate ion ki madad karta hai.", row("Cl CH₂ COO⁻"), "−I effect"],
  ["Right next to COOH the help is large.", "COOH ke theek bagal mein madad badi.", mol("a:CH₃@0,1.4 b:CH₂@1.3,1.4 c:CHCl@2.6,1.4 d:COOH@4,1.4", "a-b b-c c-d"), "2-chloro: strong"],
  ["The effect fades quickly with every extra bond.", "Har extra bond ke saath asar tezi se ghat-ta hai.", mol("a:CH₂Cl@0,1.4 b:CH₂@1.5,1.4 c:CH₂@2.8,1.4 d:COOH@4.1,1.4", "a-b b-c c-d"), "4-chloro: weak"]]],
["co-acids", "Carboxylic acids show doubled", [
  ["In benzene there is nothing for the acid to H-bond with except another acid.", "Benzene mein acid ko H-bond ke liye doosre acid ke siva koi nahi.", apart("RCOOH RCOOH", 2), "non-polar solvent"],
  ["Two molecules lock together with two H-bonds.", "Do molecule do H-bond se jud jate hain.", mol("a:R@0,1.4 b:C@1,1.4 o:O@2,0.5 p:OH@2,2.3 q:HO@3.6,0.5 s:O@3.6,2.3 c:C@4.6,1.4 d:R@5.6,1.4", "a-b b=o b-p c-q c=s c-d"), "dimer"],
  ["The solution counts one particle for two molecules, so the molar mass looks doubled.", "Solution do molecule ko ek particle ginta hai, isliye molar mass dugna dikhta hai.", apart("(RCOOH)₂", 2), "≈ 2 × M"]]],
["co-acids", "Both C–O bonds", [
  ["The acid has one C=O and one C–OH, of different lengths.", "Acid mein ek C=O aur ek C–OH, alag lambai.", mol("c:C@1.3,1.4 a:R@0,1.4 o:O@2.4,0.5 p:OH@2.4,2.3", "c-a c=o c-p"), "unequal"],
  ["After H⁺ leaves, the charge and the π bond can be drawn on either oxygen.", "H⁺ jane ke baad charge aur π bond kisi bhi oxygen par bana sakte hain.", mol("c:C@1.3,1.4 a:R@0,1.4 o:O⁻@2.4,0.5 p:O@2.4,2.3", "c-a c-o c=p"), "two equal forms"],
  ["The real ion is the average: two identical bonds.", "Asli ion dono ka ausat: do ek jaise bond.", mol("c:C@1.3,1.4 a:R@0,1.4 o:O½⁻@2.4,0.5 p:O½⁻@2.4,2.3", "c-a c-o c-p"), "equal C–O"]]],
["co-acidrxn", "In Fischer esterification", [
  ["Label the alcohol's oxygen with ¹⁸O and mix with the acid and H⁺.", "Alcohol ki oxygen par ¹⁸O ka nishan lagao, acid aur H⁺ milao.", apart("RCOOH R'¹⁸OH", 2.2), "isotope label"],
  ["The alcohol oxygen attacks the carbonyl carbon, and the acid's OH leaves as water.", "Alcohol ki oxygen carbonyl carbon par hamla karti hai, acid ka OH paani ban kar nikalta hai.", apart("¹⁸O C OH", 1.4), "C–OH of acid breaks", [["p0", "p1"]]],
  ["The label is found in the ester, not in the water.", "Nishan ester mein milta hai, paani mein nahi.", mol("c:C@1.3,1.4 a:R@0,1.4 o:O@1.3,0 p:¹⁸OR'@2.8,1.4", "c-a c=o c-p"), "water O from the acid"]]],
["co-acidrxn", "Reactivity of derivatives", [
  ["Acyl chloride: Cl pulls electrons and gives little back. Most reactive.", "Acyl chloride: Cl kheenchta hai, wapas kam deta hai. Sabse reactive.", row("R CO Cl"), "fastest"],
  ["Anhydride, then ester: oxygen gives back more electrons to the carbonyl carbon.", "Phir anhydride, phir ester: oxygen carbonyl carbon ko zyada electron lautati hai.", row("R CO OR'"), "middle"],
  ["Amide: nitrogen gives back the most. Least reactive.", "Amide: nitrogen sabse zyada lautata hai. Sabse kam reactive.", row("R CO NH₂"), "Cl > anhydride > ester > amide"]]],
["co-acidrxn", "β-Keto acids", [
  ["A β-keto acid has C=O two carbons away from –COOH.", "β-Keto acid mein C=O, –COOH se do carbon door.", mol("a:R@0,1.4 b:CO@1.3,1.4 c:CH₂@2.6,1.4 d:COOH@4,1.4", "a-b b-c c-d"), "β-keto acid"],
  ["A six-membered ring forms inside the molecule, and CO₂ breaks away on gentle heating.", "Molecule ke andar chhe member wala ring banta hai aur halki garmi par CO₂ nikalta hai.", apart("CO₂↑ enol", 2), "decarboxylation"],
  ["The enol turns into a ketone.", "Enol ketone ban jata hai.", row("R CO CH₃"), "methyl ketone"]]],
["am-basics", "Gabriel and Hoffmann", [
  ["Ammonia with alkyl halide keeps reacting: 1°, 2°, 3° and a salt.", "Ammonia alkyl halide se baar-baar react karta hai: 1°, 2°, 3° aur salt.", apart("1° 2° 3° 4°"), "mixture"],
  ["Gabriel: phthalimide can take only one alkyl group on N.", "Gabriel: phthalimide ke N par sirf ek alkyl lag sakta hai.", apart("N⁻ R X"), "only 1°", [["p0", "p1"]]],
  ["Hoffmann: the amide turns into a 1° amine only.", "Hoffmann: amide se sirf 1° amine banta hai.", row("R NH₂"), "pure 1° amine"]]],
["am-basics", "Track the carbon count", [
  ["Start with a nitrile: three carbons, one of them in CN.", "Nitrile se shuru: teen carbon, ek CN mein.", row("CH₃ CH₂ C N", "--#"), "3 C"],
  ["Reducing it keeps every carbon.", "Reduce karne par har carbon rehta hai.", row("CH₃ CH₂ CH₂ NH₂"), "3 C → propan-1-amine"],
  ["Hoffmann on propanamide removes the C=O carbon.", "Propanamide par Hoffmann C=O wala carbon hata deta hai.", row("CH₃ CH₂ NH₂"), "3 C → 2 C"]]],
["am-basics", "Amines invert", [
  ["An amine with three different groups and a lone pair looks chiral.", "Teen alag group aur lone pair wala amine chiral dikhta hai.", mol("n:N@1.5,1 a:R@0,2 b:R'@1.5,2.6 c:R\"@3,2", "n-a n-b n-c"), "pyramid"],
  ["The pyramid flips inside out, like an umbrella in wind.", "Pyramid ulat jata hai, jaise hawa mein chhatri.", mol("n:N@1.5,2 a:R@0,1 b:R'@1.5,0.4 c:R\"@3,1", "n-a n-b n-c"), "its mirror image"],
  ["It flips so fast that the two forms cannot be separated.", "Itni tez palat-ta hai ki dono form alag nahi kiye ja sakte.", apart("⇌ ⇌ ⇌"), "cannot resolve"]]],
["am-basicity", "Benzylamine is much stronger", [
  ["In aniline the lone pair of N is next to the ring and spreads into it.", "Aniline mein N ka lone pair ring ke bagal mein hai aur usme phail jata hai.", arom("NH₂"), "weak base"],
  ["In benzylamine a CH₂ separates N from the ring.", "Benzylamine mein CH₂ N ko ring se alag rakhta hai.", arom("CH₂NH₂"), "no resonance"],
  ["The lone pair stays on N, ready to take H⁺.", "Lone pair N par hi, H⁺ lene ko taiyar.", arom("CH₂NH₃⁺"), "strong base"]]],
["am-basicity", "p-Methoxyaniline", [
  ["Start with aniline for comparison.", "Tulna ke liye aniline.", arom("NH₂"), "reference"],
  ["–OCH₃ pushes electrons into the ring and towards N: more basic.", "–OCH₃ ring aur N ki taraf electron dhakelta hai: zyada basic.", arom("NH₂", "", "OCH₃"), "stronger"],
  ["–NO₂ pulls the lone pair out strongly: far less basic.", "–NO₂ lone pair ko zor se kheenchta hai: bahut kam basic.", arom("NH₂", "", "NO₂"), "much weaker"]]],
["am-basicity", "Amides are barely basic", [
  ["An amide has N next to C=O.", "Amide mein N, C=O ke bagal mein hai.", row("R CO NH₂"), "amide"],
  ["The N lone pair shifts towards oxygen.", "N ka lone pair oxygen ki taraf khisakta hai.", mol("a:R@0,1.4 c:C@1.3,1.4 o:O⁻@1.3,0 n:N⁺H₂@2.8,1.4", "a-c c-o c=n"), "resonance"],
  ["Little is left on N to catch a proton.", "Proton pakadne ko N par kam hi bachta hai.", row("R CO NH₂"), "very weak base"]]],
["am-tests", "Hinsberg separates", [
  ["Shake the mixture with benzenesulphonyl chloride and alkali. 1° and 2° react, 3° does not.", "Mixture ko benzenesulphonyl chloride aur alkali ke saath hilao. 1° aur 2° react karte hain, 3° nahi.", apart("1° 2° 3°"), "PhSO₂Cl, KOH"],
  ["Only the 1° product still has an H on N, so alkali dissolves it.", "Sirf 1° ke product mein N par H bachta hai, isliye alkali mein ghulta hai.", apart("PhSO₂N⁻R K⁺", 3), "1°: dissolves"],
  ["The 2° product stays solid, and the 3° amine can be distilled off.", "2° ka product thos rehta hai, aur 3° amine distil kar sakte hain.", apart("solid 3°", 2), "three separated"]]],
["am-tests", "Aromatic 1° amines", [
  ["Treat aniline with NaNO₂ and HCl at 0–5 °C: a diazonium salt.", "Aniline ko 0–5 °C par NaNO₂ aur HCl do: diazonium salt.", arom("N₂⁺Cl⁻"), "stable when cold"],
  ["Add alkaline β-naphthol: an orange-red dye appears.", "Alkaline β-naphthol milao: narangi-laal dye.", apart("ArN₂⁺ naphthol", 2.2), "coupling", [["p1", "p0"]]],
  ["An aliphatic diazonium salt breaks at once, giving N₂ and no dye.", "Aliphatic diazonium salt turant toot jata hai: N₂ nikalti hai, dye nahi.", apart("RN₂⁺ N₂↑", 2), "no dye"]]],
["am-tests", "To get p-nitroaniline", [
  ["Direct nitration protonates aniline and gives much meta product. So first acetylate.", "Seedha nitration aniline ko protonate karke kaafi meta deta hai. Isliye pehle acetylate.", arom("NHCOCH₃"), "step 1: (CH₃CO)₂O"],
  ["Nitrate the protected ring: mainly para.", "Protected ring ko nitrate karo: zyadatar para.", arom("NHCOCH₃", "", "NO₂"), "step 2: HNO₃/H₂SO₄"],
  ["Hydrolyse to free the NH₂ again.", "Hydrolyse karke NH₂ wapas lao.", arom("NH₂", "", "NO₂"), "step 3: p-nitroaniline"]]],
["am-diazo", "Diazonium salts are the gateway", [
  ["The diazonium group can leave as N₂, a very good leaving group.", "Diazonium group N₂ ban kar nikal sakta hai, bahut achha leaving group.", arom("N₂⁺"), "ArN₂⁺"],
  ["KI gives ArI. HBF₄ and heat give ArF.", "KI se ArI. HBF₄ aur garmi se ArF.", apart("ArI ArF"), "halides"],
  ["CuCN gives ArCN, warm water gives ArOH.", "CuCN se ArCN, garam paani se ArOH.", apart("ArCN ArOH"), "CN and OH"]]],
["am-diazo", "To remove –NH₂", [
  ["Aniline directs three bromine atoms to 2, 4 and 6.", "Aniline teen bromine 2, 4 aur 6 par bhejta hai.", arom("NH₂", "Br", "Br", "Br"), "2,4,6-tribromoaniline"],
  ["Diazotise the NH₂.", "NH₂ ko diazotise karo.", arom("N₂⁺", "Br", "Br", "Br"), "NaNO₂/HCl, cold"],
  ["H₃PO₂ replaces N₂⁺ with H: 1,3,5-tribromobenzene, which direct bromination cannot give.", "H₃PO₂ N₂⁺ ki jagah H lagata hai: 1,3,5-tribromobenzene, jo seedhe bromination se nahi banta.", arom("H", "Br", "Br", "Br"), "1,3,5-tribromobenzene"]]],
["am-diazo", "Coupling happens para", [
  ["The diazonium ion is a weak and bulky electrophile.", "Diazonium ion kamzor aur bada electrophile hai.", arom("OH"), "phenol + ArN₂⁺"],
  ["It takes the roomy para position.", "Woh khuli para jagah leta hai.", arom("OH", "", "N=NAr"), "para"],
  ["If para is already filled, it goes ortho.", "Para bhara ho to ortho jata hai.", arom("OH", "N=NAr", "CH₃"), "ortho"]]],
["bio-carbs", "Mutarotation", [
  ["α-Glucose in water slowly opens into the chain form.", "Paani mein α-glucose dheere-dheere khul kar chain banta hai.", apart("α chain", 2), "ring opens"],
  ["The chain can close again with the C1 OH on either side.", "Chain dobara band hoti hai, C1 ka OH kisi bhi taraf.", apart("chain β", 2), "closes as β"],
  ["The rotation of light changes until the mixture settles at +52.7°.", "Light ka rotation badalta hai jab tak mixture +52.7° par na tik jaye.", apart("α ⇌ β"), "+112° and +19° → +52.7°"]]],
["bio-carbs", "Glucose and mannose", [
  ["Glucose: look at the OH at C-2 and at C-4.", "Glucose: C-2 aur C-4 ke OH dekho.", row("C1 C2 C3 C4 C5 C6"), "glucose"],
  ["Flip only C-2 and you have mannose.", "Sirf C-2 palto, mannose.", row("C1 C2* C3 C4 C5 C6"), "mannose: C-2 epimer"],
  ["Flip only C-4 and you have galactose.", "Sirf C-4 palto, galactose.", row("C1 C2 C3 C4* C5 C6"), "galactose: C-4 epimer"]]],
["bio-carbs", "Starch and cellulose", [
  ["Both are long chains of glucose.", "Dono glucose ki lambi chain hain.", row("Glc Glc Glc Glc"), "same unit"],
  ["Starch uses α links: the chain coils, and our enzymes can cut it.", "Starch mein α link: chain kundli banati hai, hamare enzyme ise kaat sakte hain.", row("Glc α Glc α Glc"), "food"],
  ["Cellulose uses β links: straight chains bundle into fibres, and we cannot digest them.", "Cellulose mein β link: seedhi chain fibre banati hai, hum pacha nahi sakte.", row("Glc β Glc β Glc"), "wood, cotton"]]],
["bio-protein", "At its isoelectric point", [
  ["In acid the amino acid is positive and moves to the negative electrode.", "Acid mein amino acid positive, negative electrode ki taraf jata hai.", row("H₃N⁺ CHR COOH"), "low pH: +"],
  ["In base it is negative and moves to the positive electrode.", "Base mein negative, positive electrode ki taraf.", row("H₂N CHR COO⁻"), "high pH: −"],
  ["At one pH both charges balance: no net charge, so it does not move.", "Ek pH par dono charge barabar: net charge zero, isliye hilta nahi.", row("H₃N⁺ CHR COO⁻"), "pI: zwitter ion"]]],
["bio-protein", "A change in one amino acid", [
  ["Normal haemoglobin has glutamic acid at position 6 of its β chain.", "Normal haemoglobin ki β chain mein position 6 par glutamic acid.", row("Val Glu Lys"), "water loving"],
  ["In sickle cell it is replaced by valine, which avoids water.", "Sickle cell mein wahan valine, jo paani se bachta hai.", row("Val Val Lys"), "one change"],
  ["Molecules stick together and the red cell bends into a sickle shape.", "Molecule chipak jate hain aur laal cell hansiya jaisa mud jata hai.", apart("sickle"), "disease"]]],
["bio-protein", "n different amino acids", [
  ["Take three different amino acids: Gly, Ala, Val, each used once.", "Teen alag amino acid lo: Gly, Ala, Val, har ek ek baar.", apart("Gly Ala Val"), "n = 3"],
  ["The first place has 3 choices, the next 2, the last 1.", "Pehli jagah 3 option, agli 2, aakhri 1.", apart("3 × 2 × 1"), "3! = 6"],
  ["Six different tripeptides, because Gly–Ala is not the same as Ala–Gly.", "Chhe alag tripeptide, kyunki Gly–Ala aur Ala–Gly alag hain.", row("Gly Ala Val"), "direction matters"]]],
["bio-vitdna", "Chargaff", [
  ["In double stranded DNA every A faces a T.", "Double strand DNA mein har A ke saamne T.", row("A T"), "A = T"],
  ["Every G faces a C.", "Har G ke saamne C.", row("G C"), "G = C"],
  ["So purines equal pyrimidines. If A is 30%, then T is 30% and G and C are 20% each.", "To purine = pyrimidine. A 30% ho to T 30%, G aur C 20-20%.", apart("A30 T30 G20 C20"), "A + G = T + C"]]],
["bio-vitdna", "More G–C pairs", [
  ["A pairs with T by two H-bonds.", "A, T se do H-bond.", row("A T", "="), "2 H-bonds"],
  ["G pairs with C by three H-bonds.", "G, C se teen H-bond.", row("G C", "#"), "3 H-bonds"],
  ["More G–C means more heat is needed to separate the strands.", "Zyada G–C matlab strand alag karne ko zyada garmi.", apart("heat"), "higher melting temperature"]]],
["bio-vitdna", "Vitamin C is lost", [
  ["Vitamin C has many OH groups, so it dissolves in water.", "Vitamin C mein kai OH group, isliye paani mein ghulta hai.", apart("vit.C H₂O", 2), "water soluble"],
  ["Heat and air oxidise it.", "Garmi aur hawa use oxidise karti hain.", apart("vit.C O₂", 2), "destroyed"],
  ["Cut late, cook briefly and do not throw away the water.", "Der se kaato, kam pakao, paani mat phenko.", apart("fresh"), "keep more"]]],
]);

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

// Previous year questions: ISC Class 12 Chemistry, organic parts of the 2025 and 2024 papers.
// Question wording follows the paper; answers, explanations and animations are written for this book.
// Needs tr(), LESSONS, row(), apart(), arom() (pack.js).
// pyq(year, number, marks, topic, [question en, hi], [[answer en, hi]...], [[step en, hi, molecule, board, arrows?]...], [note en, hi]?)
const PYQ = [];
// Papers in the order of their chapters. Add new ones at the end, so existing chapter addresses stay the same.
// `year` in pyq() is the paper id here.
const PAPERS = [[2025, "ISC 2025"], [2024, "ISC 2024"], [2023, "ISC 2023"], ["2022s2", "ISC 2022 Semester 2"], ["2022s1", "ISC 2022 Semester 1"],
  [2020, "ISC 2020"], [2019, "ISC 2019"], [2018, "ISC 2018"],
  ["j23-25jan1", "JEE Main 2023, 25 January Shift 1"], ["j23-25jan2", "JEE Main 2023, 25 January Shift 2"], ["j23-29jan1", "JEE Main 2023, 29 January Shift 1"],
  ["j23-29jan2", "JEE Main 2023, 29 January Shift 2"], ["j23-30jan1", "JEE Main 2023, 30 January Shift 1"],
  ["j22-29jun1", "JEE Main 2022, 29 June Shift 1"], ["j22-29jun2", "JEE Main 2022, 29 June Shift 2"],
  ["j23-24jan1", "JEE Main 2023, 24 January Shift 1"], ["j23-24jan2", "JEE Main 2023, 24 January Shift 2"],
  ["j23-08apr1", "JEE Main 2023, 8 April Shift 1"], ["j23-08apr2", "JEE Main 2023, 8 April Shift 2"]];
const paperName = id => PAPERS.find(p => p[0] === id)[1];
// A multiple choice question (JEE): q = [en, hi], options as strings, right = 0..3, why = [[en, hi]...]
function mcqQ(paper, no, topic, q, opts, right, why, steps, note, optsHi) {
  const line = o => o.map((x, i) => `(${"abcd"[i]}) ${x}`).join(" "), hiOpts = optsHi || opts;
  pyq(paper, no, 4, topic, [`${q[0]}<br>${line(opts)}`, `${q[1]}<br>${line(hiOpts)}`],
    [[`(${"abcd"[right]}) ${opts[right]}`, `(${"abcd"[right]}) ${hiOpts[right]}`], ...why], steps, note);
}
function pyq(year, no, marks, topic, q, ans, steps, note) {
  const key = `pyq-${year}-${no.replace(/\W+/g, "")}`;
  const n = PYQ.filter(p => p.year === year).length + 1;   // shown to the student; `no` is the paper's own number
  PYQ.push({ key, year, no, n, marks, topic, q, ans, note });
  LESSONS[key] = { title: `${paperName(year)}, ${tr("Question", "Sawaal")} ${n}`, beats: steps.map(([en, hi, m, b, a]) => ({ t: tr(en, hi), m, b, a })) };
}

// ====================================================================== 2025
pyq(2025, "1(A)(iii)", 1, "co-redox",
  ["When acetaldehyde is treated with hydrazine and KOH in the high boiling solvent glycol, ______ is formed and the reaction is known as ______ reduction.",
   "Acetaldehyde ko hydrazine aur KOH ke saath high boiling solvent glycol mein garam karte hain, to ______ banta hai aur reaction ko ______ reduction kehte hain."],
  [["Ethane; Wolff–Kishner reduction.", "Ethane; Wolff–Kishner reduction."],
   ["CH₃CHO + NH₂NH₂ → CH₃CH=NNH₂ + H₂O, then KOH/glycol, heat → CH₃CH₃ + N₂", "CH₃CHO + NH₂NH₂ → CH₃CH=NNH₂ + H₂O, phir KOH/glycol, heat → CH₃CH₃ + N₂"]],
  [["Start with ethanal. The carbonyl carbon is joined to oxygen by a double bond.", "Ethanal se shuru karo. Carbonyl carbon par oxygen double bond se juda hai.", row("CH₃ CH O", "-="), "CH₃CHO"],
   ["Hydrazine attacks the carbonyl carbon. Water leaves and a hydrazone forms.", "Hydrazine carbonyl carbon par hamla karta hai. Paani nikalta hai aur hydrazone banta hai.", row("CH₃ CH N NH₂", "-=-"), "CH₃CH=N–NH₂ + H₂O"],
   ["KOH and heat remove the nitrogen as N₂ gas. The carbon is now CH₃: ethane.", "KOH aur heat se nitrogen N₂ gas ban kar nikal jati hai. Carbon ab CH₃ hai: ethane.", row("CH₃ CH₃"), "CH₃CH₃ + N₂↑"]]);

pyq(2025, "1(B)(i)", 1, "am-tests",
  ["Which one of the following can produce the foul smelling compound methyl isocyanide in presence of alcoholic KOH?<br>(a) Chloroform and aniline (b) Chloroform and methanol (c) Chloroform and dimethylamine (d) Chloroform and methylamine",
   "Alcoholic KOH ki maujoodgi mein kisse badboodar methyl isocyanide banta hai?<br>(a) Chloroform aur aniline (b) Chloroform aur methanol (c) Chloroform aur dimethylamine (d) Chloroform aur methylamine"],
  [["(d) Chloroform and methylamine.", "(d) Chloroform aur methylamine."],
   ["CH₃NH₂ + CHCl₃ + 3KOH → CH₃NC + 3KCl + 3H₂O (carbylamine reaction, primary amines only)", "CH₃NH₂ + CHCl₃ + 3KOH → CH₃NC + 3KCl + 3H₂O (carbylamine reaction, sirf primary amine)"],
   ["Aniline would give phenyl isocyanide, not methyl isocyanide.", "Aniline se phenyl isocyanide banta, methyl isocyanide nahi."]],
  [["KOH removes H⁺ and then Cl⁻ from chloroform. A very reactive carbene, :CCl₂, forms.", "KOH chloroform se H⁺ aur phir Cl⁻ nikalta hai. Bahut reactive carbene :CCl₂ banta hai.", apart("CHCl₃ KOH"), "CHCl₃ → :CCl₂"],
   ["The lone pair on the nitrogen of methylamine attacks the carbene carbon.", "Methylamine ke nitrogen ka lone pair carbene carbon par hamla karta hai.", apart("CH₃NH₂ CCl₂"), "CH₃NH₂ + :CCl₂", [["p0", "p1"]]],
   ["Two molecules of HCl are removed by the base. Methyl isocyanide is left.", "Base do HCl nikal deta hai. Methyl isocyanide bachta hai.", row("CH₃ N C", "-#"), "CH₃–N≡C"]]);

pyq(2025, "1(B)(iii)", 1, "acidity",
  ["Which one of the following alcohols is the strongest acid?<br>(a) Phenol (b) Methanol (c) Ethanol (d) t-Butyl alcohol",
   "Inmein sabse strong acid kaun hai?<br>(a) Phenol (b) Methanol (c) Ethanol (d) t-Butyl alcohol"],
  [["(a) Phenol.", "(a) Phenol."],
   ["After losing H⁺, the phenoxide ion spreads its negative charge into the ring. The alkoxide ions cannot.", "H⁺ dene ke baad phenoxide ion apna negative charge ring mein phaila deta hai. Alkoxide ion aisa nahi kar sakte."],
   ["Order: phenol > methanol > ethanol > t-butyl alcohol.", "Order: phenol > methanol > ethanol > t-butyl alcohol."]],
  [["Phenol has the OH group directly on the benzene ring.", "Phenol mein OH seedha benzene ring par hai.", arom("OH"), "C₆H₅OH"],
   ["It gives away H⁺. Oxygen now carries the negative charge.", "Yeh H⁺ deta hai. Ab negative charge oxygen par hai.", arom("O⁻"), "C₆H₅O⁻ + H⁺"],
   ["That charge moves into the ring by resonance, so the ion is stable. A stable ion means a stronger acid.", "Resonance se charge ring mein chala jata hai, isliye ion stable hai. Stable ion matlab strong acid.", arom("O", "", "δ−"), "charge ring mein / in the ring"],
   ["In an alkoxide the charge stays on oxygen, and alkyl groups push still more electrons onto it.", "Alkoxide mein charge oxygen par hi rehta hai, aur alkyl group aur electron dhakelte hain.", row("CH₃ CH₂ O⁻"), "C₂H₅O⁻"]]);

pyq(2025, "1(B)(iv)", 1, "bio-carbs",
  ["Which one of the following does NOT form a silver mirror on heating with Tollens' reagent?<br>(a) Glucose (b) Fructose (c) Sucrose (d) Lactose",
   "Tollens reagent ke saath garam karne par silver mirror kaun NAHI banata?<br>(a) Glucose (b) Fructose (c) Sucrose (d) Lactose"],
  [["(c) Sucrose.", "(c) Sucrose."],
   ["In sucrose the glycosidic bond joins C1 of glucose to C2 of fructose, so neither unit has a free aldehyde or ketone group.", "Sucrose mein glycosidic bond glucose ke C1 ko fructose ke C2 se jodta hai, isliye kisi mein free aldehyde ya ketone group nahi."],
   ["Fructose is a ketose, but in basic Tollens' reagent it changes into glucose and mannose, so it reduces.", "Fructose ketose hai, par basic Tollens mein glucose aur mannose mein badal jata hai, isliye reduce karta hai."]],
  [["A reducing sugar needs a free anomeric carbon that can open into an aldehyde.", "Reducing sugar ko free anomeric carbon chahiye jo khul kar aldehyde bane.", apart("Glucose –CHO"), "free –CHO → Ag"],
   ["In sucrose both anomeric carbons are tied up in the glycosidic bond.", "Sucrose mein dono anomeric carbon glycosidic bond mein bandhe hain.", row("Glucose O Fructose"), "C1–O–C2"],
   ["No free carbonyl group, so no silver mirror.", "Free carbonyl group nahi, isliye silver mirror nahi.", row("Glucose O Fructose"), "Sucrose: non-reducing"]]);

pyq(2025, "1(B)(vi)", 1, "hc-benzene",
  ["Assertion: Halogenation of benzene takes place in the presence of anhydrous FeCl₃.<br>Reason: Anhydrous FeCl₃ prepares a nucleophile to attack the benzene ring.<br>(a) Both true, Reason explains Assertion (b) Both true, Reason does not explain (c) Assertion true, Reason false (d) Both false",
   "Assertion: Benzene ka halogenation anhydrous FeCl₃ ki maujoodgi mein hota hai.<br>Reason: Anhydrous FeCl₃ benzene ring par hamla karne ke liye nucleophile banata hai.<br>(a) Dono sahi, Reason sahi wajah (b) Dono sahi, Reason wajah nahi (c) Assertion sahi, Reason galat (d) Dono galat"],
  [["(c) Assertion is true, Reason is false.", "(c) Assertion sahi, Reason galat."],
   ["FeCl₃ is a Lewis acid. It makes an electrophile, Cl⁺, not a nucleophile.", "FeCl₃ Lewis acid hai. Yeh electrophile Cl⁺ banata hai, nucleophile nahi."]],
  [["FeCl₃ pulls one chlorine away from Cl₂.", "FeCl₃ Cl₂ se ek chlorine kheench leta hai.", apart("Cl₂ FeCl₃"), "Cl₂ + FeCl₃ → Cl⁺ + FeCl₄⁻"],
   ["The electron rich benzene ring attacks Cl⁺, the electrophile.", "Electron se bhara benzene ring electrophile Cl⁺ par hamla karta hai.", apart("C₆H₆ Cl⁺"), "electrophile = Cl⁺", [["p0", "p1"]]],
   ["The ring loses H⁺ and becomes aromatic again.", "Ring H⁺ chhodti hai aur dobara aromatic ho jati hai.", arom("Cl"), "C₆H₅Cl + HCl"]]);

pyq(2025, "3", 2, "am-tests",
  ["An organic compound [A] has molecular formula C₇H₆O₂. [A] with SOCl₂ gives [B]. [B] heated with NH₃ gives [C]. [C] with Br₂/KOH gives [D]. [D] responds to the carbylamine test. Identify [A], [B], [C] and [D].",
   "Compound [A] ka formula C₇H₆O₂ hai. [A] SOCl₂ se [B] deta hai. [B] NH₃ ke saath garam karne par [C]. [C] Br₂/KOH se [D]. [D] carbylamine test deta hai. [A], [B], [C], [D] pehchano."],
  [["A = benzoic acid, C₆H₅COOH", "A = benzoic acid, C₆H₅COOH"], ["B = benzoyl chloride, C₆H₅COCl", "B = benzoyl chloride, C₆H₅COCl"],
   ["C = benzamide, C₆H₅CONH₂", "C = benzamide, C₆H₅CONH₂"], ["D = aniline, C₆H₅NH₂", "D = aniline, C₆H₅NH₂"]],
  [["C₇H₆O₂ that reacts with SOCl₂ is benzoic acid. This is A.", "C₇H₆O₂ jo SOCl₂ se react kare, benzoic acid hai. Yahi A.", arom("COOH"), "A: C₆H₅COOH"],
   ["SOCl₂ replaces OH by Cl. SO₂ and HCl leave as gases.", "SOCl₂ OH ki jagah Cl lagata hai. SO₂ aur HCl gas ban kar nikalte hain.", arom("COCl"), "B: C₆H₅COCl + SO₂ + HCl"],
   ["Ammonia replaces Cl by NH₂.", "Ammonia Cl ki jagah NH₂ lagata hai.", arom("CONH₂"), "C: C₆H₅CONH₂"],
   ["Br₂ and KOH: Hofmann bromamide reaction. The C=O carbon is lost, and NH₂ joins the ring directly.", "Br₂ aur KOH: Hofmann bromamide reaction. C=O wala carbon nikal jata hai aur NH₂ seedha ring se judta hai.", arom("NH₂"), "D: C₆H₅NH₂ (K₂CO₃ nikla / formed)"],
   ["D is a primary amine, so it gives the carbylamine test. The answer fits.", "D primary amine hai, isliye carbylamine test deta hai. Jawab sahi baithta hai.", arom("NH₂"), "primary amine ✓"]]);

pyq(2025, "5", 2, "rx-sn",
  ["[A], C₄H₉Br, with aqueous KOH reacts at a rate that depends only on [A]. Its structural isomer [B] reacts at a rate that depends on both [B] and KOH. Identify [A] and [B].",
   "[A], C₄H₉Br, aqueous KOH ke saath: rate sirf [A] par depend karta hai. Uske structural isomer [B] ka rate [B] aur KOH dono par. [A] aur [B] pehchano."],
  [["A = 2-bromo-2-methylpropane, (CH₃)₃CBr: SN1, rate = k[A]", "A = 2-bromo-2-methylpropane, (CH₃)₃CBr: SN1, rate = k[A]"],
   ["B = 1-bromobutane, CH₃CH₂CH₂CH₂Br: SN2, rate = k[B][OH⁻]", "B = 1-bromobutane, CH₃CH₂CH₂CH₂Br: SN2, rate = k[B][OH⁻]"]],
  [["Rate depends only on A: the slow step has only A in it. That is SN1.", "Rate sirf A par: dheeme step mein sirf A hai. Yeh SN1 hai.", apart("(CH₃)₃C Br"), "rate = k[A]"],
   ["First C–Br breaks by itself and a stable 3° carbocation forms.", "Pehle C–Br apne aap tootta hai aur stable 3° carbocation banta hai.", apart("(CH₃)₃C⁺ Br⁻"), "3° carbocation"],
   ["Then OH⁻ joins quickly.", "Phir OH⁻ jaldi se jud jata hai.", row("(CH₃)₃C OH"), "(CH₃)₃COH"],
   ["Rate depends on both: one step with both present. That is SN2, favoured by a primary halide.", "Rate dono par: ek hi step mein dono. Yeh SN2 hai, primary halide mein aasaan.", apart("HO⁻ C₃H₇CH₂ Br"), "rate = k[B][OH⁻]", [["p0", "p1"]]],
   ["OH⁻ enters from the back as Br⁻ leaves.", "OH⁻ peeche se aata hai aur Br⁻ nikalta hai.", apart("HOCH₂C₃H₇ Br⁻"), "CH₃CH₂CH₂CH₂OH"]]);

pyq(2025, "6", 2, "am-basics",
  ["Write a balanced equation for each: (i) Ethyl cyanide is reduced with LiAlH₄. (ii) Aniline is treated with bromine water.",
   "Balanced equation likho: (i) Ethyl cyanide ka LiAlH₄ se reduction. (ii) Aniline par bromine water."],
  [["(i) CH₃CH₂CN + 4[H] → CH₃CH₂CH₂NH₂ (propan-1-amine)", "(i) CH₃CH₂CN + 4[H] → CH₃CH₂CH₂NH₂ (propan-1-amine)"],
   ["(ii) C₆H₅NH₂ + 3Br₂(aq) → 2,4,6-tribromoaniline (white precipitate) + 3HBr", "(ii) C₆H₅NH₂ + 3Br₂(aq) → 2,4,6-tribromoaniline (safed precipitate) + 3HBr"]],
  [["(i) The nitrile has a carbon–nitrogen triple bond.", "(i) Nitrile mein carbon–nitrogen triple bond hai.", row("CH₃ CH₂ C N", "--#"), "CH₃CH₂C≡N"],
   ["LiAlH₄ adds four hydrogen atoms. Notice that the carbon chain keeps all three carbons.", "LiAlH₄ chaar hydrogen jodta hai. Dhyan do, teeno carbon bane rehte hain.", row("CH₃ CH₂ CH₂ NH₂"), "CH₃CH₂CH₂NH₂"],
   ["(ii) NH₂ pushes electrons into the ring, especially to the ortho and para positions.", "(ii) NH₂ ring mein electron dhakelta hai, khaaskar ortho aur para par.", arom("NH₂"), "C₆H₅NH₂"],
   ["No catalyst is needed. Three Br atoms enter at once.", "Catalyst ki zaroorat nahi. Teen Br ek saath ghus jate hain.", arom("NH₂", "Br", "Br", "Br"), "2,4,6-tribromoaniline ↓ + 3HBr"]]);

pyq(2025, "8", 2, "acidity",
  ["(i) Arrange in increasing order of acidic strength: CH₃CH₂OH, CF₃CH₂OH, CCl₃CH₂OH. (ii) Arrange in increasing order of boiling point: CH₃CH₂OH, HOCH₂CH₂OH, CH₃CH₂Cl.",
   "(i) Acidic strength ke badhte kram mein: CH₃CH₂OH, CF₃CH₂OH, CCl₃CH₂OH. (ii) Boiling point ke badhte kram mein: CH₃CH₂OH, HOCH₂CH₂OH, CH₃CH₂Cl."],
  [["(i) CH₃CH₂OH < CCl₃CH₂OH < CF₃CH₂OH (expected answer: F pulls electrons more strongly than Cl)", "(i) CH₃CH₂OH < CCl₃CH₂OH < CF₃CH₂OH (expected jawab: F, Cl se zyada electron kheenchta hai)"],
   ["(ii) CH₃CH₂Cl < CH₃CH₂OH < HOCH₂CH₂OH", "(ii) CH₃CH₂Cl < CH₃CH₂OH < HOCH₂CH₂OH"]],
  [["(i) Halogens pull electrons away, so the negative charge on oxygen is shared and the ion is more stable.", "(i) Halogen electron kheenchte hain, isliye oxygen ka negative charge bant jata hai aur ion stable hota hai.", row("CF₃ CH₂ O⁻"), "–I effect"],
   ["Ethanol has no such help, so it is the weakest of the three.", "Ethanol ko aisi madad nahi, isliye teeno mein sabse kamzor.", row("CH₃ CH₂ O⁻"), "+I effect"],
   ["(ii) Chloroethane has no hydrogen bonding: lowest boiling point, about 285 K.", "(ii) Chloroethane mein hydrogen bond nahi: sabse kam boiling point, lagbhag 285 K.", row("CH₃ CH₂ Cl"), "285 K"],
   ["Ethanol has one OH group and forms hydrogen bonds: about 351 K.", "Ethanol mein ek OH, hydrogen bond banta hai: lagbhag 351 K.", row("CH₃ CH₂ OH"), "351 K"],
   ["Ethylene glycol has two OH groups, so many more hydrogen bonds: about 470 K.", "Ethylene glycol mein do OH, isliye kaafi zyada hydrogen bond: lagbhag 470 K.", row("HO CH₂ CH₂ OH"), "470 K"]],
  ["Measured pKa values of CCl₃CH₂OH (about 12.2) and CF₃CH₂OH (about 12.4) are very close, with the chloro compound slightly more acidic. Examiners expect the electronegativity order shown above.",
   "CCl₃CH₂OH (lagbhag 12.2) aur CF₃CH₂OH (lagbhag 12.4) ke measured pKa bahut paas hain, aur chloro wala thoda zyada acidic hai. Exam mein upar wala electronegativity order hi expected hai."]);

pyq(2025, "9(i)", 2, "co-basics",
  ["Identify [A], [B], [C], [D]: CH₃COOH + PCl₅ → [A]; [A] + H₂, Pd/BaSO₄, boiling xylene → [B]; [B] + K₂Cr₂O₇/H₂SO₄ → [C]; [C] + Ca(OH)₂, heat → [D].",
   "[A], [B], [C], [D] pehchano: CH₃COOH + PCl₅ → [A]; [A] + H₂, Pd/BaSO₄, boiling xylene → [B]; [B] + K₂Cr₂O₇/H₂SO₄ → [C]; [C] + Ca(OH)₂, heat → [D]."],
  [["A = ethanoyl (acetyl) chloride, CH₃COCl", "A = ethanoyl (acetyl) chloride, CH₃COCl"], ["B = ethanal, CH₃CHO", "B = ethanal, CH₃CHO"],
   ["C = ethanoic acid, CH₃COOH", "C = ethanoic acid, CH₃COOH"], ["D = propanone, CH₃COCH₃ (through calcium ethanoate)", "D = propanone, CH₃COCH₃ (calcium ethanoate ke through)"]],
  [["Start: ethanoic acid.", "Shuru: ethanoic acid.", row("CH₃ CO OH"), "CH₃COOH"],
   ["PCl₅ puts Cl in place of OH.", "PCl₅ OH ki jagah Cl lagata hai.", row("CH₃ CO Cl"), "A: CH₃COCl"],
   ["Rosenmund reduction: the poisoned palladium catalyst stops at the aldehyde.", "Rosenmund reduction: poisoned palladium catalyst aldehyde par ruk jata hai.", row("CH₃ CH O", "-="), "B: CH₃CHO"],
   ["Acidified dichromate oxidises the aldehyde back to the acid.", "Acidified dichromate aldehyde ko wapas acid banata hai.", row("CH₃ CO OH"), "C: CH₃COOH"],
   ["With Ca(OH)₂ it forms calcium ethanoate. Heating that gives propanone and calcium carbonate.", "Ca(OH)₂ se calcium ethanoate banta hai. Use garam karne par propanone aur calcium carbonate.", row("CH₃ CO CH₃"), "D: CH₃COCH₃ + CaCO₃"]]);

pyq(2025, "9(ii) OR", 2, "co-acidrxn",
  ["Write equations to convert: (a) benzaldehyde to benzene (b) benzoic acid to benzaldehyde.",
   "Equation likho: (a) benzaldehyde se benzene (b) benzoic acid se benzaldehyde."],
  [["(a) C₆H₅CHO —[O]→ C₆H₅COOH —NaOH→ C₆H₅COONa —NaOH + CaO, heat→ C₆H₆ + Na₂CO₃", "(a) C₆H₅CHO —[O]→ C₆H₅COOH —NaOH→ C₆H₅COONa —NaOH + CaO, heat→ C₆H₆ + Na₂CO₃"],
   ["(b) C₆H₅COOH —SOCl₂ or PCl₅→ C₆H₅COCl —H₂, Pd/BaSO₄→ C₆H₅CHO", "(b) C₆H₅COOH —SOCl₂ ya PCl₅→ C₆H₅COCl —H₂, Pd/BaSO₄→ C₆H₅CHO"]],
  [["(a) Benzaldehyde is first oxidised to benzoic acid.", "(a) Pehle benzaldehyde ko oxidise karke benzoic acid.", arom("COOH"), "C₆H₅CHO + [O] → C₆H₅COOH"],
   ["NaOH turns the acid into its sodium salt.", "NaOH acid ko sodium salt banata hai.", arom("COONa"), "C₆H₅COONa"],
   ["Soda lime and heat remove the COONa group: decarboxylation.", "Soda lime aur heat COONa group hata dete hain: decarboxylation.", arom(""), "C₆H₆ + Na₂CO₃"],
   ["(b) Benzoic acid is converted into the acid chloride.", "(b) Benzoic acid ko acid chloride banao.", arom("COCl"), "C₆H₅COCl"],
   ["Rosenmund reduction gives the aldehyde and stops there.", "Rosenmund reduction aldehyde deta hai aur wahin rukta hai.", arom("CHO"), "C₆H₅CHO"]]);

pyq(2025, "11", 2, "co-redox",
  ["Write a chemical test to distinguish between: (i) ethanol and propan-1-al (ii) phenol and benzoic acid.",
   "Chemical test se pehchano: (i) ethanol aur propan-1-al (ii) phenol aur benzoic acid."],
  [["(i) Tollens' reagent, warm: propanal gives a silver mirror, ethanol does not.", "(i) Tollens reagent, garam: propanal silver mirror deta hai, ethanol nahi."],
   ["(ii) NaHCO₃ solution: benzoic acid gives brisk effervescence of CO₂, phenol does not.", "(ii) NaHCO₃ solution: benzoic acid se CO₂ ke tez bulbule, phenol se nahi."]],
  [["(i) Propanal has a CHO group that can be oxidised easily.", "(i) Propanal mein CHO group hai jo aasaani se oxidise hota hai.", row("CH₃ CH₂ CH O", "--="), "C₂H₅CHO"],
   ["It reduces Ag⁺ to silver metal, which coats the tube.", "Yeh Ag⁺ ko silver metal banata hai, jo tube par chadh jata hai.", row("CH₃ CH₂ COO⁻"), "C₂H₅COO⁻ + 2Ag↓"],
   ["(ii) Benzoic acid is stronger than carbonic acid, so it frees CO₂ from NaHCO₃.", "(ii) Benzoic acid carbonic acid se strong hai, isliye NaHCO₃ se CO₂ nikalta hai.", arom("COOH"), "C₆H₅COOH + NaHCO₃ → C₆H₅COONa + H₂O + CO₂↑"],
   ["Phenol is weaker than carbonic acid: no bubbles.", "Phenol carbonic acid se kamzor hai: koi bulbule nahi.", arom("OH"), "no reaction"]]);

pyq(2025, "12", 3, "am-tests",
  ["Identify [A], [B], [C]: (i) C₂H₅Br —KCN→ [A] —LiAlH₄→ [B] —HNO₂, 0–5 °C→ [C]. (ii) C₂H₅CONH₂ —Br₂/KOH→ [A] —CHCl₃ + KOH→ [B] —Na/C₂H₅OH→ [C].",
   "[A], [B], [C] pehchano: (i) C₂H₅Br —KCN→ [A] —LiAlH₄→ [B] —HNO₂, 0–5 °C→ [C]. (ii) C₂H₅CONH₂ —Br₂/KOH→ [A] —CHCl₃ + KOH→ [B] —Na/C₂H₅OH→ [C]."],
  [["(i) A = CH₃CH₂CN, B = CH₃CH₂CH₂NH₂, C = CH₃CH₂CH₂OH (+ N₂)", "(i) A = CH₃CH₂CN, B = CH₃CH₂CH₂NH₂, C = CH₃CH₂CH₂OH (+ N₂)"],
   ["(ii) A = C₂H₅NH₂, B = C₂H₅NC, C = C₂H₅NHCH₃ (N-methylethanamine)", "(ii) A = C₂H₅NH₂, B = C₂H₅NC, C = C₂H₅NHCH₃ (N-methylethanamine)"]],
  [["(i) CN⁻ replaces Br. The chain grows by one carbon.", "(i) CN⁻ Br ki jagah leta hai. Chain ek carbon badh jati hai.", row("CH₃ CH₂ C N", "--#"), "A: C₂H₅CN"],
   ["LiAlH₄ reduces the nitrile to a primary amine.", "LiAlH₄ nitrile ko primary amine banata hai.", row("CH₃ CH₂ CH₂ NH₂"), "B: C₃H₇NH₂"],
   ["Nitrous acid turns the amine into an unstable diazonium ion. N₂ leaves and OH takes its place.", "Nitrous acid amine ko unstable diazonium ion banata hai. N₂ nikalta hai aur OH aa jata hai.", row("CH₃ CH₂ CH₂ OH"), "C: C₃H₇OH + N₂↑"],
   ["(ii) Br₂/KOH on propanamide removes the C=O carbon: one carbon less.", "(ii) Propanamide par Br₂/KOH se C=O carbon nikal jata hai: ek carbon kam.", row("CH₃ CH₂ NH₂"), "A: C₂H₅NH₂"],
   ["Carbylamine reaction.", "Carbylamine reaction.", row("CH₃ CH₂ N C", "--#"), "B: C₂H₅NC"],
   ["Reducing an isocyanide gives a secondary amine: the end carbon becomes CH₃.", "Isocyanide ka reduction secondary amine deta hai: aakhri carbon CH₃ banta hai.", row("CH₃ CH₂ NH CH₃"), "C: C₂H₅NHCH₃"]],
  ["With a primary aliphatic amine and HNO₂, some rearranged alcohol and alkene also form. The school answer is propan-1-ol.", "Primary aliphatic amine aur HNO₂ se thoda rearranged alcohol aur alkene bhi banta hai. School ka jawab propan-1-ol hai."]);

pyq(2025, "14", 3, "ether",
  ["Write equations to illustrate: (i) Finkelstein reaction (ii) Williamson synthesis (iii) Reimer–Tiemann reaction.",
   "Equation likho: (i) Finkelstein reaction (ii) Williamson synthesis (iii) Reimer–Tiemann reaction."],
  [["(i) C₂H₅Cl + NaI —dry acetone→ C₂H₅I + NaCl↓", "(i) C₂H₅Cl + NaI —dry acetone→ C₂H₅I + NaCl↓"],
   ["(ii) C₂H₅ONa + CH₃I → C₂H₅OCH₃ + NaI", "(ii) C₂H₅ONa + CH₃I → C₂H₅OCH₃ + NaI"],
   ["(iii) C₆H₅OH + CHCl₃ + aqueous NaOH, 340 K, then H⁺ → salicylaldehyde (2-hydroxybenzaldehyde)", "(iii) C₆H₅OH + CHCl₃ + aqueous NaOH, 340 K, phir H⁺ → salicylaldehyde (2-hydroxybenzaldehyde)"]],
  [["(i) Finkelstein: iodide pushes chloride out. NaCl does not dissolve in acetone, so the reaction goes forward.", "(i) Finkelstein: iodide chloride ko bahar karta hai. NaCl acetone mein nahi ghulta, isliye reaction aage badhti hai.", apart("I⁻ C₂H₅ Cl"), "halogen exchange", [["p0", "p1"]]],
   ["Ethyl iodide forms.", "Ethyl iodide ban gaya.", apart("IC₂H₅ NaCl"), "C₂H₅I + NaCl↓"],
   ["(ii) Williamson: an alkoxide attacks an alkyl halide in SN2 fashion.", "(ii) Williamson: alkoxide alkyl halide par SN2 hamla karta hai.", apart("C₂H₅O⁻ CH₃ I"), "SN2", [["p0", "p1"]]],
   ["An ether forms. Use a primary or methyl halide.", "Ether banta hai. Primary ya methyl halide lo.", row("C₂H₅ O CH₃"), "C₂H₅OCH₃"],
   ["(iii) Reimer–Tiemann: dichlorocarbene attacks the phenoxide ring at the ortho position.", "(iii) Reimer–Tiemann: dichlorocarbene phenoxide ring ke ortho par hamla karta hai.", arom("O⁻", "CHCl₂"), "CHCl₃ + NaOH → :CCl₂"],
   ["Hydrolysis and then acid give CHO next to OH.", "Hydrolysis aur phir acid se OH ke bagal mein CHO.", arom("OH", "CHO"), "salicylaldehyde"]]);

pyq(2025, "17", 3, "bio-protein",
  ["(i) An amino acid exists in water as R–CH(NH₂)–COOH ⇌ R–CH(NH₃⁺)–COO⁻. The second structure is an example of ______. If R is replaced by hydrogen, the amino acid is ______. (ii) Janice's gums bleed. Which water soluble vitamin should she take? (iii) Which linkage holds two monosaccharide units in a disaccharide?",
   "(i) Amino acid paani mein R–CH(NH₂)–COOH ⇌ R–CH(NH₃⁺)–COO⁻ ke roop mein rehta hai. Doosra structure ______ ka example hai. Agar R ki jagah hydrogen ho to amino acid ______ hai. (ii) Janice ke masoodon se khoon aata hai. Kaunsa water soluble vitamin le? (iii) Disaccharide mein do monosaccharide kis linkage se jude hain?"],
  [["(i) Zwitter ion; glycine", "(i) Zwitter ion; glycine"], ["(ii) Vitamin C (its lack causes scurvy)", "(ii) Vitamin C (kami se scurvy)"], ["(iii) Glycosidic linkage", "(iii) Glycosidic linkage"]],
  [["(i) One molecule has an acid group and a basic group.", "(i) Ek hi molecule mein acid group aur basic group.", row("NH₂ CHR COOH"), "R–CH(NH₂)COOH"],
   ["H⁺ moves from COOH to NH₂. Both charges sit on the same molecule: a zwitter ion.", "H⁺ COOH se NH₂ par chala jata hai. Dono charge ek hi molecule par: zwitter ion.", row("NH₃⁺ CHR COO⁻"), "zwitter ion"],
   ["With R = H it is glycine.", "R = H ho to glycine.", row("NH₃⁺ CH₂ COO⁻"), "glycine"],
   ["(ii) Bleeding gums point to lack of vitamin C.", "(ii) Masoodon se khoon vitamin C ki kami batata hai.", apart("Vitamin C"), "ascorbic acid"],
   ["(iii) Two sugar rings are joined through one oxygen.", "(iii) Do sugar ring ek oxygen se judi hain.", row("Sugar O Sugar"), "glycosidic linkage"]]);

pyq(2025, "19", 5, "phenol",
  ["(i) How is picric acid prepared from phenol? (ii) Why is phenol less soluble in water than aliphatic alcohols? (iii) Write the equation for phenol from chlorobenzene. (iv) [A], C₄H₁₀O, gives the Lucas test within five minutes. On oxidation with K₂Cr₂O₇/H₂SO₄ it gives [B], which does not respond to Tollens' test. Identify [A] and [B]. (v) [B] with Zn/Hg and HCl gives [C]. Identify [C] and write the equation.",
   "(i) Phenol se picric acid kaise banta hai? (ii) Phenol aliphatic alcohol se kam ghulta kyun hai? (iii) Chlorobenzene se phenol ka equation. (iv) [A], C₄H₁₀O, paanch minute mein Lucas test deta hai. K₂Cr₂O₇/H₂SO₄ se oxidise hokar [B] banata hai jo Tollens test nahi deta. [A], [B] pehchano. (v) [B] Zn/Hg aur HCl se [C] deta hai. [C] aur equation likho."],
  [["(i) Phenol + conc. H₂SO₄ gives phenol-2,4-disulphonic acid; conc. HNO₃ then gives 2,4,6-trinitrophenol (picric acid).", "(i) Phenol + conc. H₂SO₄ se phenol-2,4-disulphonic acid; phir conc. HNO₃ se 2,4,6-trinitrophenol (picric acid)."],
   ["(ii) The large water-hating benzene ring outweighs the one OH group that can hydrogen bond.", "(ii) Bada paani-virodhi benzene ring, hydrogen bond banane wale ek OH group par bhaari padta hai."],
   ["(iii) C₆H₅Cl + 2NaOH —623 K, 300 atm→ C₆H₅ONa; then HCl → C₆H₅OH (Dow's process)", "(iii) C₆H₅Cl + 2NaOH —623 K, 300 atm→ C₆H₅ONa; phir HCl → C₆H₅OH (Dow process)"],
   ["(iv) A = butan-2-ol; B = butan-2-one", "(iv) A = butan-2-ol; B = butan-2-one"],
   ["(v) C = butane: CH₃COCH₂CH₃ + 4[H] —Zn/Hg, HCl→ CH₃CH₂CH₂CH₃ + H₂O (Clemmensen)", "(v) C = butane: CH₃COCH₂CH₃ + 4[H] —Zn/Hg, HCl→ CH₃CH₂CH₂CH₃ + H₂O (Clemmensen)"]],
  [["(i) Sulphonation first protects the ring from being destroyed by strong nitric acid.", "(i) Pehle sulphonation ring ko tez nitric acid se tootne se bachata hai.", arom("OH", "SO₃H", "SO₃H"), "phenol-2,4-disulphonic acid"],
   ["Nitric acid then puts NO₂ at positions 2, 4 and 6.", "Phir nitric acid 2, 4 aur 6 par NO₂ lagata hai.", arom("OH", "NO₂", "NO₂", "NO₂"), "picric acid"],
   ["(ii) Only the OH part likes water; the ring does not.", "(ii) Sirf OH wala hissa paani pasand karta hai, ring nahi.", arom("OH"), "bada ring / large ring"],
   ["(iii) Very hot NaOH under high pressure replaces Cl; acid then frees phenol.", "(iii) Bahut garam NaOH high pressure par Cl ko hatata hai; phir acid phenol deta hai.", arom("ONa"), "C₆H₅ONa + HCl → C₆H₅OH"],
   ["(iv) Lucas turbidity in about five minutes means a secondary alcohol.", "(iv) Paanch minute mein Lucas dhundhlapan matlab secondary alcohol.", row("CH₃ CHOH CH₂ CH₃"), "A: butan-2-ol"],
   ["A secondary alcohol oxidises to a ketone, which does not give Tollens' test.", "Secondary alcohol ketone banata hai, jo Tollens test nahi deta.", row("CH₃ CO CH₂ CH₃"), "B: butan-2-one"],
   ["(v) Clemmensen reduction turns C=O into CH₂.", "(v) Clemmensen reduction C=O ko CH₂ bana deta hai.", row("CH₃ CH₂ CH₂ CH₃"), "C: butane"]]);

// ====================================================================== 2024
pyq(2024, "1(A)(iii)", 1, "rx-poly",
  ["The addition of a small quantity of ethanol to chloroform prevents the formation of ______ and converts it into the harmless compound ______.",
   "Chloroform mein thoda ethanol milane se ______ banne se bachta hai, aur woh harmless compound ______ mein badal jata hai."],
  [["Phosgene; ethyl carbonate (diethyl carbonate).", "Phosgene; ethyl carbonate (diethyl carbonate)."],
   ["COCl₂ + 2C₂H₅OH → (C₂H₅O)₂CO + 2HCl", "COCl₂ + 2C₂H₅OH → (C₂H₅O)₂CO + 2HCl"]],
  [["In light and air, chloroform slowly oxidises.", "Roshni aur hawa mein chloroform dheere-dheere oxidise hota hai.", apart("CHCl₃ O₂"), "2CHCl₃ + O₂ → 2COCl₂ + 2HCl"],
   ["The product is phosgene, a very poisonous gas.", "Product phosgene hai, bahut zehreeli gas.", row("Cl CO Cl"), "COCl₂"],
   ["Ethanol changes it into diethyl carbonate, which is not harmful.", "Ethanol use diethyl carbonate mein badal deta hai, jo nuksaan nahi karta.", row("C₂H₅O CO OC₂H₅"), "(C₂H₅O)₂CO"]]);

pyq(2024, "1(A)(iv)", 1, "co",
  ["Dehydration of ethyl alcohol with conc. H₂SO₄ at 140 °C mainly yields ______ while at 170 °C the main product is ______.",
   "Ethyl alcohol ka conc. H₂SO₄ se dehydration 140 °C par mainly ______ deta hai, aur 170 °C par ______."],
  [["Diethyl ether at 140 °C; ethene at 170 °C.", "140 °C par diethyl ether; 170 °C par ethene."]],
  [["The acid first protonates the OH group, making it a good leaving group.", "Acid pehle OH par proton lagata hai, jisse woh achha leaving group banta hai.", row("CH₃ CH₂ OH₂⁺"), "C₂H₅OH₂⁺"],
   ["At 140 °C another ethanol molecule attacks. Two molecules join and give an ether.", "140 °C par doosra ethanol hamla karta hai. Do molecule judkar ether banate hain.", row("C₂H₅ O C₂H₅"), "C₂H₅OC₂H₅ + H₂O"],
   ["At 170 °C one molecule loses water by itself and a double bond forms.", "170 °C par ek hi molecule paani chhodta hai aur double bond banta hai.", row("CH₂ CH₂", "="), "CH₂=CH₂ + H₂O"]]);

pyq(2024, "1(B)(iv)", 1, "am-basics",
  ["Ethanamide with alcoholic sodium hydroxide and bromine gives:<br>(a) ethylamine (b) methylamine (c) propylamine (d) aniline",
   "Ethanamide alcoholic sodium hydroxide aur bromine se deta hai:<br>(a) ethylamine (b) methylamine (c) propylamine (d) aniline"],
  [["(b) Methylamine.", "(b) Methylamine."],
   ["CH₃CONH₂ + Br₂ + 4NaOH → CH₃NH₂ + Na₂CO₃ + 2NaBr + 2H₂O (Hofmann: one carbon less)", "CH₃CONH₂ + Br₂ + 4NaOH → CH₃NH₂ + Na₂CO₃ + 2NaBr + 2H₂O (Hofmann: ek carbon kam)"]],
  [["Ethanamide has two carbons.", "Ethanamide mein do carbon hain.", row("CH₃ CO NH₂"), "CH₃CONH₂"],
   ["Br replaces one H on nitrogen.", "Nitrogen ka ek H Br se badalta hai.", row("CH₃ CO NHBr"), "N-bromoamide"],
   ["The methyl group moves from carbon to nitrogen, giving an isocyanate.", "Methyl group carbon se nitrogen par chala jata hai, isocyanate banta hai.", row("CH₃ N C O", "-=="), "CH₃–N=C=O"],
   ["Alkali removes the C=O part as carbonate. One carbon is left.", "Alkali C=O hisse ko carbonate bana kar nikal deta hai. Ek carbon bachta hai.", row("CH₃ NH₂"), "CH₃NH₂"]]);

pyq(2024, "1(B)(vii)", 1, "am-basics",
  ["Assertion: Ammonolysis of alkyl halides involves reaction between alkyl halides and alcoholic ammonia.<br>Reason: Ammonolysis of alkyl halides produces secondary amines only.<br>(a) Both true, Reason explains (b) Both true, Reason does not explain (c) Assertion true, Reason false (d) Assertion false, Reason true",
   "Assertion: Alkyl halide ka ammonolysis alcoholic ammonia ke saath reaction hai.<br>Reason: Ammonolysis se sirf secondary amine banta hai.<br>(a) Dono sahi, Reason wajah (b) Dono sahi, Reason wajah nahi (c) Assertion sahi, Reason galat (d) Assertion galat, Reason sahi"],
  [["(c) Assertion is true, Reason is false.", "(c) Assertion sahi, Reason galat."],
   ["A mixture of primary, secondary, tertiary amines and the quaternary salt forms.", "Primary, secondary, tertiary amine aur quaternary salt ka mixture banta hai."]],
  [["Ammonia attacks the alkyl halide and gives a primary amine.", "Ammonia alkyl halide par hamla karke primary amine deta hai.", row("R NH₂"), "RNH₂"],
   ["The amine still has a lone pair, so it attacks another molecule of halide.", "Amine ke paas abhi bhi lone pair hai, isliye woh doosre halide par hamla karta hai.", row("R NH R"), "R₂NH"],
   ["This repeats, giving a tertiary amine and finally a salt.", "Yeh dohraya jata hai: tertiary amine aur aakhir mein salt.", apart("R₃N R₄N⁺X⁻"), "mixture"]]);

pyq(2024, "2", 2, "co-addition",
  ["(i) Write a chemical test to distinguish between ethanol and phenol. (ii) Give a reaction to convert acetaldehyde into secondary propyl alcohol.",
   "(i) Ethanol aur phenol mein fark ka chemical test. (ii) Acetaldehyde ko secondary propyl alcohol mein badlo."],
  [["(i) Neutral FeCl₃: phenol gives a violet colour, ethanol does not.", "(i) Neutral FeCl₃: phenol violet rang deta hai, ethanol nahi."],
   ["(ii) CH₃CHO —(1) CH₃MgBr, dry ether (2) H₃O⁺→ CH₃CH(OH)CH₃ (propan-2-ol)", "(ii) CH₃CHO —(1) CH₃MgBr, dry ether (2) H₃O⁺→ CH₃CH(OH)CH₃ (propan-2-ol)"]],
  [["(i) Phenol forms a coloured complex with iron(III).", "(i) Phenol iron(III) ke saath rangeen complex banata hai.", arom("OH"), "FeCl₃ → violet"],
   ["Ethanol gives no such colour.", "Ethanol aisa rang nahi deta.", row("CH₃ CH₂ OH"), "no violet"],
   ["(ii) The methyl of the Grignard reagent attacks the δ+ carbonyl carbon.", "(ii) Grignard ka methyl δ+ carbonyl carbon par hamla karta hai.", mol("a0:CH₃@0,1.4 a1:CH@1.3,1.4 a2:O@2.6,1.4 m:CH₃@1.3,0", "a0-a1 a1=a2"), "CH₃MgBr", [["m", "a1"]]],
   ["A new C–C bond forms; oxygen holds MgBr.", "Naya C–C bond banta hai; oxygen par MgBr.", mol("a0:CH₃@0,1.4 a1:CH@1.3,1.4 a2:OMgBr@2.6,1.4 m:CH₃@1.3,0", "a0-a1 a1-a2 a1-m"), "addition product"],
   ["Acid water gives the secondary alcohol.", "Acidic paani secondary alcohol deta hai.", mol("a0:CH₃@0,1.4 a1:CH@1.3,1.4 a2:OH@2.6,1.4 m:CH₃@1.3,0", "a0-a1 a1-a2 a1-m"), "propan-2-ol"]]);

pyq(2024, "4", 2, "ether",
  ["Convert, giving equations: (i) ethyl bromide to diethyl ether (ii) phenol to salicylaldehyde.",
   "Equation ke saath badlo: (i) ethyl bromide se diethyl ether (ii) phenol se salicylaldehyde."],
  [["(i) C₂H₅Br + C₂H₅ONa → C₂H₅OC₂H₅ + NaBr (Williamson)", "(i) C₂H₅Br + C₂H₅ONa → C₂H₅OC₂H₅ + NaBr (Williamson)"],
   ["(ii) C₆H₅OH + CHCl₃ + NaOH, 340 K, then H⁺ → o-HOC₆H₄CHO (Reimer–Tiemann)", "(ii) C₆H₅OH + CHCl₃ + NaOH, 340 K, phir H⁺ → o-HOC₆H₄CHO (Reimer–Tiemann)"]],
  [["(i) Ethoxide attacks the carbon that carries Br.", "(i) Ethoxide us carbon par hamla karta hai jis par Br hai.", apart("C₂H₅O⁻ C₂H₅ Br"), "SN2", [["p0", "p1"]]],
   ["Diethyl ether forms.", "Diethyl ether ban gaya.", row("C₂H₅ O C₂H₅"), "C₂H₅OC₂H₅ + NaBr"],
   ["(ii) NaOH makes phenoxide, which is very reactive.", "(ii) NaOH phenoxide banata hai, jo bahut reactive hai.", arom("O⁻"), "C₆H₅O⁻"],
   ["Dichlorocarbene from CHCl₃ enters at the ortho position.", "CHCl₃ se bana dichlorocarbene ortho par aata hai.", arom("O⁻", "CHCl₂"), ":CCl₂"],
   ["Hydrolysis and acid give salicylaldehyde.", "Hydrolysis aur acid se salicylaldehyde.", arom("OH", "CHO"), "salicylaldehyde"]]);

pyq(2024, "6", 2, "rx-aryl",
  ["How will you bring about: (i) benzene to biphenyl (ii) iodoform to acetylene?",
   "Kaise badloge: (i) benzene se biphenyl (ii) iodoform se acetylene?"],
  [["(i) C₆H₆ —Br₂/FeBr₃→ C₆H₅Br; 2C₆H₅Br + 2Na —dry ether→ C₆H₅–C₆H₅ + 2NaBr (Fittig)", "(i) C₆H₆ —Br₂/FeBr₃→ C₆H₅Br; 2C₆H₅Br + 2Na —dry ether→ C₆H₅–C₆H₅ + 2NaBr (Fittig)"],
   ["(ii) 2CHI₃ + 6Ag —heat→ HC≡CH + 6AgI", "(ii) 2CHI₃ + 6Ag —heat→ HC≡CH + 6AgI"]],
  [["(i) Brominate benzene first.", "(i) Pehle benzene par bromine.", arom("Br"), "C₆H₅Br"],
   ["Sodium in dry ether joins two rings: the Fittig reaction.", "Dry ether mein sodium do ring jodta hai: Fittig reaction.", apart("C₆H₅ C₆H₅"), "2C₆H₅Br + 2Na"],
   ["Biphenyl has the two rings bonded directly.", "Biphenyl mein dono ring seedhi judi hain.", row("C₆H₅ C₆H₅"), "C₆H₅–C₆H₅"],
   ["(ii) Silver removes the iodine atoms from two iodoform molecules.", "(ii) Silver do iodoform molecule se iodine nikalta hai.", apart("CHI₃ 6Ag CHI₃"), "2CHI₃ + 6Ag"],
   ["The two CH fragments join with a triple bond.", "Dono CH tukde triple bond se judte hain.", row("CH CH", "#"), "HC≡CH + 6AgI"]]);

pyq(2024, "8(i)", 2, "ether",
  ["Give reasons: (a) Ethoxyethane does not react with sodium but ethanol does. (b) Methoxyethane with conc. HI at 373 K gives C₂H₅OH and CH₃I, not CH₃OH and C₂H₅I.",
   "Wajah do: (a) Ethoxyethane sodium se react nahi karta par ethanol karta hai. (b) Methoxyethane conc. HI se 373 K par C₂H₅OH aur CH₃I deta hai, CH₃OH aur C₂H₅I nahi."],
  [["(a) Ethanol has an acidic H on oxygen: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂. The ether has no O–H.", "(a) Ethanol mein oxygen par acidic H hai: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂. Ether mein O–H nahi."],
   ["(b) The ether is protonated, then I⁻ attacks by SN2 at the smaller, less crowded methyl carbon.", "(b) Pehle ether par proton lagta hai, phir I⁻ SN2 se chhote, kam bheed wale methyl carbon par hamla karta hai."]],
  [["(a) Sodium can only take the H that sits on oxygen.", "(a) Sodium sirf oxygen wala H le sakta hai.", row("C₂H₅ O H"), "O–H hai / present"],
   ["The ether has carbon on both sides of oxygen: nothing to give.", "Ether mein oxygen ke dono taraf carbon: dene ko kuch nahi.", row("C₂H₅ O C₂H₅"), "O–H nahi / absent"],
   ["(b) HI first gives H⁺ to the ether oxygen.", "(b) HI pehle ether ke oxygen ko H⁺ deta hai.", row("CH₃ OH⁺ C₂H₅"), "protonated ether"],
   ["I⁻ attacks the methyl carbon because it is the least hindered.", "I⁻ methyl carbon par hamla karta hai kyunki wahan sabse kam rukawat hai.", mol("i:I⁻@0,1.4 a0:CH₃@1.5,1.4 a1:O⁺H@3,1.4 a2:C₂H₅@4.5,1.4", "a0-a1 a1-a2"), "SN2", [["i", "a0"]]],
   ["The C–O bond to methyl breaks.", "Methyl wala C–O bond toot jata hai.", mol("i:I@0,1.4 a0:CH₃@1.5,1.4 a1:OH@3,1.4 a2:C₂H₅@4.5,1.4", "i-a0 a1-a2"), "CH₃I + C₂H₅OH"]]);

pyq(2024, "8(ii) OR", 2, "co",
  ["[A], C₄H₁₀O, on oxidation forms [B], C₄H₈O. [B] gives a positive iodoform test. [B] with CH₃MgBr followed by hydrolysis gives [C], C₅H₁₂O. Identify [A], [B], [C] and write the reaction A → B.",
   "[A], C₄H₁₀O, oxidise hokar [B], C₄H₈O, banata hai. [B] iodoform test deta hai. [B] CH₃MgBr aur phir hydrolysis se [C], C₅H₁₂O, deta hai. [A], [B], [C] pehchano aur A → B likho."],
  [["A = butan-2-ol; B = butan-2-one; C = 2-methylbutan-2-ol", "A = butan-2-ol; B = butan-2-one; C = 2-methylbutan-2-ol"],
   ["CH₃CH(OH)CH₂CH₃ + [O] —K₂Cr₂O₇/H⁺→ CH₃COCH₂CH₃ + H₂O", "CH₃CH(OH)CH₂CH₃ + [O] —K₂Cr₂O₇/H⁺→ CH₃COCH₂CH₃ + H₂O"]],
  [["B has one oxygen and gives iodoform: it has a CH₃CO group. So B is butanone.", "B mein ek oxygen hai aur iodoform deta hai: CH₃CO group hai. To B butanone hai.", row("CH₃ CO CH₂ CH₃"), "B: butan-2-one"],
   ["The alcohol that oxidises to it is butan-2-ol.", "Jo alcohol oxidise hokar yeh bane, woh butan-2-ol hai.", row("CH₃ CHOH CH₂ CH₃"), "A: butan-2-ol"],
   ["CH₃MgBr adds a methyl group to the carbonyl carbon. After hydrolysis, a tertiary alcohol forms.", "CH₃MgBr carbonyl carbon par methyl jodta hai. Hydrolysis ke baad tertiary alcohol.", mol("a0:CH₃@0,1.4 a1:C@1.3,1.4 a2:CH₂@2.6,1.4 a3:CH₃@3.9,1.4 o:OH@1.3,0 m:CH₃@1.3,2.8", "a0-a1 a1-a2 a2-a3 a1-o a1-m"), "C: 2-methylbutan-2-ol"]]);

pyq(2024, "10", 2, "co-addition",
  ["(i) Benzaldehyde is less reactive than propanal. Why? (ii) While preparing ethanal by oxidising ethanol, ethanal must be removed as soon as it forms. Why?",
   "(i) Benzaldehyde propanal se kam reactive kyun? (ii) Ethanol se ethanal banate waqt ethanal ko turant kyun nikalte hain?"],
  [["(i) The ring donates electrons into C=O by resonance, so the carbonyl carbon is less δ+. The bulky ring also hinders attack.", "(i) Ring resonance se C=O mein electron deti hai, isliye carbonyl carbon kam δ+. Bada ring raasta bhi rokta hai."],
   ["(ii) Otherwise it is oxidised further to ethanoic acid. It boils at only about 294 K, so it distils off easily.", "(ii) Warna woh aage oxidise hokar ethanoic acid ban jata hai. Boiling point sirf lagbhag 294 K hai, isliye aasaani se distil ho jata hai."]],
  [["(i) In propanal the carbonyl carbon is strongly δ+.", "(i) Propanal mein carbonyl carbon kaafi δ+ hai.", row("C₂H₅ CHδ+ O", "-="), "Nu⁻ aasaani se / easily"],
   ["In benzaldehyde the ring shares its electrons with C=O and reduces that positive charge.", "Benzaldehyde mein ring apne electron C=O ko deti hai aur positive charge ghatati hai.", arom("CHO"), "resonance"],
   ["(ii) Ethanol is oxidised to ethanal.", "(ii) Ethanol oxidise hokar ethanal banata hai.", row("CH₃ CH O", "-="), "C₂H₅OH + [O] → CH₃CHO"],
   ["If it stays in the flask, it oxidises again to the acid.", "Flask mein ruka to dobara oxidise hokar acid.", row("CH₃ CO OH"), "CH₃COOH"]]);

pyq(2024, "13", 3, "am-diazo",
  ["(i) Illustrate with one example each: (a) coupling reaction (b) acetylation of ethylamine. (ii) Aniline does not give the Friedel–Crafts reaction. Why?",
   "(i) Ek-ek example do: (a) coupling reaction (b) ethylamine ka acetylation. (ii) Aniline Friedel–Crafts reaction kyun nahi deta?"],
  [["(a) C₆H₅N₂⁺Cl⁻ + C₆H₅OH —OH⁻, 273–278 K→ p-hydroxyazobenzene (orange dye) + HCl", "(a) C₆H₅N₂⁺Cl⁻ + C₆H₅OH —OH⁻, 273–278 K→ p-hydroxyazobenzene (orange dye) + HCl"],
   ["(b) C₂H₅NH₂ + CH₃COCl —pyridine→ C₂H₅NHCOCH₃ (N-ethylethanamide) + HCl", "(b) C₂H₅NH₂ + CH₃COCl —pyridine→ C₂H₅NHCOCH₃ (N-ethylethanamide) + HCl"],
   ["(ii) Aniline is a Lewis base and binds the AlCl₃ catalyst. Nitrogen becomes positive and the ring is strongly deactivated.", "(ii) Aniline Lewis base hai aur AlCl₃ catalyst se chipak jata hai. Nitrogen positive ho jata hai aur ring bahut deactivate."]],
  [["(a) The diazonium ion is a weak electrophile.", "(a) Diazonium ion kamzor electrophile hai.", arom("N₂⁺"), "C₆H₅N₂⁺"],
   ["It attacks the para position of phenoxide. The N=N link joins two rings and gives colour.", "Yeh phenoxide ke para par hamla karta hai. N=N do ring jodta hai aur rang deta hai.", row("C₆H₅ N N C₆H₄OH", "-=-"), "orange dye"],
   ["(b) Nitrogen of ethylamine attacks the carbonyl carbon of acetyl chloride.", "(b) Ethylamine ka nitrogen acetyl chloride ke carbonyl carbon par hamla karta hai.", apart("C₂H₅NH₂ CH₃COCl"), "acylation", [["p0", "p1"]]],
   ["HCl is removed, and an amide forms.", "HCl nikalta hai aur amide banta hai.", row("C₂H₅ NH CO CH₃"), "C₂H₅NHCOCH₃"],
   ["(ii) AlCl₃ takes the lone pair of aniline, so the catalyst is tied up.", "(ii) AlCl₃ aniline ka lone pair le leta hai, catalyst phans jata hai.", arom("NH₂⁺AlCl₃⁻"), "no Friedel–Crafts"]]);

pyq(2024, "14", 3, "bio-vitdna",
  ["(i) Aradhana has rickets and joint pain. Which fat soluble vitamin should be prescribed? (ii) Somesh puts a few drops of vinegar in milk. What does he observe, and what is the phenomenon called? (iii) Name the product of hydrolysis of sucrose. Is it a reducing or a non-reducing sugar?",
   "(i) Aradhana ko rickets aur jodon mein dard hai. Kaunsa fat soluble vitamin den? (ii) Somesh doodh mein sirka daalta hai. Kya dikhega aur ise kya kehte hain? (iii) Sucrose ke hydrolysis ka product batao. Woh reducing sugar hai ya non-reducing?"],
  [["(i) Vitamin D", "(i) Vitamin D"],
   ["(ii) The milk curdles: the protein (casein) is denatured and coagulates.", "(ii) Doodh phat jata hai: protein (casein) denature hokar jam jata hai."],
   ["(iii) Equal amounts of glucose and fructose (invert sugar). These products are reducing sugars; sucrose itself is non-reducing.", "(iii) Barabar glucose aur fructose (invert sugar). Yeh products reducing sugar hain; sucrose khud non-reducing hai."]],
  [["(i) Rickets comes from lack of vitamin D.", "(i) Rickets vitamin D ki kami se hota hai.", apart("Vitamin D"), "fat soluble"],
   ["(ii) Acid disturbs the folded shape of the protein. It clumps together.", "(ii) Acid protein ka mudha hua aakaar bigaad deta hai. Woh ikattha ho jata hai.", apart("Casein H⁺"), "denaturation", [["p1", "p0"]]],
   ["(iii) Sucrose is two sugar units joined by an oxygen.", "(iii) Sucrose mein do sugar unit oxygen se judi hain.", row("Glucose O Fructose"), "non-reducing"],
   ["Water breaks that link. Both free sugars can now reduce Tollens' reagent.", "Paani woh link todta hai. Ab dono free sugar Tollens reagent ko reduce kar sakte hain.", apart("Glucose Fructose"), "reducing"]],
  ["The wording “Is it …” can be read as the product or as sucrose. In the exam, write both: products reducing, sucrose non-reducing.", "“Is it …” product ke liye bhi padha ja sakta hai aur sucrose ke liye bhi. Exam mein dono likho: products reducing, sucrose non-reducing."]);

pyq(2024, "16", 3, "co-redox",
  ["A compound C₂H₄O gives a red precipitate with Fehling solution and undergoes aldol condensation with dilute NaOH. (i) Identify it and give its IUPAC name. (ii) What forms with hydroxylamine? (iii) What is observed on heating it with ammoniacal silver nitrate?",
   "C₂H₄O compound Fehling se laal precipitate deta hai aur dilute NaOH se aldol condensation karta hai. (i) Pehchano aur IUPAC naam. (ii) Hydroxylamine se kya banega? (iii) Ammoniacal silver nitrate ke saath garam karne par kya dikhega?"],
  [["(i) Ethanal, CH₃CHO", "(i) Ethanal, CH₃CHO"], ["(ii) Ethanal oxime: CH₃CHO + NH₂OH → CH₃CH=NOH + H₂O", "(ii) Ethanal oxime: CH₃CHO + NH₂OH → CH₃CH=NOH + H₂O"],
   ["(iii) A silver mirror: CH₃CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → CH₃COO⁻ + 2Ag + 4NH₃ + 2H₂O", "(iii) Silver mirror: CH₃CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → CH₃COO⁻ + 2Ag + 4NH₃ + 2H₂O"]],
  [["Fehling test says aldehyde; aldol says it has an α hydrogen. With two carbons it is ethanal.", "Fehling matlab aldehyde; aldol matlab α hydrogen hai. Do carbon, to ethanal.", row("CH₃ CH O", "-="), "ethanal"],
   ["Hydroxylamine attacks the carbonyl carbon and water leaves.", "Hydroxylamine carbonyl carbon par hamla karta hai aur paani nikalta hai.", row("CH₃ CH N OH", "-=-"), "CH₃CH=NOH"],
   ["Tollens' reagent oxidises ethanal, and silver metal coats the tube.", "Tollens reagent ethanal ko oxidise karta hai aur silver tube par jam jata hai.", row("CH₃ CO O⁻"), "CH₃COO⁻ + Ag↓"]]);

pyq(2024, "17(i)", 3, "co-acids",
  ["Identify [A], [B], [C]: (a) C₂H₅OH —PCl₅→ [A] —KCN→ [B] —H₃O⁺→ C₂H₅COOH —NH₃, heat→ [C]. (b) C₆H₅OH —Zn dust→ [A] —CH₃Cl, anhydrous AlCl₃→ [B] —[O], K₂Cr₂O₇/H₂SO₄→ [C].",
   "[A], [B], [C] pehchano: (a) C₂H₅OH —PCl₅→ [A] —KCN→ [B] —H₃O⁺→ C₂H₅COOH —NH₃, heat→ [C]. (b) C₆H₅OH —Zn dust→ [A] —CH₃Cl, anhydrous AlCl₃→ [B] —[O], K₂Cr₂O₇/H₂SO₄→ [C]."],
  [["(a) A = C₂H₅Cl, B = C₂H₅CN, C = C₂H₅CONH₂ (propanamide)", "(a) A = C₂H₅Cl, B = C₂H₅CN, C = C₂H₅CONH₂ (propanamide)"],
   ["(b) A = benzene, B = toluene, C = benzoic acid", "(b) A = benzene, B = toluene, C = benzoic acid"]],
  [["(a) PCl₅ replaces OH by Cl.", "(a) PCl₅ OH ki jagah Cl lagata hai.", row("CH₃ CH₂ Cl"), "A: C₂H₅Cl"],
   ["KCN replaces Cl by CN, adding one carbon.", "KCN Cl ki jagah CN lagata hai, ek carbon badhta hai.", row("CH₃ CH₂ C N", "--#"), "B: C₂H₅CN"],
   ["Hydrolysis gives propanoic acid; with ammonia and heat it becomes the amide.", "Hydrolysis se propanoic acid; ammonia aur heat se amide.", row("CH₃ CH₂ CO NH₂"), "C: C₂H₅CONH₂"],
   ["(b) Zinc dust takes oxygen out of phenol.", "(b) Zinc dust phenol se oxygen nikal leta hai.", arom(""), "A: C₆H₆ + ZnO"],
   ["Friedel–Crafts alkylation puts a methyl group on the ring.", "Friedel–Crafts alkylation ring par methyl lagata hai.", arom("CH₃"), "B: C₆H₅CH₃"],
   ["Strong oxidation turns the side chain into COOH.", "Tez oxidation side chain ko COOH banata hai.", arom("COOH"), "C: C₆H₅COOH"]]);

pyq(2024, "17(ii) OR", 3, "co",
  ["Give a chemical test to distinguish: (a) ethanol and methanol (b) ethanol and ethanal (c) propan-2-ol and 2-methylpropan-2-ol.",
   "Chemical test se pehchano: (a) ethanol aur methanol (b) ethanol aur ethanal (c) propan-2-ol aur 2-methylpropan-2-ol."],
  [["(a) Iodoform test (I₂/NaOH): ethanol gives a yellow precipitate, methanol does not.", "(a) Iodoform test (I₂/NaOH): ethanol peela precipitate deta hai, methanol nahi."],
   ["(b) Tollens' reagent: ethanal gives a silver mirror, ethanol does not.", "(b) Tollens reagent: ethanal silver mirror deta hai, ethanol nahi."],
   ["(c) Lucas reagent: the 3° alcohol turns cloudy at once, the 2° alcohol after about 5 minutes.", "(c) Lucas reagent: 3° alcohol turant dhundhla, 2° alcohol lagbhag 5 minute baad."]],
  [["(a) Ethanol has the CH₃CH(OH) unit needed for iodoform.", "(a) Ethanol mein iodoform ke liye zaroori CH₃CH(OH) unit hai.", row("CH₃ CH₂ OH"), "CHI₃↓ yellow"],
   ["Methanol does not have it.", "Methanol mein yeh nahi.", row("CH₃ OH"), "no CHI₃"],
   ["(b) Only the aldehyde reduces Ag⁺.", "(b) Sirf aldehyde Ag⁺ ko reduce karta hai.", row("CH₃ CH O", "-="), "Ag mirror"],
   ["(c) The tertiary alcohol forms a stable carbocation, so it reacts at once.", "(c) Tertiary alcohol stable carbocation banata hai, isliye turant react.", row("(CH₃)₃C OH"), "turant / at once"],
   ["The secondary alcohol is slower.", "Secondary alcohol dheema hai.", row("(CH₃)₂CH OH"), "~5 min"]]);

pyq(2024, "19", 5, "co-aldol",
  ["(i) [A], with a specific smell, gives [B] and [C] with conc. NaOH. [B] is C₇H₈O and gives [A] again on oxidation. [C] gives benzene on heating with soda lime. Give [A], [B], [C] and the reactions. (ii) Identify [A], [B]: (a) C₆H₆ —CH₃Cl/AlCl₃→ [A] —[O]→ [B]  (b) CH₃CH(OH)CH₃ —[O]→ [A] —NH₂OH→ [B].",
   "(i) Khaas khushboo wala [A], conc. NaOH se [B] aur [C] deta hai. [B] C₇H₈O hai aur oxidation par wapas [A] deta hai. [C] soda lime ke saath garam karne par benzene deta hai. [A], [B], [C] aur reactions likho. (ii) [A], [B] pehchano: (a) C₆H₆ —CH₃Cl/AlCl₃→ [A] —[O]→ [B]  (b) CH₃CH(OH)CH₃ —[O]→ [A] —NH₂OH→ [B]."],
  [["(i) A = benzaldehyde, B = benzyl alcohol, C = sodium benzoate", "(i) A = benzaldehyde, B = benzyl alcohol, C = sodium benzoate"],
   ["Cannizzaro: 2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa; C₆H₅COONa + NaOH —CaO, heat→ C₆H₆ + Na₂CO₃", "Cannizzaro: 2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa; C₆H₅COONa + NaOH —CaO, heat→ C₆H₆ + Na₂CO₃"],
   ["(ii)(a) A = toluene, B = benzoic acid  (b) A = propanone, B = propanone oxime", "(ii)(a) A = toluene, B = benzoic acid  (b) A = propanone, B = propanone oxime"]],
  [["(i) An aldehyde with no α hydrogen and a bitter almond smell: benzaldehyde.", "(i) α hydrogen rahit aldehyde, kadwe badaam jaisi khushboo: benzaldehyde.", arom("CHO"), "A: C₆H₅CHO"],
   ["With strong NaOH one molecule is reduced to the alcohol.", "Tez NaOH mein ek molecule reduce hokar alcohol banta hai.", arom("CH₂OH"), "B: C₆H₅CH₂OH"],
   ["The other molecule is oxidised to the salt. This is the Cannizzaro reaction.", "Doosra molecule oxidise hokar salt banta hai. Yeh Cannizzaro reaction hai.", arom("COONa"), "C: C₆H₅COONa"],
   ["Soda lime removes the carboxylate group.", "Soda lime carboxylate group hata deta hai.", arom(""), "C₆H₆"],
   ["(ii)(a) Methylation gives toluene.", "(ii)(a) Methylation se toluene.", arom("CH₃"), "A: toluene"],
   ["Oxidation of the side chain gives benzoic acid.", "Side chain ke oxidation se benzoic acid.", arom("COOH"), "B: benzoic acid"],
   ["(b) Propan-2-ol oxidises to propanone.", "(b) Propan-2-ol oxidise hokar propanone.", row("CH₃ CO CH₃"), "A: propanone"],
   ["Hydroxylamine gives the oxime.", "Hydroxylamine se oxime.", mol("a0:CH₃@0,1.4 a1:C@1.3,1.4 a2:CH₃@2.6,1.4 n:N@1.3,0 o:OH@2.6,0", "a0-a1 a1-a2 a1=n n-o"), "B: (CH₃)₂C=NOH"]]);

// ISC Class 12 Chemistry 2023: organic questions. Loaded after pyq.js, which defines pyq().
// Answers are solved independently of the printed key.

pyq(2023, "1(A)(i)", 1, "co",
  ["Primary alcohols are easily oxidised first into ______ and then into ______.",
   "Primary alcohol aasaani se oxidise hokar pehle ______ aur phir ______ banate hain."],
  [["Aldehyde, then carboxylic acid.", "Pehle aldehyde, phir carboxylic acid."],
   ["RCH₂OH —[O]→ RCHO —[O]→ RCOOH", "RCH₂OH —[O]→ RCHO —[O]→ RCOOH"]],
  [["A primary alcohol has two hydrogens on the carbon that carries OH.", "Primary alcohol mein OH wale carbon par do hydrogen hote hain.", row("CH₃ CH₂ OH"), "RCH₂OH"],
   ["The first oxidation removes two hydrogens and gives an aldehyde.", "Pehla oxidation do hydrogen hatata hai aur aldehyde deta hai.", row("CH₃ CH O", "-="), "RCHO"],
   ["The aldehyde still has one hydrogen, so it is oxidised again to the acid.", "Aldehyde mein abhi ek hydrogen hai, isliye dobara oxidise hokar acid.", row("CH₃ CO OH"), "RCOOH"]]);

pyq(2023, "1(A)(iv)", 1, "co-redox",
  ["Propanone on reaction with zinc amalgam in presence of conc. HCl gives ______ and the reaction is known as ______ reduction.",
   "Propanone zinc amalgam aur conc. HCl se ______ deta hai, aur reaction ______ reduction kehlata hai."],
  [["Propane; Clemmensen reduction.", "Propane; Clemmensen reduction."],
   ["CH₃COCH₃ + 4[H] —Zn/Hg, conc. HCl→ CH₃CH₂CH₃ + H₂O", "CH₃COCH₃ + 4[H] —Zn/Hg, conc. HCl→ CH₃CH₂CH₃ + H₂O"]],
  [["Propanone has a C=O group in the middle.", "Propanone mein beech wale carbon par C=O hai.", row("CH₃ CO CH₃"), "CH₃COCH₃"],
   ["Zinc amalgam in acid reduces C=O all the way to CH₂.", "Acid mein zinc amalgam C=O ko seedha CH₂ bana deta hai.", row("CH₃ CH₂ CH₃"), "CH₃CH₂CH₃ + H₂O"]]);

pyq(2023, "1(B)(i)", 1, "am-tests",
  ["The reaction of a primary amine with chloroform and ethanolic KOH is called:<br>(a) Carbylamine reaction (b) Kolbe's reaction (c) Reimer–Tiemann reaction (d) Wurtz–Fittig reaction",
   "Primary amine ka chloroform aur ethanolic KOH se reaction kehlata hai:<br>(a) Carbylamine reaction (b) Kolbe reaction (c) Reimer–Tiemann reaction (d) Wurtz–Fittig reaction"],
  [["(a) Carbylamine reaction.", "(a) Carbylamine reaction."],
   ["RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O", "RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O"],
   ["Reimer–Tiemann also uses CHCl₃ and alkali, but with phenol.", "Reimer–Tiemann mein bhi CHCl₃ aur alkali hai, par phenol ke saath."]],
  [["A primary amine, chloroform and alcoholic KOH are warmed.", "Primary amine, chloroform aur alcoholic KOH garam karte hain.", apart("RNH₂ CHCl₃ KOH"), "RNH₂ + CHCl₃ + 3KOH"],
   ["An isocyanide (carbylamine) with a very bad smell forms.", "Bahut badboo wala isocyanide (carbylamine) banta hai.", row("R N C", "-#"), "R–N≡C"]]);

pyq(2023, "1(C)", 2, "bio-protein",
  ["Match (organic items of the question): (i) Phenol (ii) Insulin, with: azo dye, globular protein, hexane + heptane, hexadentate ligand.",
   "Milao (sawaal ke organic hisse): (i) Phenol (ii) Insulin, inke saath: azo dye, globular protein, hexane + heptane, hexadentate ligand."],
  [["Phenol: azo dye (it couples with diazonium salts)", "Phenol: azo dye (diazonium salt se coupling)"],
   ["Insulin: globular protein", "Insulin: globular protein"]],
  [["Phenol couples with a diazonium salt and gives a coloured azo compound.", "Phenol diazonium salt se jud kar rangeen azo compound deta hai.", row("C₆H₅ N N C₆H₄OH", "-=-"), "azo dye"],
   ["Insulin is a protein folded into a compact, water soluble ball: globular.", "Insulin ek gol mudha hua, paani mein ghulne wala protein hai: globular.", apart("Insulin"), "globular protein"]]);

pyq(2023, "1(D)(ii)", 1, "b-isomer",
  ["Assertion: Addition of bromine water to 1-butene gives two optical isomers.<br>Reason: The product formed contains two asymmetric carbon atoms.<br>(a) Both true, Reason explains Assertion (b) Both true, Reason does not explain (c) Assertion true, Reason false (d) Assertion false, Reason true",
   "Assertion: 1-Butene mein bromine water jodne se do optical isomer bante hain.<br>Reason: Bane product mein do asymmetric carbon hain.<br>(a) Dono sahi, Reason sahi wajah (b) Dono sahi, Reason wajah nahi (c) Assertion sahi, Reason galat (d) Assertion galat, Reason sahi"],
  [["(c) Assertion is true, Reason is false.", "(c) Assertion sahi, Reason galat."],
   ["The product (mainly 1-bromobutan-2-ol; with Br₂ alone, 1,2-dibromobutane) has only ONE asymmetric carbon, C2.", "Product (mainly 1-bromobutan-2-ol; sirf Br₂ se 1,2-dibromobutane) mein sirf EK asymmetric carbon hai, C2."],
   ["One asymmetric carbon gives exactly two optical isomers (a pair of enantiomers).", "Ek asymmetric carbon se theek do optical isomer (enantiomer ka joda) bante hain."]],
  [["Start with but-1-ene.", "But-1-ene se shuru.", row("CH₂ CH CH₂ CH₃", "=--"), "CH₂=CHCH₂CH₃"],
   ["Br adds to C1, and water adds to C2.", "Br C1 par judta hai aur paani C2 par.", row("CH₂Br CHOH CH₂ CH₃"), "1-bromobutan-2-ol"],
   ["Look at C2: it has four different groups. C1 has two hydrogens, so it is not asymmetric.", "C2 dekho: char alag group. C1 par do hydrogen hain, isliye woh asymmetric nahi.", mol("c:C*@2,1.4 a:CH₂Br@0.5,1.4 o:OH@2,0 h:H@2,2.8 e:C₂H₅@3.5,1.4", "c-a c-o c-h c-e"), "ek hi chiral carbon / only one"]],
  ["Some printed keys give (a). That cannot be right: no product of this addition has two asymmetric carbons.", "Kuch chhapi hui key (a) batati hain. Woh sahi nahi ho sakta: is addition ke kisi product mein do asymmetric carbon nahi."]);

pyq(2023, "4", 2, "rx-sn",
  ["Give chemical equations: (i) Ethyl chloride is treated with aqueous KOH. (ii) Chlorobenzene is treated with ammonia at 573 K and high pressure.",
   "Equation likho: (i) Ethyl chloride par aqueous KOH. (ii) Chlorobenzene par ammonia, 573 K aur high pressure."],
  [["(i) C₂H₅Cl + KOH(aq) → C₂H₅OH + KCl", "(i) C₂H₅Cl + KOH(aq) → C₂H₅OH + KCl"],
   ["(ii) C₆H₅Cl + 2NH₃ —Cu₂O catalyst, 573 K, high pressure→ C₆H₅NH₂ + NH₄Cl", "(ii) C₆H₅Cl + 2NH₃ —Cu₂O catalyst, 573 K, high pressure→ C₆H₅NH₂ + NH₄Cl"]],
  [["(i) OH⁻ attacks the carbon that carries Cl from the back.", "(i) OH⁻ Cl wale carbon par peeche se hamla karta hai.", apart("HO⁻ C₂H₅ Cl"), "SN2", [["p0", "p1"]]],
   ["Chloride leaves and ethanol forms.", "Chloride nikalta hai aur ethanol banta hai.", row("CH₃ CH₂ OH"), "C₂H₅OH + KCl"],
   ["(ii) The C–Cl bond of chlorobenzene is strong, so drastic conditions are needed.", "(ii) Chlorobenzene ka C–Cl bond mazboot hai, isliye kadi conditions chahiye.", arom("Cl"), "C₆H₅Cl"],
   ["Ammonia replaces chlorine.", "Ammonia chlorine ki jagah le leta hai.", arom("NH₂"), "C₆H₅NH₂ + NH₄Cl"]]);

pyq(2023, "5", 2, "am-basicity",
  ["State one reason for each: (i) Alkylamine is soluble in water whereas arylamine is insoluble. (ii) Methylamine is a stronger base than methyl alcohol.",
   "Ek-ek wajah: (i) Alkylamine paani mein ghulta hai par arylamine nahi. (ii) Methylamine methyl alcohol se strong base hai."],
  [["(i) A small alkylamine forms hydrogen bonds with water. In an arylamine the large hydrophobic benzene ring outweighs the hydrogen bonding of NH₂.", "(i) Chhota alkylamine paani se hydrogen bond banata hai. Arylamine mein bada paani-virodhi benzene ring, NH₂ ke hydrogen bond par bhaari padta hai."],
   ["(ii) Nitrogen is less electronegative than oxygen, so it gives its lone pair to H⁺ more readily.", "(ii) Nitrogen oxygen se kam electronegative hai, isliye apna lone pair H⁺ ko aasaani se deta hai."]],
  [["(i) The NH₂ group of methylamine bonds with water.", "(i) Methylamine ka NH₂ paani se hydrogen bond banata hai.", apart("CH₃NH₂ H₂O"), "H-bond"],
   ["In aniline most of the molecule is a ring that does not like water.", "Aniline mein molecule ka bada hissa ring hai jo paani pasand nahi karta.", arom("NH₂"), "hydrophobic ring"],
   ["(ii) Methylamine takes H⁺ with its nitrogen lone pair.", "(ii) Methylamine nitrogen ke lone pair se H⁺ leta hai.", apart("CH₃NH₂ H⁺"), "CH₃NH₃⁺", [["p0", "p1"]]],
   ["Oxygen holds its lone pairs more tightly, so methanol hardly does this.", "Oxygen apne lone pair kas kar pakadta hai, isliye methanol aisa mushkil se karta hai.", row("CH₃ OH"), "kamzor base / weak base"]]);

pyq(2023, "8(i)", 2, "banana",
  ["How will you obtain (give equations): (a) ethanol from a Grignard reagent (b) diethyl ether from sodium ethoxide?",
   "Equation ke saath banao: (a) Grignard reagent se ethanol (b) sodium ethoxide se diethyl ether."],
  [["(a) HCHO + CH₃MgBr —dry ether→ CH₃CH₂OMgBr —H₃O⁺→ CH₃CH₂OH", "(a) HCHO + CH₃MgBr —dry ether→ CH₃CH₂OMgBr —H₃O⁺→ CH₃CH₂OH"],
   ["(b) C₂H₅ONa + C₂H₅Br → C₂H₅OC₂H₅ + NaBr (Williamson synthesis)", "(b) C₂H₅ONa + C₂H₅Br → C₂H₅OC₂H₅ + NaBr (Williamson synthesis)"]],
  [["(a) Methanal gives a primary alcohol with a Grignard reagent.", "(a) Methanal Grignard se primary alcohol deta hai.", mol("c:CH₂@2,1.4 o:O@3.4,1.4 m:CH₃@0.4,1.4", "c=o"), "HCHO + CH₃MgBr", [["m", "c"]]],
   ["The methyl joins the carbon. Oxygen holds MgBr.", "Methyl carbon se judta hai. Oxygen par MgBr.", mol("c:CH₂@2,1.4 o:OMgBr@3.4,1.4 m:CH₃@0.4,1.4", "c-o m-c"), "CH₃CH₂OMgBr"],
   ["Water and acid give ethanol.", "Paani aur acid se ethanol.", mol("c:CH₂@2,1.4 o:OH@3.4,1.4 m:CH₃@0.4,1.4", "c-o m-c"), "C₂H₅OH"],
   ["(b) Ethoxide attacks ethyl bromide.", "(b) Ethoxide ethyl bromide par hamla karta hai.", apart("C₂H₅O⁻ C₂H₅ Br"), "SN2", [["p0", "p1"]]],
   ["Diethyl ether forms.", "Diethyl ether ban gaya.", row("C₂H₅ O C₂H₅"), "C₂H₅OC₂H₅"]]);

pyq(2023, "8(ii) OR", 2, "co",
  ["[A], C₂H₆O, on heating with conc. H₂SO₄ at 413 K gives a neutral compound [B], C₄H₁₀O. [B] with PCl₅ gives a product which with KCN yields [C], C₃H₅N. [C] on hydrolysis gives an acid [D], C₃H₆O₂. Identify [A], [B], [C] and [D].",
   "[A], C₂H₆O, conc. H₂SO₄ ke saath 413 K par neutral compound [B], C₄H₁₀O, deta hai. [B] PCl₅ se jo product deta hai, woh KCN se [C], C₃H₅N, banata hai. [C] hydrolysis se acid [D], C₃H₆O₂. [A], [B], [C], [D] pehchano."],
  [["A = ethanol; B = diethyl ether; C = propanenitrile; D = propanoic acid", "A = ethanol; B = diethyl ether; C = propanenitrile; D = propanoic acid"],
   ["C₂H₅OC₂H₅ + PCl₅ → 2C₂H₅Cl + POCl₃; C₂H₅Cl + KCN → C₂H₅CN + KCl", "C₂H₅OC₂H₅ + PCl₅ → 2C₂H₅Cl + POCl₃; C₂H₅Cl + KCN → C₂H₅CN + KCl"]],
  [["C₂H₆O that gives an ether on heating is ethanol.", "C₂H₆O jo garam karne par ether de, ethanol hai.", row("CH₃ CH₂ OH"), "A: C₂H₅OH"],
   ["At 413 K two molecules join and lose water.", "413 K par do molecule jud kar paani chhodte hain.", row("C₂H₅ O C₂H₅"), "B: C₂H₅OC₂H₅"],
   ["PCl₅ breaks the ether into two molecules of ethyl chloride.", "PCl₅ ether ko do ethyl chloride mein tod deta hai.", apart("C₂H₅Cl C₂H₅Cl"), "2C₂H₅Cl + POCl₃"],
   ["KCN puts a CN group in place of Cl.", "KCN Cl ki jagah CN lagata hai.", row("CH₃ CH₂ C N", "--#"), "C: C₂H₅CN"],
   ["Hydrolysis turns CN into COOH.", "Hydrolysis CN ko COOH bana deta hai.", row("CH₃ CH₂ CO OH"), "D: C₂H₅COOH"]]);

pyq(2023, "10", 2, "co-aldol",
  ["An aromatic carboxylic acid [A] that readily sublimes gives [B] with PCl₅. [B], reduced over Pd/BaSO₄ poisoned by sulphur in xylene, gives [C]. [C] condensed in presence of alcoholic KCN gives [D], C₁₄H₁₂O₂. Identify [A], [B], [C] and [D].",
   "Aasaani se sublime hone wala aromatic carboxylic acid [A], PCl₅ se [B] deta hai. [B] sulphur se poisoned Pd/BaSO₄ par xylene mein reduce hokar [C]. [C] alcoholic KCN ki maujoodgi mein [D], C₁₄H₁₂O₂, deta hai. [A], [B], [C], [D] pehchano."],
  [["A = benzoic acid; B = benzoyl chloride; C = benzaldehyde; D = benzoin", "A = benzoic acid; B = benzoyl chloride; C = benzaldehyde; D = benzoin"],
   ["2C₆H₅CHO —alc. KCN→ C₆H₅CH(OH)COC₆H₅ (benzoin condensation)", "2C₆H₅CHO —alc. KCN→ C₆H₅CH(OH)COC₆H₅ (benzoin condensation)"]],
  [["Benzoic acid is an aromatic acid that sublimes.", "Benzoic acid sublime hone wala aromatic acid hai.", arom("COOH"), "A: C₆H₅COOH"],
   ["PCl₅ gives the acid chloride.", "PCl₅ se acid chloride.", arom("COCl"), "B: C₆H₅COCl"],
   ["Rosenmund reduction stops at the aldehyde.", "Rosenmund reduction aldehyde par rukta hai.", arom("CHO"), "C: C₆H₅CHO"],
   ["With cyanide, two benzaldehyde molecules join carbon to carbon: benzoin.", "Cyanide ke saath do benzaldehyde carbon se carbon judte hain: benzoin.", mol("a:C₆H₅@0,1.4 b:CHOH@1.5,1.4 c:CO@3,1.4 d:C₆H₅@4.5,1.4", "a-b b-c c-d"), "D: benzoin, C₁₄H₁₂O₂"]]);

pyq(2023, "13", 3, "am-diazo",
  ["Write balanced equations for: (i) Sandmeyer reaction (ii) Wurtz reaction (iii) Finkelstein reaction.",
   "Balanced equation likho: (i) Sandmeyer reaction (ii) Wurtz reaction (iii) Finkelstein reaction."],
  [["(i) C₆H₅N₂⁺Cl⁻ —CuCl/HCl→ C₆H₅Cl + N₂", "(i) C₆H₅N₂⁺Cl⁻ —CuCl/HCl→ C₆H₅Cl + N₂"],
   ["(ii) 2C₂H₅Br + 2Na —dry ether→ C₄H₁₀ + 2NaBr", "(ii) 2C₂H₅Br + 2Na —dry ether→ C₄H₁₀ + 2NaBr"],
   ["(iii) CH₃Br + NaI —dry acetone→ CH₃I + NaBr↓", "(iii) CH₃Br + NaI —dry acetone→ CH₃I + NaBr↓"]],
  [["(i) Aniline is first turned into the diazonium salt at 273–278 K.", "(i) Pehle aniline ko 273–278 K par diazonium salt banate hain.", arom("N₂⁺Cl⁻"), "C₆H₅N₂⁺Cl⁻"],
   ["Copper(I) chloride replaces the N₂ group by Cl.", "Copper(I) chloride N₂ ki jagah Cl lagata hai.", arom("Cl"), "C₆H₅Cl + N₂↑"],
   ["(ii) Sodium joins two alkyl groups.", "(ii) Sodium do alkyl group jodta hai.", apart("C₂H₅Br 2Na C₂H₅Br"), "Wurtz"],
   ["Butane forms.", "Butane ban gaya.", row("C₂H₅ C₂H₅"), "C₄H₁₀ + 2NaBr"],
   ["(iii) Iodide pushes bromide out. NaBr precipitates in acetone.", "(iii) Iodide bromide ko bahar karta hai. NaBr acetone mein precipitate hota hai.", apart("I⁻ CH₃ Br"), "CH₃I + NaBr↓", [["p0", "p1"]]]],
  ["Sandmeyer uses copper(I), CuCl. A key that shows CuCl₂ is wrong.", "Sandmeyer mein copper(I), yaani CuCl lagta hai. CuCl₂ dikhane wali key galat hai."]);

pyq(2023, "14", 3, "bio-carbs",
  ["(i) Give one reducing and one non-reducing sugar. (ii) What is denaturation of proteins? (iii) Give one water soluble and one fat soluble vitamin.",
   "(i) Ek reducing aur ek non-reducing sugar batao. (ii) Protein ka denaturation kya hai? (iii) Ek water soluble aur ek fat soluble vitamin batao."],
  [["(i) Reducing: maltose (or glucose, lactose). Non-reducing: sucrose.", "(i) Reducing: maltose (ya glucose, lactose). Non-reducing: sucrose."],
   ["(ii) Loss of the natural folded shape (secondary and tertiary structure) by heat or chemicals, with the loss of biological activity. The primary structure stays.", "(ii) Heat ya chemical se protein ka natural mudha hua aakaar (secondary aur tertiary structure) bigadna, aur biological activity khatam hona. Primary structure bani rehti hai."],
   ["(iii) Water soluble: vitamin C or B group. Fat soluble: A, D, E or K.", "(iii) Water soluble: vitamin C ya B group. Fat soluble: A, D, E ya K."]],
  [["(i) Maltose keeps one free anomeric carbon, so it reduces.", "(i) Maltose mein ek anomeric carbon free rehta hai, isliye reduce karta hai.", row("Glucose O Glucose"), "reducing"],
   ["Sucrose has none.", "Sucrose mein ek bhi nahi.", row("Glucose O Fructose"), "non-reducing"],
   ["(ii) Heating uncoils the protein, but the chain of amino acids is not broken.", "(ii) Garam karne se protein khul jata hai, par amino acid ki chain nahi tootti.", apart("folded unfolded"), "peptide bond bache rehte hain / stay"],
   ["(iii) Vitamins are grouped by what they dissolve in.", "(iii) Vitamin is hisaab se bante hain ki kisme ghulte hain.", apart("C A"), "C: paani / water, A: fat"]]);

pyq(2023, "16", 3, "acidity",
  ["Account for: (i) Phenol is a stronger acid than aliphatic alcohols. (ii) Ethanol gives the iodoform reaction but methanol does not. (iii) Ethers should not be distilled to dryness.",
   "Wajah batao: (i) Phenol aliphatic alcohol se strong acid hai. (ii) Ethanol iodoform deta hai par methanol nahi. (iii) Ether ko poora sookhne tak distil nahi karna chahiye."],
  [["(i) The phenoxide ion is stabilised by resonance; an alkoxide ion is not.", "(i) Phenoxide ion resonance se stable hota hai; alkoxide ion nahi."],
   ["(ii) Ethanol oxidises to ethanal, which has the CH₃CO group. Methanol gives methanal, which does not.", "(ii) Ethanol oxidise hokar ethanal banata hai jisme CH₃CO group hai. Methanol se methanal banta hai jisme nahi."],
   ["(iii) Ethers slowly form peroxides with air. These are less volatile, collect in the residue and can explode when heated.", "(iii) Ether hawa se dheere-dheere peroxide banate hain. Yeh kam volatile hain, bache hue hisse mein jama hote hain aur garam hone par phat sakte hain."]],
  [["(i) The charge of phenoxide spreads into the ring.", "(i) Phenoxide ka charge ring mein phail jata hai.", arom("O⁻"), "resonance"],
   ["(ii) Ethanol is first oxidised to ethanal, then gives yellow CHI₃.", "(ii) Ethanol pehle ethanal banata hai, phir peela CHI₃.", row("CH₃ CH O", "-="), "CH₃CO– → CHI₃"],
   ["Methanal has no methyl group next to C=O.", "Methanal mein C=O ke paas methyl nahi.", row("H CH O", "-="), "no CHI₃"],
   ["(iii) Oxygen of the air adds next to the ether oxygen and makes an explosive peroxide.", "(iii) Hawa ki oxygen ether ke oxygen ke bagal wale carbon par jud kar visphotak peroxide banati hai.", row("C₂H₅ O CHCH₃ OOH"), "peroxide: khatra / danger"]]);

pyq(2023, "17(i)", 3, "am-tests",
  ["Identify [A], [B], [C]: (a) CH₃COOH —NH₃, heat→ [A] —Br₂ + KOH→ [B] —CHCl₃ + alc. NaOH→ [C]. (b) CH₃Br —KCN→ [A] —LiAlH₄→ [B] —HNO₂, 273 K→ [C].",
   "[A], [B], [C] pehchano: (a) CH₃COOH —NH₃, heat→ [A] —Br₂ + KOH→ [B] —CHCl₃ + alc. NaOH→ [C]. (b) CH₃Br —KCN→ [A] —LiAlH₄→ [B] —HNO₂, 273 K→ [C]."],
  [["(a) A = ethanamide, CH₃CONH₂; B = methanamine, CH₃NH₂; C = methyl isocyanide, CH₃NC", "(a) A = ethanamide, CH₃CONH₂; B = methanamine, CH₃NH₂; C = methyl isocyanide, CH₃NC"],
   ["(b) A = ethanenitrile, CH₃CN; B = ethanamine, C₂H₅NH₂; C = ethanol, C₂H₅OH", "(b) A = ethanenitrile, CH₃CN; B = ethanamine, C₂H₅NH₂; C = ethanol, C₂H₅OH"]],
  [["(a) Ammonia and heat turn the acid into the amide.", "(a) Ammonia aur heat acid ko amide banate hain.", row("CH₃ CO NH₂"), "A: CH₃CONH₂"],
   ["Hofmann bromamide reaction: one carbon is lost.", "Hofmann bromamide reaction: ek carbon kam.", row("CH₃ NH₂"), "B: CH₃NH₂"],
   ["Carbylamine reaction.", "Carbylamine reaction.", row("CH₃ N C", "-#"), "C: CH₃NC"],
   ["(b) KCN adds one carbon.", "(b) KCN ek carbon badhata hai.", row("CH₃ C N", "-#"), "A: CH₃CN"],
   ["LiAlH₄ reduces the nitrile.", "LiAlH₄ nitrile ko reduce karta hai.", row("CH₃ CH₂ NH₂"), "B: C₂H₅NH₂"],
   ["Nitrous acid replaces NH₂ by OH, and N₂ leaves.", "Nitrous acid NH₂ ki jagah OH lagata hai, N₂ nikalta hai.", row("CH₃ CH₂ OH"), "C: C₂H₅OH + N₂↑"]]);

pyq(2023, "17(ii) OR", 3, "am-diazo",
  ["Convert, giving equations: (a) ethyl bromide to ethyl isocyanide (b) aniline to benzene diazonium chloride (c) benzene diazonium chloride to phenol.",
   "Equation ke saath badlo: (a) ethyl bromide se ethyl isocyanide (b) aniline se benzene diazonium chloride (c) benzene diazonium chloride se phenol."],
  [["(a) C₂H₅Br + AgCN → C₂H₅NC + AgBr", "(a) C₂H₅Br + AgCN → C₂H₅NC + AgBr"],
   ["(b) C₆H₅NH₂ + NaNO₂ + 2HCl —273–278 K→ C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O", "(b) C₆H₅NH₂ + NaNO₂ + 2HCl —273–278 K→ C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O"],
   ["(c) C₆H₅N₂⁺Cl⁻ + H₂O —warm→ C₆H₅OH + N₂ + HCl", "(c) C₆H₅N₂⁺Cl⁻ + H₂O —garam→ C₆H₅OH + N₂ + HCl"]],
  [["(a) AgCN is covalent, so carbon is held by silver and nitrogen attacks.", "(a) AgCN covalent hai: carbon silver se bandha hai, isliye nitrogen hamla karta hai.", apart("AgCN C₂H₅ Br"), "ambident nucleophile", [["p0", "p1"]]],
   ["Ethyl isocyanide forms.", "Ethyl isocyanide ban gaya.", row("CH₃ CH₂ N C", "--#"), "C₂H₅NC"],
   ["(b) Cold nitrous acid turns aniline into the diazonium salt.", "(b) Thanda nitrous acid aniline ko diazonium salt banata hai.", arom("N₂⁺Cl⁻"), "273–278 K"],
   ["(c) On warming with water, N₂ leaves and OH takes its place.", "(c) Paani ke saath garam karne par N₂ nikalta hai aur OH aata hai.", arom("OH"), "C₆H₅OH + N₂↑"]]);

pyq(2023, "19", 5, "co-aldol",
  ["(i) Write equations to illustrate: (a) Cannizzaro reaction (b) HVZ reaction (c) aldol condensation. (ii) Convert, giving equations: (a) acetaldehyde to acetone (b) formaldehyde to urotropine.",
   "(i) Equation likho: (a) Cannizzaro reaction (b) HVZ reaction (c) aldol condensation. (ii) Equation ke saath badlo: (a) acetaldehyde se acetone (b) formaldehyde se urotropine."],
  [["(a) 2HCHO + conc. KOH → CH₃OH + HCOOK", "(a) 2HCHO + conc. KOH → CH₃OH + HCOOK"],
   ["(b) CH₃CH₂COOH + Br₂ —red P, then H₂O→ CH₃CHBrCOOH + HBr", "(b) CH₃CH₂COOH + Br₂ —red P, phir H₂O→ CH₃CHBrCOOH + HBr"],
   ["(c) 2CH₃CHO —dil. NaOH→ CH₃CH(OH)CH₂CHO —heat, −H₂O→ CH₃CH=CHCHO", "(c) 2CH₃CHO —dil. NaOH→ CH₃CH(OH)CH₂CHO —heat, −H₂O→ CH₃CH=CHCHO"],
   ["(ii)(a) CH₃CHO —[O]→ CH₃COOH —Ca(OH)₂→ (CH₃COO)₂Ca —heat→ CH₃COCH₃ + CaCO₃", "(ii)(a) CH₃CHO —[O]→ CH₃COOH —Ca(OH)₂→ (CH₃COO)₂Ca —heat→ CH₃COCH₃ + CaCO₃"],
   ["(ii)(b) 6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O", "(ii)(b) 6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O"]],
  [["(a) Methanal has no α hydrogen. One molecule is reduced to methanol.", "(a) Methanal mein α hydrogen nahi. Ek molecule reduce hokar methanol.", row("CH₃ OH"), "reduction"],
   ["The other is oxidised to formate.", "Doosra oxidise hokar formate.", row("H CO O⁻K⁺"), "oxidation: HCOOK"],
   ["(b) Red phosphorus and bromine put Br on the α carbon.", "(b) Red phosphorus aur bromine α carbon par Br lagate hain.", row("CH₃ CHBr CO OH"), "2-bromopropanoic acid"],
   ["(c) Two ethanal molecules join to give an aldol.", "(c) Do ethanal jud kar aldol banate hain.", row("CH₃ CHOH CH₂ CHO"), "3-hydroxybutanal"],
   ["On heating, water leaves.", "Garam karne par paani nikalta hai.", row("CH₃ CH CH CHO", "-=-"), "but-2-enal"],
   ["(ii)(a) Calcium ethanoate on heating gives propanone.", "(ii)(a) Calcium ethanoate garam karne par propanone deta hai.", row("CH₃ CO CH₃"), "CH₃COCH₃ + CaCO₃"],
   ["(ii)(b) Six methanal and four ammonia build a cage: urotropine, (CH₂)₆N₄.", "(ii)(b) Chhe methanal aur char ammonia ek pinjra banate hain: urotropine, (CH₂)₆N₄.", apart("6HCHO 4NH₃"), "(CH₂)₆N₄ + 6H₂O"]],
  ["Urotropine is (CH₂)₆N₄: it has four nitrogen atoms.", "Urotropine (CH₂)₆N₄ hai: isme char nitrogen hain."]);

// Options for the previous year questions that have none in the paper, so every question can be answered by a click.
// The first entry is the correct one; the page changes the order. Each wrong option is wrong on a clear fact.
// An entry is one string (same in both languages) or [English, Hinglish].
const PYQ_OPTIONS = {
  // ---------- 2025 ----------
  "pyq-2025-1Aiii": ["ethane; Wolff–Kishner", "ethanol; Wolff–Kishner", "ethane; Clemmensen", "ethene; Rosenmund"],
  "pyq-2025-3": [
    "A = benzoic acid, B = benzoyl chloride, C = benzamide, D = aniline",
    "A = benzoic acid, B = benzoyl chloride, C = benzamide, D = benzylamine",
    "A = benzoic acid, B = chlorobenzene, C = aniline, D = phenol",
    "A = salicylaldehyde, B = benzoyl chloride, C = benzonitrile, D = aniline"],
  "pyq-2025-5": [
    "A = (CH₃)₃CBr, B = CH₃CH₂CH₂CH₂Br",
    "A = CH₃CH₂CH₂CH₂Br, B = (CH₃)₃CBr",
    "A = (CH₃)₂CHCH₂Br, B = (CH₃)₃CBr",
    "A = CH₃CH₂CH₂CH₂Br, B = (CH₃)₂CHCH₂Br"],
  "pyq-2025-6": [
    "(i) CH₃CH₂CH₂NH₂  (ii) 2,4,6-tribromoaniline",
    "(i) CH₃CH₂NH₂  (ii) 2,4,6-tribromoaniline",
    "(i) CH₃CH₂CH₂NH₂  (ii) m-bromoaniline",
    "(i) CH₃CH₂CHO  (ii) bromobenzene"],
  "pyq-2025-8": [
    "(i) CH₃CH₂OH < CCl₃CH₂OH < CF₃CH₂OH  (ii) CH₃CH₂Cl < CH₃CH₂OH < HOCH₂CH₂OH",
    "(i) CF₃CH₂OH < CCl₃CH₂OH < CH₃CH₂OH  (ii) CH₃CH₂Cl < CH₃CH₂OH < HOCH₂CH₂OH",
    "(i) CH₃CH₂OH < CCl₃CH₂OH < CF₃CH₂OH  (ii) CH₃CH₂OH < CH₃CH₂Cl < HOCH₂CH₂OH",
    "(i) CCl₃CH₂OH < CH₃CH₂OH < CF₃CH₂OH  (ii) HOCH₂CH₂OH < CH₃CH₂OH < CH₃CH₂Cl"],
  "pyq-2025-9i": [
    "A = CH₃COCl, B = CH₃CHO, C = CH₃COOH, D = CH₃COCH₃",
    "A = CH₃COCl, B = CH₃CH₂OH, C = CH₃CHO, D = CH₄",
    "A = CH₃COCl, B = CH₃CHO, C = CH₃COOH, D = CH₃CHO",
    "A = ClCH₂COOH, B = CH₃COOH, C = CH₃CHO, D = CH₃COCH₃"],
  "pyq-2025-9iiOR": [
    "(a) oxidise to acid, make Na salt, heat with soda lime  (b) SOCl₂, then H₂ with Pd/BaSO₄",
    "(a) reduce with Zn/Hg and HCl  (b) SOCl₂, then H₂ with Pd/BaSO₄",
    "(a) oxidise to acid, make Na salt, heat with soda lime  (b) LiAlH₄",
    "(a) heat with Fehling solution  (b) NaBH₄"],
  "pyq-2025-11": [
    "(i) Tollens' reagent  (ii) NaHCO₃ solution",
    "(i) neutral FeCl₃  (ii) Tollens' reagent",
    "(i) Lucas reagent  (ii) Tollens' reagent",
    "(i) NaHCO₃ solution  (ii) Fehling solution"],
  "pyq-2025-12": [
    "(i) C₂H₅CN, C₃H₇NH₂, C₃H₇OH  (ii) C₂H₅NH₂, C₂H₅NC, C₂H₅NHCH₃",
    "(i) C₂H₅NC, C₂H₅NHCH₃, C₂H₅OH  (ii) C₂H₅NH₂, C₂H₅NC, C₂H₅NHCH₃",
    "(i) C₂H₅CN, C₃H₇NH₂, C₃H₇OH  (ii) C₃H₇NH₂, C₃H₇NC, C₃H₇NHCH₃",
    "(i) C₂H₅CN, C₂H₅COOH, C₂H₅CHO  (ii) C₂H₅COOH, C₂H₅NC, C₂H₅NH₂"],
  "pyq-2025-14": [
    "(i) C₂H₅Cl + NaI (acetone)  (ii) C₂H₅ONa + CH₃I  (iii) phenol + CHCl₃ + NaOH",
    "(i) 2C₂H₅Cl + 2Na  (ii) C₂H₅ONa + CH₃I  (iii) phenol + CHCl₃ + NaOH",
    "(i) C₂H₅Cl + NaI (acetone)  (ii) 2C₂H₅OH with conc. H₂SO₄  (iii) phenol + CO₂ + NaOH",
    "(i) C₂H₅Br + AgF  (ii) C₂H₅Cl + KCN  (iii) aniline + CHCl₃ + KOH"],
  "pyq-2025-17": [
    "zwitter ion, glycine; vitamin C; glycosidic linkage",
    "zwitter ion, alanine; vitamin C; glycosidic linkage",
    "zwitter ion, glycine; vitamin K; peptide linkage",
    "enantiomer, glycine; vitamin A; glycosidic linkage"],
  "pyq-2025-19": [
    "picric acid by H₂SO₄ then HNO₃; A = butan-2-ol, B = butan-2-one, C = butane",
    "picric acid by H₂SO₄ then HNO₃; A = 2-methylpropan-2-ol, B = propanone, C = propane",
    "picric acid by H₂SO₄ then HNO₃; A = butan-1-ol, B = butanal, C = butane",
    "picric acid by Br₂ water; A = butan-2-ol, B = butan-2-one, C = butan-2-ol"],
  // ---------- 2024 ----------
  "pyq-2024-1Aiii": ["phosgene; ethyl carbonate", "chlorine; ethyl chloride", "phosgene; diethyl ether", "carbon monoxide; ethyl carbonate"],
  "pyq-2024-1Aiv": ["diethyl ether; ethene", "ethene; diethyl ether", "ethyl hydrogen sulphate; ethanal", "ethanal; ethene"],
  "pyq-2024-2": [
    "(i) neutral FeCl₃  (ii) CH₃MgBr, then H₃O⁺",
    "(i) Na metal  (ii) NaBH₄",
    "(i) neutral FeCl₃  (ii) HCHO with conc. NaOH",
    "(i) Tollens' reagent  (ii) CH₃MgBr, then H₃O⁺"],
  "pyq-2024-4": [
    "(i) C₂H₅ONa (Williamson)  (ii) CHCl₃ + NaOH, then H⁺",
    "(i) Na in dry ether  (ii) CHCl₃ + NaOH, then H⁺",
    "(i) C₂H₅ONa (Williamson)  (ii) CO₂ + NaOH, then H⁺",
    "(i) aqueous KOH  (ii) Zn dust"],
  "pyq-2024-6": [
    "(i) bromobenzene, then Na in dry ether  (ii) heat with Ag powder",
    "(i) CH₃Cl with AlCl₃  (ii) heat with Ag powder",
    "(i) bromobenzene, then Na in dry ether  (ii) aqueous KOH",
    "(i) heat with soda lime  (ii) Zn dust and water to give ethane"],
  "pyq-2024-8i": [
    ["(a) the ether has no O–H  (b) I⁻ attacks the smaller methyl carbon (SN2)", "(a) ether mein O–H nahi  (b) I⁻ chhote methyl carbon par hamla karta hai (SN2)"],
    ["(a) the ether has no O–H  (b) ethyl iodide is unstable", "(a) ether mein O–H nahi  (b) ethyl iodide unstable hai"],
    ["(a) the ether is a stronger acid  (b) I⁻ attacks the smaller methyl carbon (SN2)", "(a) ether zyada strong acid hai  (b) I⁻ chhote methyl carbon par hamla karta hai (SN2)"],
    ["(a) sodium does not dissolve in ether  (b) methyl forms a very stable carbocation", "(a) sodium ether mein nahi ghulta  (b) methyl bahut stable carbocation banata hai"]],
  "pyq-2024-8iiOR": [
    "A = butan-2-ol, B = butanone, C = 2-methylbutan-2-ol",
    "A = butan-1-ol, B = butanal, C = pentan-2-ol",
    "A = butan-2-ol, B = butanone, C = pentan-2-one",
    "A = 2-methylpropan-1-ol, B = 2-methylpropanal, C = 3-methylbutan-2-ol"],
  "pyq-2024-10": [
    ["(i) resonance and bulk of the ring  (ii) to stop further oxidation to acid", "(i) ring ka resonance aur size  (ii) aage acid mein oxidation rokne ke liye"],
    ["(i) benzaldehyde has more α hydrogens  (ii) to stop further oxidation to acid", "(i) benzaldehyde mein zyada α hydrogen  (ii) aage acid mein oxidation rokne ke liye"],
    ["(i) resonance and bulk of the ring  (ii) ethanal would turn back into ethanol by itself", "(i) ring ka resonance aur size  (ii) ethanal apne aap wapas ethanol ban jata"],
    ["(i) the ring pulls no electrons and gives none  (ii) ethanal is explosive", "(i) ring na electron leti hai na deti hai  (ii) ethanal visphotak hai"]],
  "pyq-2024-13": [
    ["(a) diazonium salt + phenol  (b) C₂H₅NH₂ + CH₃COCl  (ii) aniline ties up AlCl₃", "(a) diazonium salt + phenol  (b) C₂H₅NH₂ + CH₃COCl  (ii) aniline AlCl₃ ko baandh leta hai"],
    ["(a) diazonium salt + CuCl  (b) C₂H₅NH₂ + CH₃COCl  (ii) aniline ties up AlCl₃", "(a) diazonium salt + CuCl  (b) C₂H₅NH₂ + CH₃COCl  (ii) aniline AlCl₃ ko baandh leta hai"],
    ["(a) diazonium salt + phenol  (b) C₂H₅NH₂ + CH₃Cl  (ii) aniline has no benzene ring", "(a) diazonium salt + phenol  (b) C₂H₅NH₂ + CH₃Cl  (ii) aniline mein benzene ring nahi"],
    ["(a) phenol + CHCl₃  (b) C₂H₅NH₂ + HNO₂  (ii) aniline is an acid", "(a) phenol + CHCl₃  (b) C₂H₅NH₂ + HNO₂  (ii) aniline acid hai"]],
  "pyq-2024-14": [
    ["vitamin D; milk curdles (denaturation); glucose + fructose, which are reducing", "vitamin D; doodh phat jata hai (denaturation); glucose + fructose, jo reducing hain"],
    ["vitamin A; milk curdles (denaturation); glucose + fructose, which are reducing", "vitamin A; doodh phat jata hai (denaturation); glucose + fructose, jo reducing hain"],
    ["vitamin D; milk turns clear (mutarotation); glucose + fructose, which are reducing", "vitamin D; doodh saaf ho jata hai (mutarotation); glucose + fructose, jo reducing hain"],
    ["vitamin C; milk curdles (denaturation); glucose + galactose", "vitamin C; doodh phat jata hai (denaturation); glucose + galactose"]],
  "pyq-2024-16": [
    "ethanal; ethanal oxime; silver mirror",
    "ethanol; ethyl hydroxylamine; no change",
    "ethanal; ethanal hydrazone; red precipitate of Cu₂O",
    "epoxyethane; ethanal oxime; silver mirror"],
  "pyq-2024-17i": [
    "(a) C₂H₅Cl, C₂H₅CN, C₂H₅CONH₂  (b) benzene, toluene, benzoic acid",
    "(a) C₂H₅Cl, C₂H₅CN, C₂H₅NH₂  (b) benzene, toluene, benzoic acid",
    "(a) C₂H₅Cl, C₂H₅NC, C₂H₅CONH₂  (b) benzene, chlorobenzene, phenol",
    "(a) C₂H₄, C₂H₅CN, CH₃CONH₂  (b) cyclohexanol, toluene, benzaldehyde"],
  "pyq-2024-17iiOR": [
    "(a) iodoform test  (b) Tollens' reagent  (c) Lucas reagent",
    "(a) Na metal  (b) Tollens' reagent  (c) Lucas reagent",
    "(a) iodoform test  (b) Na₂CO₃ solution  (c) Lucas reagent",
    "(a) Lucas reagent  (b) litmus paper  (c) iodoform test with 2-methylpropan-2-ol positive"],
  "pyq-2024-19": [
    "A = benzaldehyde, B = benzyl alcohol, C = sodium benzoate; (a) toluene, benzoic acid (b) propanone, oxime",
    "A = benzaldehyde, B = phenol, C = sodium benzoate; (a) toluene, benzoic acid (b) propanone, oxime",
    "A = acetophenone, B = benzyl alcohol, C = sodium phenoxide; (a) toluene, benzoic acid (b) propanone, oxime",
    "A = benzaldehyde, B = benzyl alcohol, C = sodium benzoate; (a) chlorobenzene, phenol (b) propanal, oxime"],
  // ---------- 2023 ----------
  "pyq-2023-1Ai": ["aldehyde; carboxylic acid", "ketone; carboxylic acid", "carboxylic acid; aldehyde", "ether; aldehyde"],
  "pyq-2023-1Aiv": ["propane; Clemmensen", "propan-2-ol; Clemmensen", "propane; Rosenmund", "propene; Wolff–Kishner"],
  "pyq-2023-1C": [
    "phenol: azo dye; insulin: globular protein",
    "phenol: globular protein; insulin: azo dye",
    "phenol: hexadentate ligand; insulin: globular protein",
    "phenol: azo dye; insulin: hexane + heptane"],
  "pyq-2023-4": [
    "(i) C₂H₅OH  (ii) C₆H₅NH₂",
    "(i) C₂H₄  (ii) C₆H₅NH₂",
    "(i) C₂H₅OH  (ii) C₆H₅CN",
    "(i) C₂H₅OC₂H₅  (ii) C₆H₆"],
  "pyq-2023-5": [
    ["(i) the large ring of arylamine resists water  (ii) N is less electronegative than O", "(i) arylamine ka bada ring paani se door rehta hai  (ii) N, O se kam electronegative hai"],
    ["(i) arylamine has no nitrogen lone pair at all  (ii) N is less electronegative than O", "(i) arylamine mein nitrogen ka lone pair hota hi nahi  (ii) N, O se kam electronegative hai"],
    ["(i) the large ring of arylamine resists water  (ii) N is more electronegative than O", "(i) arylamine ka bada ring paani se door rehta hai  (ii) N, O se zyada electronegative hai"],
    ["(i) alkylamines are ionic solids  (ii) methyl alcohol has no lone pair", "(i) alkylamine ionic solid hain  (ii) methyl alcohol mein lone pair nahi"]],
  "pyq-2023-8i": [
    "(a) HCHO + CH₃MgBr, then H₃O⁺  (b) C₂H₅ONa + C₂H₅Br",
    "(a) CH₃CHO + CH₃MgBr, then H₃O⁺  (b) C₂H₅ONa + C₂H₅Br",
    "(a) HCHO + CH₃MgBr, then H₃O⁺  (b) C₂H₅ONa + CH₃Br",
    "(a) CH₃COCH₃ + CH₃MgBr, then H₃O⁺  (b) C₂H₅ONa + H₂O"],
  "pyq-2023-8iiOR": [
    "A = ethanol, B = diethyl ether, C = propanenitrile, D = propanoic acid",
    "A = methoxymethane, B = diethyl ether, C = propanenitrile, D = propanoic acid",
    "A = ethanol, B = ethene, C = ethanenitrile, D = ethanoic acid",
    "A = ethanol, B = diethyl ether, C = ethyl isocyanide, D = ethanoic acid"],
  "pyq-2023-10": [
    "A = benzoic acid, B = benzoyl chloride, C = benzaldehyde, D = benzoin",
    "A = benzoic acid, B = benzoyl chloride, C = benzyl alcohol, D = benzoin",
    "A = phthalic acid, B = chlorobenzene, C = benzene, D = biphenyl",
    "A = benzoic acid, B = benzoyl chloride, C = benzaldehyde, D = benzyl benzoate"],
  "pyq-2023-13": [
    "(i) diazonium salt + CuCl/HCl  (ii) 2RX + 2Na (dry ether)  (iii) RBr + NaI (acetone)",
    "(i) diazonium salt + Cu powder with NaOH  (ii) ArX + RX + 2Na  (iii) RBr + AgF",
    "(i) diazonium salt + H₂O  (ii) 2RX + 2Na (dry ether)  (iii) RBr + NaI (acetone)",
    "(i) diazonium salt + CuCl/HCl  (ii) RX + Mg (dry ether)  (iii) RBr + KCN"],
  "pyq-2023-14": [
    ["maltose / sucrose; protein loses its folded shape; vitamin C / vitamin A", "maltose / sucrose; protein apna mudha aakaar kho deta hai; vitamin C / vitamin A"],
    ["sucrose / maltose; protein loses its folded shape; vitamin C / vitamin A", "sucrose / maltose; protein apna mudha aakaar kho deta hai; vitamin C / vitamin A"],
    ["maltose / sucrose; every peptide bond breaks; vitamin C / vitamin A", "maltose / sucrose; har peptide bond toot jata hai; vitamin C / vitamin A"],
    ["maltose / sucrose; protein loses its folded shape; vitamin K / vitamin B₁", "maltose / sucrose; protein apna mudha aakaar kho deta hai; vitamin K / vitamin B₁"]],
  "pyq-2023-16": [
    ["resonance in phenoxide; ethanol gives a CH₃CO compound; ethers form explosive peroxides", "phenoxide mein resonance; ethanol CH₃CO compound deta hai; ether visphotak peroxide banate hain"],
    ["resonance in alkoxide; ethanol gives a CH₃CO compound; ethers form explosive peroxides", "alkoxide mein resonance; ethanol CH₃CO compound deta hai; ether visphotak peroxide banate hain"],
    ["resonance in phenoxide; methanol is not an alcohol; ethers form explosive peroxides", "phenoxide mein resonance; methanol alcohol nahi hai; ether visphotak peroxide banate hain"],
    ["resonance in phenoxide; ethanol gives a CH₃CO compound; ethers turn into water", "phenoxide mein resonance; ethanol CH₃CO compound deta hai; ether paani ban jate hain"]],
  "pyq-2023-17i": [
    "(a) CH₃CONH₂, CH₃NH₂, CH₃NC  (b) CH₃CN, C₂H₅NH₂, C₂H₅OH",
    "(a) CH₃CONH₂, C₂H₅NH₂, C₂H₅NC  (b) CH₃CN, C₂H₅NH₂, C₂H₅OH",
    "(a) CH₃CONH₂, CH₃NH₂, CH₃CN  (b) CH₃NC, (CH₃)₂NH, CH₃OH",
    "(a) CH₃COONH₄, CH₄, CHCl₃  (b) CH₃CN, CH₃COOH, CH₃CHO"],
  "pyq-2023-17iiOR": [
    "(a) AgCN  (b) NaNO₂ + HCl, 273–278 K  (c) warm with water",
    "(a) KCN  (b) NaNO₂ + HCl, 273–278 K  (c) warm with water",
    "(a) AgCN  (b) NaNO₃ + H₂SO₄  (c) warm with water",
    "(a) AgCN  (b) NaNO₂ + HCl, 273–278 K  (c) H₃PO₂"],
  "pyq-2023-19": [
    "HVZ gives 2-bromopropanoic acid; aldol gives but-2-enal on heating; urotropine is (CH₂)₆N₄",
    "HVZ gives 3-bromopropanoic acid; aldol gives but-2-enal on heating; urotropine is (CH₂)₆N₄",
    "HVZ gives 2-bromopropanoic acid; aldol gives ethanol and ethanoic acid; urotropine is (CH₂)₆N₄",
    "HVZ gives 2-bromopropanoic acid; aldol gives but-2-enal on heating; urotropine is CH₂=NH"]
};

// ISC Class 12 Chemistry 2022 Semester 2: organic questions. Loaded after pyq-options.js.

pyq("2022s2", "1(iii)", 1, "co-redox",
  ["Benzaldehyde undergoes ______ substitution at ______ position.", "Benzaldehyde ______ substitution ______ position par karta hai."],
  [["Electrophilic; meta.", "Electrophilic; meta."],
   ["The CHO group pulls electrons out of the ring, mostly from the ortho and para positions, so the electrophile goes meta.", "CHO group ring se electron kheenchta hai, zyaadatar ortho aur para se, isliye electrophile meta par jata hai."]],
  [["The CHO group is electron withdrawing.", "CHO group electron kheenchne wala hai.", arom("CHO"), "–R, –I"],
   ["Ortho and para positions become poorer in electrons.", "Ortho aur para par electron kam ho jate hain.", arom("CHO", "δ+", "δ+"), "o, p: δ+"],
   ["So the electrophile attacks the meta position.", "Isliye electrophile meta par hamla karta hai.", arom("CHO", "", "", "NO₂"), "m-nitrobenzaldehyde"]]);

pyq("2022s2", "2(ii)", 1, "co-aldol",
  ["Benzaldehyde heated with alcoholic potassium cyanide gives:<br>(a) C₆H₅CH(OH)CN (b) C₆H₅CH(OH)COC₆H₅ (c) C₆H₅CH(OH)COOH (d) C₆H₅CH(OH)CH(OH)C₆H₅",
   "Benzaldehyde ko alcoholic potassium cyanide ke saath garam karne par milta hai:<br>(a) C₆H₅CH(OH)CN (b) C₆H₅CH(OH)COC₆H₅ (c) C₆H₅CH(OH)COOH (d) C₆H₅CH(OH)CH(OH)C₆H₅"],
  [["(b) Benzoin, C₆H₅CH(OH)COC₆H₅.", "(b) Benzoin, C₆H₅CH(OH)COC₆H₅."],
   ["2C₆H₅CHO —alc. KCN→ C₆H₅CH(OH)COC₆H₅ (benzoin condensation)", "2C₆H₅CHO —alc. KCN→ C₆H₅CH(OH)COC₆H₅ (benzoin condensation)"]],
  [["Two molecules of benzaldehyde are needed.", "Benzaldehyde ke do molecule chahiye.", apart("C₆H₅CHO C₆H₅CHO"), "2C₆H₅CHO"],
   ["Cyanide helps them join carbon to carbon, and then leaves.", "Cyanide unhe carbon se carbon jodne mein madad karta hai, phir nikal jata hai.", row("C₆H₅ CHOH CO C₆H₅"), "benzoin"]]);

pyq("2022s2", "2(iii)", 1, "am-tests",
  ["Ethylamine reacts with nitrous acid to form:<br>(a) Methyl alcohol (b) Ethyl alcohol (c) Ethane (d) Ethyl nitrite",
   "Ethylamine nitrous acid se banata hai:<br>(a) Methyl alcohol (b) Ethyl alcohol (c) Ethane (d) Ethyl nitrite"],
  [["(b) Ethyl alcohol.", "(b) Ethyl alcohol."], ["C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O", "C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O"]],
  [["A primary aliphatic amine gives a very unstable diazonium ion.", "Primary aliphatic amine bahut unstable diazonium ion deta hai.", row("CH₃ CH₂ N₂⁺"), "C₂H₅N₂⁺"],
   ["Nitrogen leaves at once and water adds.", "Nitrogen turant nikalti hai aur paani judta hai.", row("CH₃ CH₂ OH"), "C₂H₅OH + N₂↑"]]);

pyq("2022s2", "4", 2, "co-aldol",
  ["Write equations to illustrate: (a) aldol condensation (b) HVZ reaction.", "Equation likho: (a) aldol condensation (b) HVZ reaction."],
  [["(a) 2CH₃CHO —dil. NaOH→ CH₃CH(OH)CH₂CHO —heat→ CH₃CH=CHCHO + H₂O", "(a) 2CH₃CHO —dil. NaOH→ CH₃CH(OH)CH₂CHO —heat→ CH₃CH=CHCHO + H₂O"],
   ["(b) RCH₂COOH —(1) Br₂/red P (2) H₂O→ RCH(Br)COOH + HBr", "(b) RCH₂COOH —(1) Br₂/red P (2) H₂O→ RCH(Br)COOH + HBr"]],
  [["(a) Dilute alkali removes an α hydrogen from ethanal.", "(a) Dilute alkali ethanal se α hydrogen nikalta hai.", row("CH₂⁻ CH O", "-="), "enolate"],
   ["It attacks a second ethanal and forms a β-hydroxy aldehyde.", "Woh doosre ethanal par hamla karke β-hydroxy aldehyde banata hai.", row("CH₃ CHOH CH₂ CHO"), "aldol"],
   ["Heating removes water.", "Garam karne par paani nikalta hai.", row("CH₃ CH CH CHO", "-=-"), "but-2-enal"],
   ["(b) HVZ puts a halogen on the α carbon of a carboxylic acid.", "(b) HVZ carboxylic acid ke α carbon par halogen lagata hai.", row("R CHBr CO OH"), "α-bromo acid"]]);

pyq("2022s2", "4 OR", 2, "co-acidrxn",
  ["Convert, giving equations: (a) acetone to iodoform (b) acetic acid to methane.", "Equation ke saath badlo: (a) acetone se iodoform (b) acetic acid se methane."],
  [["(a) CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃COONa + 3NaI + 3H₂O", "(a) CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃COONa + 3NaI + 3H₂O"],
   ["(b) CH₃COOH —NaOH→ CH₃COONa —NaOH + CaO, heat→ CH₄ + Na₂CO₃", "(b) CH₃COOH —NaOH→ CH₃COONa —NaOH + CaO, heat→ CH₄ + Na₂CO₃"]],
  [["(a) Three iodine atoms replace the hydrogens of one methyl group.", "(a) Ek methyl ke teeno hydrogen iodine se badalte hain.", row("CH₃ CO CI₃"), "CH₃COCI₃"],
   ["Alkali breaks off CI₃ as iodoform.", "Alkali CI₃ ko iodoform bana kar tod deta hai.", apart("CH₃COONa CHI₃"), "CHI₃↓ yellow"],
   ["(b) The acid is turned into its sodium salt.", "(b) Acid ko sodium salt banao.", row("CH₃ CO ONa"), "CH₃COONa"],
   ["Soda lime removes the carboxylate carbon.", "Soda lime carboxylate wala carbon nikal deta hai.", apart("CH₄ Na₂CO₃"), "CH₄ + Na₂CO₃"]]);

pyq("2022s2", "5", 2, "bio-protein",
  ["What is a peptide bond? Illustrate its formation with an example.", "Peptide bond kya hai? Ek example se uska banna dikhao."],
  [["The amide linkage –CO–NH– formed between the COOH of one amino acid and the NH₂ of another, with loss of water.", "Ek amino acid ke COOH aur doosre ke NH₂ ke beech paani nikal kar bana amide linkage –CO–NH–."],
   ["H₂NCH₂COOH + H₂NCH(CH₃)COOH → H₂NCH₂CONHCH(CH₃)COOH + H₂O (glycylalanine)", "H₂NCH₂COOH + H₂NCH(CH₃)COOH → H₂NCH₂CONHCH(CH₃)COOH + H₂O (glycylalanine)"]],
  [["Glycine offers its COOH, alanine its NH₂.", "Glycine apna COOH deta hai, alanine apna NH₂.", apart("Gly–COOH H₂N–Ala"), "glycine + alanine"],
   ["Water is removed and the two join.", "Paani nikalta hai aur dono jud jate hain.", row("H₂NCH₂ CO NH CHCH₃ COOH"), "–CO–NH– peptide bond"]]);

pyq("2022s2", "6", 2, "am-tests",
  ["CH₃NH₂ + CHCl₃ + 3KOH(alc.) —heat→ ______ + 3KCl + 3H₂O. (a) Complete the reaction. (b) Name it.", "CH₃NH₂ + CHCl₃ + 3KOH(alc.) —heat→ ______ + 3KCl + 3H₂O. (a) Reaction poora karo. (b) Naam batao."],
  [["(a) CH₃NC, methyl isocyanide", "(a) CH₃NC, methyl isocyanide"], ["(b) Carbylamine reaction (a test for primary amines)", "(b) Carbylamine reaction (primary amine ka test)"]],
  [["Chloroform and alkali give dichlorocarbene, which the amine attacks.", "Chloroform aur alkali se dichlorocarbene banta hai, jis par amine hamla karta hai.", apart("CH₃NH₂ CCl₂"), ":CCl₂", [["p0", "p1"]]],
   ["Two HCl are removed.", "Do HCl nikalte hain.", row("CH₃ N C", "-#"), "CH₃NC"]]);

pyq("2022s2", "7", 2, "x-everyday",
  ["(i) Name a compound that can be used as an antiseptic as well as a disinfectant. (ii) What are artificial sweetening agents? Give one example.", "(i) Ek compound jo antiseptic bhi ho aur disinfectant bhi. (ii) Artificial sweetening agent kya hain? Ek example do."],
  [["(i) Phenol: about 0.2% solution is antiseptic, about 1% is disinfectant.", "(i) Phenol: lagbhag 0.2% solution antiseptic, lagbhag 1% disinfectant."],
   ["(ii) Substances that sweeten food without being sugar, adding few or no calories, e.g. saccharin, aspartame.", "(ii) Cheeni na hote hue khaana meetha karne wale padarth, bahut kam ya zero calorie, jaise saccharin, aspartame."]],
  [["(i) The strength of the solution decides the use of phenol.", "(i) Solution ki taakat phenol ka use tay karti hai.", arom("OH"), "0.2%: antiseptic, 1%: disinfectant"],
   ["(ii) Saccharin and aspartame taste far sweeter than sucrose.", "(ii) Saccharin aur aspartame sucrose se kahin zyada meethe hain.", apart("Saccharin Aspartame"), "artificial sweeteners"]]);

pyq("2022s2", "9", 3, "am-tests",
  ["Give a balanced equation for: (i) aniline and bromine water (ii) ethylamine and ethyl bromide.", "Balanced equation do: (i) aniline aur bromine water (ii) ethylamine aur ethyl bromide."],
  [["(i) C₆H₅NH₂ + 3Br₂ → 2,4,6-tribromoaniline + 3HBr", "(i) C₆H₅NH₂ + 3Br₂ → 2,4,6-tribromoaniline + 3HBr"],
   ["(ii) C₂H₅NH₂ + C₂H₅Br → (C₂H₅)₂NH + HBr (with more halide, (C₂H₅)₃N and the quaternary salt also form)", "(ii) C₂H₅NH₂ + C₂H₅Br → (C₂H₅)₂NH + HBr (zyada halide se (C₂H₅)₃N aur quaternary salt bhi bante hain)"]],
  [["(i) The strongly activated ring takes three bromine atoms.", "(i) Bahut activated ring teen bromine leti hai.", arom("NH₂", "Br", "Br", "Br"), "white ppt"],
   ["(ii) The nitrogen lone pair attacks the carbon of ethyl bromide.", "(ii) Nitrogen ka lone pair ethyl bromide ke carbon par hamla karta hai.", apart("C₂H₅NH₂ C₂H₅ Br"), "alkylation", [["p0", "p1"]]],
   ["A secondary amine forms.", "Secondary amine banta hai.", row("C₂H₅ NH C₂H₅"), "(C₂H₅)₂NH"]]);

pyq("2022s2", "10", 3, "co-redox",
  ["Give one chemical test to distinguish: (i) formaldehyde and acetaldehyde (ii) benzaldehyde and acetic acid.", "Ek chemical test se pehchano: (i) formaldehyde aur acetaldehyde (ii) benzaldehyde aur acetic acid."],
  [["(i) Iodoform test: acetaldehyde gives yellow CHI₃, formaldehyde does not.", "(i) Iodoform test: acetaldehyde peela CHI₃ deta hai, formaldehyde nahi."],
   ["(ii) NaHCO₃: acetic acid gives effervescence of CO₂, benzaldehyde does not.", "(ii) NaHCO₃: acetic acid se CO₂ ke bulbule, benzaldehyde se nahi."]],
  [["(i) Acetaldehyde has the CH₃CO group.", "(i) Acetaldehyde mein CH₃CO group hai.", row("CH₃ CH O", "-="), "CHI₃↓"],
   ["Formaldehyde has no methyl group.", "Formaldehyde mein methyl nahi.", row("H CH O", "-="), "no CHI₃"],
   ["(ii) Only the acid releases CO₂.", "(ii) Sirf acid CO₂ nikalta hai.", row("CH₃ CO OH"), "CO₂↑"],
   ["The aldehyde shows no bubbles.", "Aldehyde se bulbule nahi.", arom("CHO"), "no reaction"]]);

Object.assign(PYQ_OPTIONS, {
  "pyq-2022s2-1iii": ["electrophilic; meta", "nucleophilic; meta", "electrophilic; ortho and para", "nucleophilic; ortho and para"],
  "pyq-2022s2-4": [
    "(a) 2CH₃CHO with dil. NaOH  (b) acid + Br₂ with red P, then water",
    "(a) 2HCHO with conc. NaOH  (b) acid + Br₂ with red P, then water",
    "(a) 2CH₃CHO with dil. NaOH  (b) acid + SOCl₂",
    "(a) C₆H₅CHO with alc. KCN  (b) sodium salt of acid heated with soda lime"],
  "pyq-2022s2-4OR": [
    "(a) I₂ with NaOH  (b) NaOH, then heat with soda lime",
    "(a) I₂ with NaOH  (b) LiAlH₄",
    "(a) KI solution alone  (b) NaOH, then heat with soda lime",
    "(a) HI with red P  (b) conc. H₂SO₄, heat"],
  "pyq-2022s2-5": [
    ["–CO–NH– formed between two amino acids with loss of water", "do amino acid ke beech paani nikal kar bana –CO–NH–"],
    ["–C–O–C– formed between two sugars with loss of water", "do sugar ke beech paani nikal kar bana –C–O–C–"],
    ["–CO–NH– formed between two amino acids with loss of CO₂", "do amino acid ke beech CO₂ nikal kar bana –CO–NH–"],
    ["a hydrogen bond between two peptide chains", "do peptide chain ke beech hydrogen bond"]],
  "pyq-2022s2-6": ["CH₃NC; carbylamine reaction", "CH₃CN; carbylamine reaction", "CH₃NC; Reimer–Tiemann reaction", "CH₃Cl; Hofmann reaction"],
  "pyq-2022s2-7": [
    ["phenol; sweeteners without sugar, such as saccharin", "phenol; cheeni ke bina meetha karne wale, jaise saccharin"],
    ["ethanol; sweeteners without sugar, such as saccharin", "ethanol; cheeni ke bina meetha karne wale, jaise saccharin"],
    ["phenol; natural sugars such as sucrose", "phenol; natural sugar jaise sucrose"],
    ["aspirin; food preservatives such as sodium benzoate", "aspirin; food preservative jaise sodium benzoate"]],
  "pyq-2022s2-9": [
    "(i) 2,4,6-tribromoaniline  (ii) (C₂H₅)₂NH",
    "(i) m-bromoaniline  (ii) (C₂H₅)₂NH",
    "(i) 2,4,6-tribromoaniline  (ii) C₂H₅CONHC₂H₅",
    "(i) bromobenzene  (ii) C₄H₁₀"],
  "pyq-2022s2-10": [
    "(i) iodoform test  (ii) NaHCO₃ solution",
    "(i) Tollens' reagent  (ii) NaHCO₃ solution",
    "(i) iodoform test  (ii) 2,4-DNP only on acetic acid",
    "(i) NaHCO₃ solution  (ii) iodoform test"]
});

// ISC Class 12 Chemistry 2022 Semester 1 (all multiple choice): organic questions.
{
// all are 1 mark; the four options are the paper's own
const mcq = (no, topic, en, hi, opts, ans, steps, note, optsHi) => pyq("2022s1", no, 1, topic,
  [`${en}<br>${opts.map((o, i) => `(${"abcd"[i]}) ${o}`).join(" ")}`, `${hi}<br>${(optsHi || opts).map((o, i) => `(${"abcd"[i]}) ${o}`).join(" ")}`], ans, steps, note);
const same = t => [t, t];

mcq("6", "rx-sn", "When ethyl chloride is heated with alcoholic AgCN, the main product is:", "Ethyl chloride ko alcoholic AgCN ke saath garam karne par main product:",
  ["Ethyl isocyanide", "Ethyl cyanide", "Ethyl nitrate", "Ethyl amine"],
  [same("(a) Ethyl isocyanide."), same("C₂H₅Cl + AgCN → C₂H₅NC + AgCl")],
  [["AgCN is mainly covalent: the carbon is held by silver, so nitrogen attacks.", "AgCN zyaadatar covalent hai: carbon silver se bandha hai, isliye nitrogen hamla karta hai.", apart("AgCN C₂H₅ Cl"), "ambident nucleophile", [["p0", "p1"]]],
   ["Ethyl isocyanide forms.", "Ethyl isocyanide banta hai.", row("CH₃ CH₂ N C", "--#"), "C₂H₅NC"]]);

mcq("7", "phenol", "Phenol with excess bromine water gives a white precipitate of:", "Phenol zyada bromine water se safed precipitate deta hai:",
  ["m-Bromophenol", "o- and p-Bromophenol", "3,5-Dibromophenol", "2,4,6-Tribromophenol"],
  [same("(d) 2,4,6-Tribromophenol."), same("C₆H₅OH + 3Br₂(aq) → C₆H₂Br₃OH↓ + 3HBr")],
  [["OH makes the ring very rich in electrons, mostly at ortho and para.", "OH ring ko electron se bhar deta hai, khaaskar ortho aur para par.", arom("OH"), "o, p activated"],
   ["In water all three positions are brominated at once.", "Paani mein teeno jagah ek saath bromine judta hai.", arom("OH", "Br", "Br", "Br"), "2,4,6-tribromophenol"]]);

mcq("13", "co-redox", "The haloform reaction does not take place with:", "Haloform reaction kiske saath nahi hota?",
  ["Propanone", "2-Propanol", "Ethanol", "Methanol"],
  [same("(d) Methanol."), ["It has neither a CH₃CO group nor a CH₃CH(OH) group.", "Isme na CH₃CO group hai, na CH₃CH(OH)."]],
  [["The haloform reaction needs a methyl group next to C=O, or next to a CH(OH).", "Haloform ke liye C=O ya CH(OH) ke bagal mein methyl chahiye.", row("CH₃ CO CH₃"), "CH₃CO–"],
   ["Methanol has only one carbon, so it cannot qualify.", "Methanol mein ek hi carbon hai, isliye shart poori nahi hoti.", row("CH₃ OH"), "no haloform"]]);

mcq("15", "banana", "Formaldehyde with CH₃MgI forms an addition product which on hydrolysis gives:", "Formaldehyde CH₃MgI se addition product banata hai, jo hydrolysis par deta hai:",
  ["Ethyl iodide", "Methyl alcohol", "Methyl iodide", "Ethyl alcohol"],
  [same("(d) Ethyl alcohol."), same("HCHO + CH₃MgI → CH₃CH₂OMgI → CH₃CH₂OH")],
  [["The methyl group of the Grignard reagent attacks the carbonyl carbon.", "Grignard ka methyl carbonyl carbon par hamla karta hai.", mol("c:CH₂@2,1.4 o:O@3.4,1.4 m:CH₃@0.4,1.4", "c=o"), "HCHO + CH₃MgI", [["m", "c"]]],
   ["Hydrolysis gives a two carbon alcohol.", "Hydrolysis se do carbon wala alcohol.", mol("c:CH₂@2,1.4 o:OH@3.4,1.4 m:CH₃@0.4,1.4", "c-o m-c"), "C₂H₅OH"]]);

mcq("18", "ether", "Acetyl chloride heated with diethyl ether and anhydrous ZnCl₂ gives:", "Acetyl chloride ko diethyl ether aur anhydrous ZnCl₂ ke saath garam karne par milta hai:",
  ["Ethyl alcohol and acetic acid", "Methyl chloride and methyl alcohol", "Methyl acetate and methyl alcohol", "Ethyl acetate and ethyl chloride"],
  [same("(d) Ethyl acetate and ethyl chloride."), same("C₂H₅OC₂H₅ + CH₃COCl —ZnCl₂→ CH₃COOC₂H₅ + C₂H₅Cl")],
  [["ZnCl₂ helps to break one C–O bond of the ether.", "ZnCl₂ ether ka ek C–O bond todne mein madad karta hai.", apart("C₂H₅OC₂H₅ CH₃COCl"), "ZnCl₂"],
   ["The acetyl group takes the oxygen side, chlorine takes the other ethyl.", "Acetyl group oxygen wale hisse se judta hai, chlorine doosre ethyl se.", apart("CH₃COOC₂H₅ C₂H₅Cl"), "ester + halide"]],
  undefined, ["Ethyl alcohol aur acetic acid", "Methyl chloride aur methyl alcohol", "Methyl acetate aur methyl alcohol", "Ethyl acetate aur ethyl chloride"]);

mcq("21", "hc-alkenes", "Anti-Markovnikov addition of HBr is not observed in:", "HBr ka anti-Markovnikov addition kisme nahi dikhta?",
  ["Propene", "But-1-ene", "But-2-ene", "Pent-1-ene"],
  [same("(c) But-2-ene."), ["It is symmetrical: Br on either carbon of the double bond gives the same compound.", "Yeh symmetrical hai: double bond ke kisi bhi carbon par Br lage, compound ek hi."]],
  [["In propene the two carbons of the double bond are different.", "Propene mein double bond ke dono carbon alag hain.", row("CH₃ CH CH₂", "-="), "Markovnikov / anti"],
   ["In but-2-ene they are alike, so there is no choice to make.", "But-2-ene mein dono ek jaise hain, isliye koi chunav nahi.", row("CH₃ CH CH CH₃", "-=-"), "only 2-bromobutane"]]);

mcq("22", "phenol", "Phenol treated with zinc dust gives:", "Phenol zinc dust se deta hai:",
  ["Benzoic acid", "Benzaldehyde", "Benzene", "Toluene"],
  [same("(c) Benzene."), same("C₆H₅OH + Zn → C₆H₆ + ZnO")],
  [["Zinc takes the oxygen away from phenol.", "Zinc phenol se oxygen le leta hai.", arom("OH"), "C₆H₅OH + Zn"],
   ["Benzene is left.", "Benzene bachta hai.", arom(""), "C₆H₆ + ZnO"]]);

mcq("25", "co", "Excess ethanol heated with conc. H₂SO₄ at 413 K gives:", "Zyada ethanol ko conc. H₂SO₄ ke saath 413 K par garam karne par:",
  ["Diethyl sulphate", "Ethyl hydrogen sulphate", "Ethoxyethane", "Ethene"],
  [same("(c) Ethoxyethane."), same("2C₂H₅OH —H₂SO₄, 413 K→ C₂H₅OC₂H₅ + H₂O")],
  [["One ethanol is protonated.", "Ek ethanol par proton lagta hai.", row("CH₃ CH₂ OH₂⁺"), "C₂H₅OH₂⁺"],
   ["A second ethanol attacks it, and an ether forms.", "Doosra ethanol us par hamla karta hai aur ether banta hai.", row("C₂H₅ O C₂H₅"), "C₂H₅OC₂H₅"]]);

mcq("27(i)", "rx-elim", "An alkyl halide reacts with sodium metal in dry ether. This reaction is:", "Alkyl halide dry ether mein sodium se react karta hai. Yeh reaction hai:",
  ["Frankland reaction", "Sandmeyer reaction", "Wurtz reaction", "Kolbe reaction"],
  [same("(c) Wurtz reaction."), same("2RX + 2Na → R–R + 2NaX")],
  [["Sodium removes the halogen from two molecules.", "Sodium do molecule se halogen nikalta hai.", apart("RX 2Na RX"), "dry ether"],
   ["The two alkyl groups join.", "Dono alkyl group jud jate hain.", row("R R"), "R–R + 2NaX"]]);

mcq("27(ii)", "rx-elim", "Compound ‘A’ with sodium in dry ether gives 2,2,3,3-tetramethylbutane. ‘A’ is:", "Compound ‘A’ dry ether mein sodium se 2,2,3,3-tetramethylbutane deta hai. ‘A’ hai:",
  ["tert-Butyl chloride", "sec-Butyl chloride", "Isobutyl chloride", "n-Butyl chloride"],
  [same("(a) tert-Butyl chloride."), same("2(CH₃)₃CCl + 2Na → (CH₃)₃C–C(CH₃)₃ + 2NaCl")],
  [["Cut the product in the middle: each half is a tert-butyl group.", "Product ko beech se kaato: har aadha hissa tert-butyl group hai.", row("(CH₃)₃C C(CH₃)₃"), "2 × (CH₃)₃C–"],
   ["So the starting halide is tert-butyl chloride.", "Isliye shuruaati halide tert-butyl chloride hai.", row("(CH₃)₃C Cl"), "(CH₃)₃CCl"]],
  ["In real laboratories a tertiary halide with sodium mostly gives elimination, not this coupling. The question expects the coupling.", "Asli lab mein tertiary halide sodium se zyaadatar elimination deta hai, yeh coupling nahi. Sawaal coupling hi expect karta hai."]);

mcq("29(i)", "rx-aryl", "Chlorobenzene is fused with aqueous NaOH at 623 K and 300 atm, then treated with dilute HCl. The organic product is:", "Chlorobenzene ko 623 K aur 300 atm par aqueous NaOH ke saath, phir dilute HCl se. Organic product:",
  ["Phenol", "Sodium phenoxide", "Benzene", "Cyclohexyl chloride"],
  [same("(a) Phenol."), same("C₆H₅Cl —NaOH, 623 K, 300 atm→ C₆H₅ONa —HCl→ C₆H₅OH")],
  [["Hot alkali under pressure first gives sodium phenoxide.", "Garam alkali pressure mein pehle sodium phenoxide deta hai.", arom("ONa"), "C₆H₅ONa"],
   ["Dilute HCl frees the phenol.", "Dilute HCl phenol ko azaad karta hai.", arom("OH"), "C₆H₅OH"]]);

mcq("29(ii)", "rx-aryl", "Chlorobenzene → (NaOH, 623 K, 300 atm) → (dil. HCl). This process is called:", "Chlorobenzene → (NaOH, 623 K, 300 atm) → (dil. HCl). Is process ka naam:",
  ["Williamson synthesis", "Dow's process", "Rosenmund reduction", "Kolbe reaction"],
  [same("(b) Dow's process.")],
  [["Industry uses these drastic conditions because the C–Cl bond on a ring is strong.", "Ring ka C–Cl bond mazboot hai, isliye industry itni kadi conditions lagati hai.", arom("Cl"), "623 K, 300 atm"],
   ["The method of making phenol this way is Dow's process.", "Is tarah phenol banane ka tareeka Dow process hai.", arom("OH"), "Dow's process"]]);

mcq("31(i)", "hc-alkenes", "Ethene reacts with HBr to form compound (X). (X) is:", "Ethene HBr se compound (X) banata hai. (X) hai:",
  ["C₂H₆", "C₂H₅Br", "CH₃Br", "C₂H₄Br₂"],
  [same("(b) C₂H₅Br."), same("CH₂=CH₂ + HBr → CH₃CH₂Br")],
  [["The double bond takes H and Br.", "Double bond H aur Br leta hai.", row("CH₂ CH₂", "="), "CH₂=CH₂ + HBr"],
   ["Bromoethane forms.", "Bromoethane banta hai.", row("CH₃ CH₂ Br"), "X: C₂H₅Br"]]);

mcq("31(ii)", "ether", "(X) = C₂H₅Br reacts with sodium ethoxide to form (Y) and sodium bromide. (Y) is:", "(X) = C₂H₅Br sodium ethoxide se (Y) aur sodium bromide deta hai. (Y) hai:",
  ["CH₃OH", "C₂H₅OH", "CH₃OCH₃", "C₂H₅OC₂H₅"],
  [same("(d) C₂H₅OC₂H₅."), same("C₂H₅Br + C₂H₅ONa → C₂H₅OC₂H₅ + NaBr (Williamson)")],
  [["Ethoxide attacks the carbon that carries Br.", "Ethoxide Br wale carbon par hamla karta hai.", apart("C₂H₅O⁻ C₂H₅ Br"), "SN2", [["p0", "p1"]]],
   ["Diethyl ether forms.", "Diethyl ether banta hai.", row("C₂H₅ O C₂H₅"), "Y: C₂H₅OC₂H₅"]]);

mcq("33(i)", "co-acidrxn", "Silver acetate is refluxed with bromine in carbon tetrachloride. The products are:", "Silver acetate ko CCl₄ mein bromine ke saath reflux karne par products:",
  ["Ethane, silver bromide and water", "Ethanoyl bromide and silver", "Ethanoic acid and silver bromide", "Bromomethane, silver bromide and carbon dioxide"],
  [same("(d) CH₃Br, AgBr, CO₂."), same("CH₃COOAg + Br₂ —CCl₄, heat→ CH₃Br + AgBr + CO₂")],
  [["Silver takes one bromine away as AgBr.", "Silver ek bromine AgBr bana kar le leta hai.", apart("CH₃COOAg Br₂"), "CCl₄, heat"],
   ["CO₂ leaves, and the other bromine joins the methyl group.", "CO₂ nikalti hai aur doosra bromine methyl se judta hai.", apart("CH₃Br AgBr CO₂"), "one carbon less"]],
  undefined, ["Ethane, silver bromide aur paani", "Ethanoyl bromide aur silver", "Ethanoic acid aur silver bromide", "Bromomethane, silver bromide aur carbon dioxide"]);

mcq("33(ii)", "co-acidrxn", "A silver carboxylate with bromine gives an alkyl bromide with one carbon less. This is the:", "Silver carboxylate bromine se ek carbon kam wala alkyl bromide deta hai. Yeh hai:",
  ["Finkelstein reaction", "Swarts reaction", "Hunsdiecker reaction", "Sandmeyer reaction"],
  [same("(c) Hunsdiecker reaction."), same("RCOOAg + Br₂ → RBr + CO₂ + AgBr")],
  [["Start with the silver salt of an acid.", "Acid ke silver salt se shuru.", row("R CO OAg"), "RCOOAg"],
   ["Bromine removes CO₂ and gives the alkyl bromide.", "Bromine CO₂ nikal kar alkyl bromide deta hai.", row("R Br"), "Hunsdiecker"]]);

mcq("35(i)", "phenol", "Which reagent distinguishes phenol from ethyl alcohol?", "Kaunsa reagent phenol aur ethyl alcohol mein fark batata hai?",
  ["Solid PCl₅", "Dry sodium metal", "Neutral FeCl₃", "Acetyl chloride in presence of pyridine"],
  [same("(c) Neutral FeCl₃."), ["Phenol gives a violet colour. Both compounds react with PCl₅-type reagents, sodium and acetyl chloride in ways that do not give a clear single test.", "Phenol violet rang deta hai. Sodium aur acetyl chloride dono se react karte hain, isliye saaf pehchan nahi."]],
  [["Phenol forms a coloured complex with Fe³⁺.", "Phenol Fe³⁺ ke saath rangeen complex banata hai.", arom("OH"), "violet"],
   ["Ethanol does not.", "Ethanol nahi banata.", row("CH₃ CH₂ OH"), "no violet"]],
  undefined, ["Solid PCl₅", "Dry sodium metal", "Neutral FeCl₃", "Pyridine ke saath acetyl chloride"]);

mcq("35(ii)", "phenol", "The colour produced when neutral FeCl₃ is added to phenol is:", "Phenol mein neutral FeCl₃ daalne par rang:",
  ["Blue", "Green", "Red", "Violet"],
  [same("(d) Violet."), same("6C₆H₅OH + Fe³⁺ → [Fe(OC₆H₅)₆]³⁻ + 6H⁺")],
  [["Six phenoxide ions surround Fe³⁺.", "Chhe phenoxide ion Fe³⁺ ko gherte hain.", apart("6C₆H₅O⁻ Fe³⁺"), "complex"],
   ["The complex is violet.", "Complex violet hota hai.", apart("[Fe(OC₆H₅)₆]³⁻"), "violet"]],
  undefined, ["Neela", "Hara", "Laal", "Violet"]);

mcq("46", "rx-aryl", "Assertion: Nitration of chlorobenzene gives m-nitrochlorobenzene. Reason: The nitro group is meta directing. Choose:", "Assertion: Chlorobenzene ke nitration se m-nitrochlorobenzene banta hai. Reason: Nitro group meta directing hai. Chuno:",
  ["Both true, Reason explains Assertion", "Both true, Reason does not explain", "Assertion true, Reason false", "Assertion false, Reason true"],
  [same("(d) Assertion is false, Reason is true."), ["The group already on the ring decides the position. Cl is ortho and para directing, so the products are o- and p-nitrochlorobenzene.", "Ring par pehle se maujood group jagah tay karta hai. Cl ortho aur para directing hai, isliye o- aur p-nitrochlorobenzene bante hain."]],
  [["Chlorine on the ring directs the newcomer to ortho and para.", "Ring ka chlorine naye group ko ortho aur para par bhejta hai.", arom("Cl"), "o, p directing"],
   ["Mainly the para and ortho nitro compounds form, not meta.", "Zyaadatar para aur ortho nitro compound bante hain, meta nahi.", arom("Cl", "", "NO₂"), "p-nitrochlorobenzene"]],
  undefined, ["Dono sahi, Reason sahi wajah", "Dono sahi, Reason wajah nahi", "Assertion sahi, Reason galat", "Assertion galat, Reason sahi"]);

mcq("48", "phenol", "Assertion: Phenol with neutral FeCl₃ gives a violet solution. Reason: The colour is due to the complex ion [Fe(OC₆H₅)₆]³⁻. Choose:", "Assertion: Phenol neutral FeCl₃ se violet solution deta hai. Reason: Rang [Fe(OC₆H₅)₆]³⁻ complex ion ki wajah se hai. Chuno:",
  ["Both true, Reason explains Assertion", "Both true, Reason does not explain", "Assertion true, Reason false", "Assertion false, Reason true"],
  [same("(a) Both true, and the Reason explains the Assertion.")],
  [["Phenol reacts with Fe³⁺.", "Phenol Fe³⁺ se react karta hai.", apart("C₆H₅OH Fe³⁺"), "neutral FeCl₃"],
   ["The complex ion that forms is coloured violet.", "Jo complex ion banta hai, woh violet hota hai.", apart("[Fe(OC₆H₅)₆]³⁻"), "violet"]],
  undefined, ["Dono sahi, Reason sahi wajah", "Dono sahi, Reason wajah nahi", "Assertion sahi, Reason galat", "Assertion galat, Reason sahi"]);
}

// ISC Class 12 Chemistry 2020: organic questions.
{
const q = (no, marks, topic, text, ans, steps, note) => pyq(2020, no, marks, topic, text, ans, steps, note);
const s = t => [t, t];

q("1(a)(ii)", 1, "rx-poly",
  ["Bleaching powder on treatment with ethanol or acetone gives ______. This is an example of the ______ reaction.", "Bleaching powder ethanol ya acetone se ______ deta hai. Yeh ______ reaction ka example hai."],
  [["Chloroform; haloform reaction.", "Chloroform; haloform reaction."], ["Bleaching powder supplies chlorine and Ca(OH)₂.", "Bleaching powder chlorine aur Ca(OH)₂ deta hai."]],
  [["Chlorine replaces the three hydrogens of the methyl group next to C=O.", "Chlorine C=O ke bagal wale methyl ke teeno hydrogen badal deta hai.", row("CH₃ CO CCl₃"), "CH₃COCCl₃"],
   ["Ca(OH)₂ breaks off CCl₃ as chloroform.", "Ca(OH)₂ CCl₃ ko chloroform bana kar tod deta hai.", apart("CHCl₃ (CH₃COO)₂Ca"), "CHCl₃ + calcium acetate"]]);

q("1(b)(ii)", 1, "co-addition",
  ["When acetone is treated with a Grignard reagent followed by hydrolysis, the product is a:<br>(a) Secondary alcohol (b) Tertiary alcohol (c) Primary alcohol (d) Aldehyde",
   "Acetone ko Grignard reagent aur phir hydrolysis se milta hai:<br>(a) Secondary alcohol (b) Tertiary alcohol (c) Primary alcohol (d) Aldehyde"],
  [s("(b) Tertiary alcohol."), s("CH₃COCH₃ + RMgX, then H₃O⁺ → (CH₃)₂C(OH)R")],
  [["The R group of the Grignard reagent attacks the carbonyl carbon of acetone.", "Grignard ka R group acetone ke carbonyl carbon par hamla karta hai.", mol("a:CH₃@0,1.4 c:C@1.5,1.4 b:CH₃@3,1.4 o:O@1.5,0 r:R@1.5,2.9", "a-c c-b c=o"), "ketone + RMgX", [["r", "c"]]],
   ["The carbon now has three carbon groups and OH: tertiary.", "Ab us carbon par teen carbon group aur OH: tertiary.", mol("a:CH₃@0,1.4 c:C@1.5,1.4 b:CH₃@3,1.4 o:OH@1.5,0 r:R@1.5,2.9", "a-c c-b c-o c-r"), "3° alcohol"]]);

q("1(b)(iv)", 1, "am-tests",
  ["On heating an aliphatic primary amine with chloroform and alcoholic KOH, the organic compound formed is an:<br>(a) Alkyl isocyanide (b) Alkanol (c) Alkanal (d) Alkyl cyanide",
   "Aliphatic primary amine ko chloroform aur alcoholic KOH ke saath garam karne par banta hai:<br>(a) Alkyl isocyanide (b) Alkanol (c) Alkanal (d) Alkyl cyanide"],
  [s("(a) Alkyl isocyanide."), s("RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O")],
  [["Dichlorocarbene from chloroform is attacked by the amine.", "Chloroform se bane dichlorocarbene par amine hamla karta hai.", apart("RNH₂ CCl₂"), ":CCl₂", [["p0", "p1"]]],
   ["The isocyanide forms: carbon is joined through nitrogen.", "Isocyanide banta hai: carbon nitrogen ke through juda hai.", row("R N C", "-#"), "R–NC"]]);

q("1(d)(i)", 2, "x-polymers",
  ["What is the common name of the polymer obtained by polymerisation of caprolactam? Is it an addition or a condensation polymer?", "Caprolactam ke polymerisation se bane polymer ka aam naam kya hai? Yeh addition polymer hai ya condensation?"],
  [["Nylon-6; it is classed as a condensation polymer (it is a polyamide).", "Nylon-6; ise condensation polymer mana jata hai (yeh polyamide hai)."]],
  [["Caprolactam is a ring containing one amide group.", "Caprolactam ek ring hai jisme ek amide group hai.", apart("caprolactam H₂O"), "ring amide"],
   ["The ring opens and the pieces join into a long chain of amide links.", "Ring khulti hai aur tukde amide link wali lambi chain banate hain.", row("NH (CH₂)₅ CO"), "[–NH(CH₂)₅CO–]ₙ nylon-6"]],
  ["Its formation is a ring-opening polymerisation; textbooks class nylon-6 with condensation polymers.", "Iska banna ring-opening polymerisation hai; textbook nylon-6 ko condensation polymer mein rakhti hai."]);

q("1(d)(iv)", 2, "am-diazo",
  ["Identify A, B, C and D: C₆H₅COOH —SOCl₂→ A —NH₃→ B —Br₂/KOH→ C —NaNO₂ + HCl, 0–5 °C→ D.", "A, B, C, D pehchano: C₆H₅COOH —SOCl₂→ A —NH₃→ B —Br₂/KOH→ C —NaNO₂ + HCl, 0–5 °C→ D."],
  [s("A = C₆H₅COCl, B = C₆H₅CONH₂, C = C₆H₅NH₂, D = C₆H₅N₂⁺Cl⁻")],
  [["SOCl₂ gives benzoyl chloride.", "SOCl₂ se benzoyl chloride.", arom("COCl"), "A"],
   ["Ammonia gives benzamide.", "Ammonia se benzamide.", arom("CONH₂"), "B"],
   ["Br₂/KOH removes the carbonyl carbon: aniline.", "Br₂/KOH carbonyl carbon nikalta hai: aniline.", arom("NH₂"), "C"],
   ["Cold nitrous acid gives the diazonium salt.", "Thanda nitrous acid diazonium salt deta hai.", arom("N₂⁺Cl⁻"), "D"]]);

q("4", 2, "bio-carbs",
  ["(i) Write the equation for the reaction of glucose with bromine water. (ii) Write the zwitter ion structure of glycine.", "(i) Glucose aur bromine water ka equation. (ii) Glycine ka zwitter ion structure."],
  [s("(i) HOCH₂(CHOH)₄CHO + [O] —Br₂/H₂O→ HOCH₂(CHOH)₄COOH (gluconic acid)"), s("(ii) ⁺H₃N–CH₂–COO⁻")],
  [["Bromine water is a mild oxidising agent: it oxidises only the CHO end.", "Bromine water halka oxidising agent hai: sirf CHO sire ko oxidise karta hai.", row("HOCH₂ (CHOH)₄ CHO"), "glucose"],
   ["Gluconic acid forms.", "Gluconic acid banta hai.", row("HOCH₂ (CHOH)₄ COOH"), "gluconic acid"],
   ["In glycine, H⁺ moves from COOH to NH₂.", "Glycine mein H⁺ COOH se NH₂ par chala jata hai.", row("NH₃⁺ CH₂ COO⁻"), "zwitter ion"]]);

q("5", 2, "x-everyday",
  ["(i) How do antiseptics differ from disinfectants? (ii) Name a substance that can be used as an antiseptic as well as a disinfectant.", "(i) Antiseptic aur disinfectant mein kya fark hai? (ii) Ek padarth jo dono ban sake."],
  [["(i) Antiseptics are safe on living tissue; disinfectants kill microbes on non-living objects and harm living tissue.", "(i) Antiseptic jeevit tissue par safe hain; disinfectant nirjeev cheezon par keetanu maarte hain aur jeevit tissue ko nuksaan karte hain."],
   ["(ii) Phenol: about 0.2% solution is antiseptic, about 1% is disinfectant.", "(ii) Phenol: lagbhag 0.2% antiseptic, lagbhag 1% disinfectant."]],
  [["(i) Skin and wounds need an antiseptic; floors and drains need a disinfectant.", "(i) Twacha aur ghaav ke liye antiseptic; farsh aur naali ke liye disinfectant.", apart("skin floor"), "living / non-living"],
   ["(ii) Dilute phenol does the first job, stronger phenol the second.", "(ii) Halka phenol pehla kaam karta hai, tez phenol doosra.", arom("OH"), "0.2% / 1%"]]);

q("7(a)", 2, "am-basicity",
  ["State reasons: (i) Ethylamine is soluble in water whereas aniline is insoluble. (ii) Aliphatic amines are stronger bases than aromatic amines.", "Wajah batao: (i) Ethylamine paani mein ghulta hai par aniline nahi. (ii) Aliphatic amine aromatic amine se strong base hain."],
  [["(i) Ethylamine hydrogen bonds with water; the large phenyl group of aniline prevents it from dissolving.", "(i) Ethylamine paani se hydrogen bond banata hai; aniline ka bada phenyl group use ghulne nahi deta."],
   ["(ii) In aromatic amines the lone pair is delocalised into the ring; alkyl groups instead push electrons onto nitrogen.", "(ii) Aromatic amine mein lone pair ring mein phaila hota hai; alkyl group ulta nitrogen par electron dhakelte hain."]],
  [["(i) A small amine mixes with water through hydrogen bonds.", "(i) Chhota amine hydrogen bond se paani mein mil jata hai.", apart("C₂H₅NH₂ H₂O"), "H-bond"],
   ["(ii) Aniline's lone pair is shared with the ring, so it is less free to take H⁺.", "(ii) Aniline ka lone pair ring ke saath bata hai, isliye H⁺ lene ko kam khaali.", arom("NH₂"), "resonance"],
   ["In ethylamine the ethyl group makes the lone pair more available.", "Ethylamine mein ethyl group lone pair ko zyada uplabdh banata hai.", row("CH₃ CH₂ NH₂"), "+I effect"]]);

q("7(b) OR", 2, "am-tests",
  ["Complete and balance: (i) C₆H₅NH₂ + CH₃COCl → ______ + ______ (ii) C₂H₅NH₂ + HNO₂ → ______ + ______ + ______", "Poora aur balance karo: (i) C₆H₅NH₂ + CH₃COCl → ______ + ______ (ii) C₂H₅NH₂ + HNO₂ → ______ + ______ + ______"],
  [s("(i) C₆H₅NH₂ + CH₃COCl → C₆H₅NHCOCH₃ + HCl"), s("(ii) C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O")],
  [["(i) Aniline is acetylated.", "(i) Aniline ka acetylation.", arom("NHCOCH₃"), "acetanilide + HCl"],
   ["(ii) Nitrous acid replaces NH₂ by OH.", "(ii) Nitrous acid NH₂ ki jagah OH lagata hai.", row("CH₃ CH₂ OH"), "N₂ + H₂O"]]);

q("11", 3, "rx-aryl",
  ["How will you convert: (i) chlorobenzene to biphenyl (ii) propene to 1-bromopropane (iii) chlorobenzene to aniline?", "Kaise badloge: (i) chlorobenzene se biphenyl (ii) propene se 1-bromopropane (iii) chlorobenzene se aniline?"],
  [s("(i) 2C₆H₅Cl + 2Na —dry ether→ C₆H₅–C₆H₅ + 2NaCl (Fittig)"), s("(ii) CH₃CH=CH₂ + HBr —peroxide→ CH₃CH₂CH₂Br"), s("(iii) C₆H₅Cl + 2NH₃ —Cu₂O, 475 K, high pressure→ C₆H₅NH₂ + NH₄Cl")],
  [["(i) Sodium joins two phenyl groups.", "(i) Sodium do phenyl group jodta hai.", row("C₆H₅ C₆H₅"), "Fittig"],
   ["(ii) With peroxide, Br goes to the end carbon: anti-Markovnikov.", "(ii) Peroxide ke saath Br aakhri carbon par jata hai: anti-Markovnikov.", row("CH₃ CH₂ CH₂ Br"), "peroxide effect"],
   ["(iii) Ammonia with a copper catalyst under pressure replaces Cl.", "(iii) Copper catalyst aur pressure mein ammonia Cl ko badalta hai.", arom("NH₂"), "C₆H₅NH₂"]]);

q("13(a)", 3, "co-acidrxn",
  ["Convert, giving balanced equations: (i) benzoyl chloride to benzaldehyde (ii) methyl chloride to acetic acid (iii) acetic acid to methane.", "Balanced equation ke saath badlo: (i) benzoyl chloride se benzaldehyde (ii) methyl chloride se acetic acid (iii) acetic acid se methane."],
  [s("(i) C₆H₅COCl + H₂ —Pd/BaSO₄→ C₆H₅CHO + HCl"), s("(ii) CH₃Cl —KCN→ CH₃CN —H₃O⁺→ CH₃COOH"), s("(iii) CH₃COOH —NaOH→ CH₃COONa —NaOH + CaO, heat→ CH₄ + Na₂CO₃")],
  [["(i) Rosenmund reduction.", "(i) Rosenmund reduction.", arom("CHO"), "C₆H₅CHO"],
   ["(ii) Cyanide adds a carbon.", "(ii) Cyanide ek carbon jodta hai.", row("CH₃ C N", "-#"), "CH₃CN"],
   ["Hydrolysis turns it into the acid.", "Hydrolysis use acid banata hai.", row("CH₃ CO OH"), "CH₃COOH"],
   ["(iii) The sodium salt with soda lime loses CO₂ as carbonate.", "(iii) Sodium salt soda lime se carbonate bana kar methane deta hai.", apart("CH₄ Na₂CO₃"), "CH₄"]]);

q("13(b) OR", 3, "co",
  ["A ketone A, C₄H₈O, which gives the iodoform reaction, gives B on reduction. B with conc. H₂SO₄ at 443 K gives C, which forms ozonide D. D on hydrolysis with Zn dust gives only E. Identify A to E and write the iodoform reaction of A.", "Ketone A, C₄H₈O, iodoform deta hai aur reduction par B. B conc. H₂SO₄ se 443 K par C, jo ozonide D banata hai. D Zn dust ke saath hydrolysis par sirf E. A se E pehchano aur A ka iodoform reaction likho."],
  [s("A = butanone, B = butan-2-ol, C = but-2-ene, D = but-2-ene ozonide, E = ethanal"), s("CH₃COC₂H₅ + 3I₂ + 4NaOH → CHI₃ + C₂H₅COONa + 3NaI + 3H₂O")],
  [["A C₄H₈O ketone is butanone.", "C₄H₈O ketone butanone hai.", row("CH₃ CO CH₂ CH₃"), "A"],
   ["Reduction gives the secondary alcohol.", "Reduction se secondary alcohol.", row("CH₃ CHOH CH₂ CH₃"), "B"],
   ["Dehydration gives mainly but-2-ene.", "Dehydration se zyaadatar but-2-ene.", row("CH₃ CH CH CH₃", "-=-"), "C"],
   ["Ozone adds across the double bond.", "Ozone double bond par judta hai.", apart("CH₃CH O₃ CHCH₃"), "D: ozonide"],
   ["Both halves are the same, so only ethanal forms.", "Dono hisse ek jaise hain, isliye sirf ethanal.", row("CH₃ CH O", "-="), "E: 2CH₃CHO"]]);

q("18(a)", 5, "phenol",
  ["(i) Give balanced equations: (1) phenol with ice-cold alkaline benzene diazonium chloride (2) diethyl ether with PCl₅ (3) ethyl alcohol with thionyl chloride. (ii) Give a test to distinguish: (1) ethanol and dimethyl ether (2) propan-1-ol and propan-2-ol.", "(i) Balanced equation: (1) phenol aur thanda alkaline benzene diazonium chloride (2) diethyl ether aur PCl₅ (3) ethyl alcohol aur thionyl chloride. (ii) Test se pehchano: (1) ethanol aur dimethyl ether (2) propan-1-ol aur propan-2-ol."],
  [s("(1) C₆H₅N₂⁺Cl⁻ + C₆H₅OH —OH⁻→ p-HOC₆H₄N=NC₆H₅ + HCl"), s("(2) C₂H₅OC₂H₅ + PCl₅ → 2C₂H₅Cl + POCl₃"), s("(3) C₂H₅OH + SOCl₂ → C₂H₅Cl + SO₂ + HCl"),
   ["(ii)(1) Sodium metal: ethanol gives H₂, dimethyl ether does not.", "(ii)(1) Sodium metal: ethanol H₂ deta hai, dimethyl ether nahi."], ["(ii)(2) Iodoform test: propan-2-ol gives yellow CHI₃, propan-1-ol does not.", "(ii)(2) Iodoform test: propan-2-ol peela CHI₃ deta hai, propan-1-ol nahi."]],
  [["(1) Coupling gives an orange azo dye.", "(1) Coupling se narangi azo dye.", row("C₆H₅ N N C₆H₄OH", "-=-"), "azo dye"],
   ["(2) PCl₅ cuts the ether into two chlorides.", "(2) PCl₅ ether ko do chloride mein kaatta hai.", apart("C₂H₅Cl C₂H₅Cl"), "+ POCl₃"],
   ["(3) Thionyl chloride gives a clean alkyl chloride; both by-products are gases.", "(3) Thionyl chloride saaf alkyl chloride deta hai; dono by-product gas hain.", row("CH₃ CH₂ Cl"), "SO₂↑ HCl↑"],
   ["(ii) Only ethanol has an O–H for sodium.", "(ii) Sirf ethanol mein sodium ke liye O–H hai.", row("CH₃ CH₂ OH"), "H₂↑"],
   ["Propan-2-ol has the CH₃CH(OH) unit.", "Propan-2-ol mein CH₃CH(OH) unit hai.", row("CH₃ CHOH CH₃"), "CHI₃↓"]]);

q("18(b) OR", 5, "co",
  ["(i) Illustrate: (1) Williamson synthesis (2) esterification (3) Reimer–Tiemann reaction. (ii) Identify A and B: (1) C₂H₅OH —Cu, heat→ A —dil. NaOH→ B (2) phenol —Zn dust→ A —CH₃COCl, anhyd. AlCl₃→ B.", "(i) Equation do: (1) Williamson synthesis (2) esterification (3) Reimer–Tiemann. (ii) A, B pehchano: (1) C₂H₅OH —Cu, heat→ A —dil. NaOH→ B (2) phenol —Zn dust→ A —CH₃COCl, anhyd. AlCl₃→ B."],
  [s("(1) C₂H₅Br + C₂H₅ONa → C₂H₅OC₂H₅ + NaBr"), s("(2) CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄)"), s("(3) C₆H₅OH + CHCl₃ + NaOH, 340 K, H⁺ → salicylaldehyde"),
   s("(ii)(1) A = ethanal, B = 3-hydroxybutanal"), s("(ii)(2) A = benzene, B = acetophenone")],
  [["(1) Alkoxide plus alkyl halide gives an ether.", "(1) Alkoxide aur alkyl halide se ether.", row("C₂H₅ O C₂H₅"), "Williamson"],
   ["(2) Acid plus alcohol gives an ester.", "(2) Acid aur alcohol se ester.", row("CH₃ CO O C₂H₅"), "ester"],
   ["(3) CHO enters next to OH.", "(3) OH ke bagal mein CHO aata hai.", arom("OH", "CHO"), "salicylaldehyde"],
   ["(ii) Hot copper removes hydrogen from ethanol.", "(ii) Garam copper ethanol se hydrogen nikalta hai.", row("CH₃ CH O", "-="), "A: CH₃CHO"],
   ["Dilute alkali gives the aldol.", "Dilute alkali se aldol.", row("CH₃ CHOH CH₂ CHO"), "B"],
   ["Zinc dust gives benzene, then acylation gives acetophenone.", "Zinc dust se benzene, phir acylation se acetophenone.", arom("COCH₃"), "acetophenone"]]);

Object.assign(PYQ_OPTIONS, {
  "pyq-2020-1aii": ["chloroform; haloform", "iodoform; haloform", "chloroform; carbylamine", "carbon tetrachloride; Sandmeyer"],
  "pyq-2020-1di": ["nylon-6; condensation polymer", "nylon-6,6; addition polymer", "terylene; condensation polymer", "polythene; addition polymer"],
  "pyq-2020-1div": ["A = C₆H₅COCl, B = C₆H₅CONH₂, C = C₆H₅NH₂, D = C₆H₅N₂⁺Cl⁻", "A = C₆H₅COCl, B = C₆H₅CONH₂, C = C₆H₅CH₂NH₂, D = C₆H₅CH₂OH", "A = C₆H₅Cl, B = C₆H₅NH₂, C = C₆H₅NHBr, D = C₆H₆", "A = C₆H₅COCl, B = C₆H₅CN, C = C₆H₅NH₂, D = C₆H₅OH"],
  "pyq-2020-4": ["(i) gluconic acid  (ii) ⁺H₃NCH₂COO⁻", "(i) saccharic acid  (ii) ⁺H₃NCH₂COO⁻", "(i) gluconic acid  (ii) H₃N⁻CH₂COO⁺", "(i) sorbitol  (ii) H₂NCH₂COOH"],
  "pyq-2020-5": [["antiseptics are used on living tissue, disinfectants on objects; phenol", "antiseptic jeevit tissue par, disinfectant cheezon par; phenol"], ["antiseptics are used on objects, disinfectants on living tissue; phenol", "antiseptic cheezon par, disinfectant jeevit tissue par; phenol"], ["antiseptics relieve pain, disinfectants reduce fever; aspirin", "antiseptic dard ghatate hain, disinfectant bukhaar; aspirin"], ["there is no difference in how they are used; saccharin", "istemaal mein koi fark nahi; saccharin"]],
  "pyq-2020-7a": [["(i) aniline's large phenyl group resists water  (ii) aromatic lone pair is delocalised", "(i) aniline ka bada phenyl group paani se door  (ii) aromatic lone pair phaila hua"], ["(i) aniline has no N–H bond  (ii) aromatic lone pair is delocalised", "(i) aniline mein N–H bond nahi  (ii) aromatic lone pair phaila hua"], ["(i) aniline's large phenyl group resists water  (ii) alkyl groups pull electrons from nitrogen", "(i) aniline ka bada phenyl group paani se door  (ii) alkyl group nitrogen se electron kheenchte hain"], ["(i) ethylamine is ionic  (ii) aromatic amines have no lone pair", "(i) ethylamine ionic hai  (ii) aromatic amine mein lone pair nahi"]],
  "pyq-2020-7bOR": ["(i) C₆H₅NHCOCH₃ + HCl  (ii) C₂H₅OH + N₂ + H₂O", "(i) C₆H₅COCH₃ + NH₄Cl  (ii) C₂H₅OH + N₂ + H₂O", "(i) C₆H₅NHCOCH₃ + HCl  (ii) C₂H₅NO₂ + H₂ + H₂O", "(i) C₆H₅NHCH₃ + HCl  (ii) C₂H₄ + NH₃ + O₂"],
  "pyq-2020-11": ["(i) Na, dry ether  (ii) HBr with peroxide  (iii) NH₃ with Cu₂O, pressure", "(i) Na, dry ether  (ii) HBr without peroxide  (iii) NH₃ with Cu₂O, pressure", "(i) Zn dust  (ii) HBr with peroxide  (iii) HNO₂", "(i) Na, dry ether  (ii) Br₂ in CCl₄  (iii) aqueous KOH"],
  "pyq-2020-13a": ["(i) H₂, Pd/BaSO₄  (ii) KCN, then hydrolysis  (iii) NaOH, then soda lime", "(i) LiAlH₄  (ii) KCN, then hydrolysis  (iii) NaOH, then soda lime", "(i) H₂, Pd/BaSO₄  (ii) aqueous KOH  (iii) NaOH, then soda lime", "(i) H₂, Pd/BaSO₄  (ii) KCN, then hydrolysis  (iii) conc. H₂SO₄"],
  "pyq-2020-13bOR": ["A butanone, B butan-2-ol, C but-2-ene, E ethanal", "A butanal, B butan-1-ol, C but-1-ene, E propanal", "A butanone, B butan-2-ol, C but-1-ene, E propanal", "A butanone, B butane, C but-2-ene, E propanone"],
  "pyq-2020-18a": [["azo dye; 2C₂H₅Cl; C₂H₅Cl; tests: Na metal, iodoform", "azo dye; 2C₂H₅Cl; C₂H₅Cl; test: Na metal, iodoform"], ["chlorobenzene; 2C₂H₅Cl; C₂H₅Cl; tests: Na metal, iodoform", "chlorobenzene; 2C₂H₅Cl; C₂H₅Cl; test: Na metal, iodoform"], ["azo dye; C₂H₅OH; C₂H₄; tests: Na metal, iodoform", "azo dye; C₂H₅OH; C₂H₄; test: Na metal, iodoform"], ["azo dye; 2C₂H₅Cl; C₂H₅Cl; tests: litmus, Tollens' reagent", "azo dye; 2C₂H₅Cl; C₂H₅Cl; test: litmus, Tollens reagent"]],
  "pyq-2020-18bOR": ["(1) A = ethanal, B = 3-hydroxybutanal  (2) A = benzene, B = acetophenone", "(1) A = ethene, B = ethanediol  (2) A = benzene, B = acetophenone", "(1) A = ethanal, B = 3-hydroxybutanal  (2) A = toluene, B = benzoic acid", "(1) A = ethanoic acid, B = sodium ethanoate  (2) A = benzene, B = chlorobenzene"]
});
}

// ISC Class 12 Chemistry 2019: organic questions (parts the book marks as out of syllabus are left out).
{
const q = (no, marks, topic, text, ans, steps, note) => pyq(2019, no, marks, topic, text, ans, steps, note);
const s = t => [t, t];

q("1(a)(ii)", 1, "co",
  ["A mixture of conc. HCl and anhydrous ZnCl₂ is called ______, which shows maximum reactivity with ______ alcohol.", "Conc. HCl aur anhydrous ZnCl₂ ka mixture ______ kehlata hai, jo ______ alcohol ke saath sabse zyada reactive hai."],
  [["Lucas reagent; tertiary.", "Lucas reagent; tertiary."], ["A tertiary alcohol forms the most stable carbocation, so it turns cloudy at once.", "Tertiary alcohol sabse stable carbocation banata hai, isliye turant dhundhla."]],
  [["The reagent turns an alcohol into an insoluble alkyl chloride.", "Reagent alcohol ko na ghulne wale alkyl chloride mein badalta hai.", row("(CH₃)₃C OH"), "3° alcohol"],
   ["The tertiary chloride separates immediately.", "Tertiary chloride turant alag ho jata hai.", row("(CH₃)₃C Cl"), "cloudiness at once"]]);

q("1(b)(ii)", 1, "x-polymers",
  ["Which of the following polymers is a polyester?<br>(a) Melamine (b) Bakelite (c) Terylene (d) Polythene", "Inmein polyester kaun hai?<br>(a) Melamine (b) Bakelite (c) Terylene (d) Polythene"],
  [s("(c) Terylene."), ["It is made from ethylene glycol and terephthalic acid, joined by ester links.", "Yeh ethylene glycol aur terephthalic acid se ester link jod kar banta hai."]],
  [["An acid with two COOH groups meets an alcohol with two OH groups.", "Do COOH wala acid do OH wale alcohol se milta hai.", apart("diacid diol"), "HOOC–C₆H₄–COOH + HOCH₂CH₂OH"],
   ["Ester links repeat along the chain: terylene.", "Chain mein ester link dohraata hai: terylene.", row("CO C₆H₄ CO O CH₂CH₂ O"), "polyester"]]);

q("1(d)(iv)", 2, "hc-alkynes",
  ["Identify A, B, C, D: HC≡CH —H₂O, Hg²⁺/H₂SO₄→ A —[O], K₂Cr₂O₇/H₂SO₄→ B —Ca(OH)₂→ C —heat (dry distillation)→ D.", "A, B, C, D pehchano: HC≡CH —H₂O, Hg²⁺/H₂SO₄→ A —[O]→ B —Ca(OH)₂→ C —dry distillation→ D."],
  [s("A = ethanal, B = ethanoic acid, C = calcium ethanoate, D = propanone")],
  [["Water adds to ethyne; the enol rearranges to ethanal.", "Ethyne par paani judta hai; enol badal kar ethanal banta hai.", row("CH₃ CH O", "-="), "A"],
   ["Oxidation gives the acid.", "Oxidation se acid.", row("CH₃ CO OH"), "B"],
   ["Calcium hydroxide gives the calcium salt.", "Calcium hydroxide se calcium salt.", apart("(CH₃COO)₂Ca"), "C"],
   ["Dry distillation gives propanone.", "Dry distillation se propanone.", row("CH₃ CO CH₃"), "D + CaCO₃"]]);

q("4", 2, "rx-elim",
  ["Write balanced equations: (a) chlorobenzene with ammonia in presence of Cu₂O at 475 K and 60 atm (b) ethyl chloride with alcoholic potassium hydroxide.", "Balanced equation: (a) chlorobenzene aur ammonia, Cu₂O, 475 K, 60 atm (b) ethyl chloride aur alcoholic KOH."],
  [s("(a) 2C₆H₅Cl + 2NH₃ + Cu₂O —475 K, 60 atm→ 2C₆H₅NH₂ + Cu₂Cl₂ + H₂O"), s("(b) C₂H₅Cl + KOH(alc.) → CH₂=CH₂ + KCl + H₂O")],
  [["(a) Cu₂O takes the chlorine, ammonia gives the NH₂.", "(a) Cu₂O chlorine leta hai, ammonia NH₂ deta hai.", arom("NH₂"), "aniline"],
   ["(b) Alcoholic KOH acts as a base and removes HCl.", "(b) Alcoholic KOH base ki tarah HCl nikalta hai.", row("CH₂ CH₂", "="), "elimination"]]);

q("5", 2, "x-polymers",
  ["(a) Name the monomer and the type of polymerisation when PTFE is formed. (b) Name the monomers of nylon-6,6.", "(a) PTFE ka monomer aur polymerisation ka prakar batao. (b) Nylon-6,6 ke monomer batao."],
  [["(a) Tetrafluoroethene, CF₂=CF₂; addition polymerisation.", "(a) Tetrafluoroethene, CF₂=CF₂; addition polymerisation."], ["(b) Hexamethylenediamine and adipic acid.", "(b) Hexamethylenediamine aur adipic acid."]],
  [["(a) The double bonds open and the units add to each other.", "(a) Double bond khulte hain aur unit aapas mein judte hain.", row("CF₂ CF₂", "="), "addition"],
   ["Nothing is lost: PTFE.", "Kuch nahi nikalta: PTFE.", row("CF₂ CF₂"), "[–CF₂CF₂–]ₙ"],
   ["(b) A diamine and a diacid join, losing water.", "(b) Diamine aur diacid paani nikal kar judte hain.", apart("H₂N(CH₂)₆NH₂ HOOC(CH₂)₄COOH"), "nylon-6,6"]]);

q("6", 2, "bio-vitdna",
  ["Name two water soluble vitamins and the diseases caused by their deficiency.", "Do water soluble vitamin aur unki kami se hone wali bimari batao."],
  [["Vitamin B₁ (thiamine): beriberi. Vitamin C (ascorbic acid): scurvy.", "Vitamin B₁ (thiamine): beriberi. Vitamin C (ascorbic acid): scurvy."]],
  [["The B group and C dissolve in water, so the body needs them regularly.", "B group aur C paani mein ghulte hain, isliye roz chahiye.", apart("B₁ C"), "water soluble"],
   ["Lack of each gives its own disease.", "Har ek ki kami ki apni bimari.", apart("beriberi scurvy"), "deficiency"]]);

q("7(a)", 2, "co",
  ["How will you obtain (give balanced equations): (i) benzene from phenol (ii) iodoform from ethanol?", "Balanced equation ke saath: (i) phenol se benzene (ii) ethanol se iodoform."],
  [s("(i) C₆H₅OH + Zn —heat→ C₆H₆ + ZnO"), s("(ii) C₂H₅OH + 4I₂ + 6NaOH → CHI₃ + HCOONa + 5NaI + 5H₂O")],
  [["(i) Zinc dust removes oxygen.", "(i) Zinc dust oxygen nikalta hai.", arom(""), "C₆H₆"],
   ["(ii) Ethanol is first oxidised to ethanal.", "(ii) Ethanol pehle ethanal banta hai.", row("CH₃ CH O", "-="), "CH₃CHO"],
   ["Iodination and alkali give iodoform and sodium formate.", "Iodination aur alkali se iodoform aur sodium formate.", apart("CHI₃ HCOONa"), "yellow CHI₃"]]);

q("7(b) OR", 2, "banana",
  ["How will you obtain (give equations): (i) salicylaldehyde from phenol (ii) propan-2-ol using a Grignard reagent?", "Equation ke saath: (i) phenol se salicylaldehyde (ii) Grignard reagent se propan-2-ol."],
  [s("(i) C₆H₅OH + CHCl₃ + NaOH, 340 K, then H₃O⁺ → o-HOC₆H₄CHO"), s("(ii) CH₃CHO + CH₃MgBr, then H₃O⁺ → CH₃CH(OH)CH₃")],
  [["(i) Reimer–Tiemann puts CHO next to OH.", "(i) Reimer–Tiemann OH ke bagal mein CHO lagata hai.", arom("OH", "CHO"), "salicylaldehyde"],
   ["(ii) The Grignard methyl attacks ethanal.", "(ii) Grignard ka methyl ethanal par hamla karta hai.", mol("a:CH₃@0,1.4 c:CH@1.5,1.4 o:O@3,1.4 m:CH₃@1.5,0", "a-c c=o"), "CH₃MgBr", [["m", "c"]]],
   ["Hydrolysis gives propan-2-ol.", "Hydrolysis se propan-2-ol.", mol("a:CH₃@0,1.4 c:CH@1.5,1.4 o:OH@3,1.4 m:CH₃@1.5,0", "a-c c-o c-m"), "2° alcohol"]]);

q("14", 3, "am-diazo",
  ["Give balanced equations: (i) aniline with bromine water (ii) ethylamine heated with chloroform and alcoholic KOH (iii) benzene diazonium chloride with ice-cold aniline in acidic medium.", "Balanced equation: (i) aniline aur bromine water (ii) ethylamine, chloroform, alcoholic KOH (iii) benzene diazonium chloride aur thanda aniline, acidic medium."],
  [s("(i) C₆H₅NH₂ + 3Br₂ → 2,4,6-tribromoaniline + 3HBr"), s("(ii) C₂H₅NH₂ + CHCl₃ + 3KOH → C₂H₅NC + 3KCl + 3H₂O"), s("(iii) C₆H₅N₂⁺Cl⁻ + C₆H₅NH₂ —H⁺→ p-H₂NC₆H₄N=NC₆H₅ + HCl (yellow dye)")],
  [["(i) Three bromines enter the ring.", "(i) Ring mein teen bromine.", arom("NH₂", "Br", "Br", "Br"), "white ppt"],
   ["(ii) Carbylamine reaction.", "(ii) Carbylamine reaction.", row("CH₃ CH₂ N C", "--#"), "C₂H₅NC"],
   ["(iii) The diazonium ion couples at the para position of aniline.", "(iii) Diazonium ion aniline ke para par judta hai.", row("C₆H₅ N N C₆H₄NH₂", "-=-"), "p-aminoazobenzene"]]);

q("18(a)", 5, "co-addition",
  ["(i) Give balanced equations: (1) acetaldehyde with hydrogen cyanide (2) acetone with phenylhydrazine (3) acetic acid with ethanol and a drop of conc. H₂SO₄. (ii) Give a test to distinguish: (1) acetone and benzaldehyde (2) phenol and benzoic acid.", "(i) Balanced equation: (1) acetaldehyde aur HCN (2) acetone aur phenylhydrazine (3) acetic acid, ethanol, conc. H₂SO₄. (ii) Test se pehchano: (1) acetone aur benzaldehyde (2) phenol aur benzoic acid."],
  [s("(1) CH₃CHO + HCN → CH₃CH(OH)CN"), s("(2) (CH₃)₂C=O + H₂NNHC₆H₅ → (CH₃)₂C=NNHC₆H₅ + H₂O"), s("(3) CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O"),
   ["(ii)(1) Tollens' reagent: benzaldehyde gives a silver mirror, acetone does not.", "(ii)(1) Tollens reagent: benzaldehyde silver mirror deta hai, acetone nahi."], ["(ii)(2) NaHCO₃: benzoic acid gives CO₂, phenol does not.", "(ii)(2) NaHCO₃: benzoic acid CO₂ deta hai, phenol nahi."]],
  [["(1) CN⁻ adds to the carbonyl carbon: a cyanohydrin.", "(1) CN⁻ carbonyl carbon par judta hai: cyanohydrin.", row("CH₃ CHOH C N", "--#"), "cyanohydrin"],
   ["(2) Water leaves and a C=N bond forms.", "(2) Paani nikalta hai aur C=N banta hai.", row("(CH₃)₂C N NHC₆H₅", "=-"), "phenylhydrazone"],
   ["(3) An ester with a fruity smell forms.", "(3) Phal jaisi khushboo wala ester.", row("CH₃ CO O C₂H₅"), "ethyl ethanoate"],
   ["(ii) Only the aldehyde reduces Tollens' reagent.", "(ii) Sirf aldehyde Tollens ko reduce karta hai.", arom("CHO"), "Ag mirror"],
   ["Only the acid frees CO₂.", "Sirf acid CO₂ nikalta hai.", arom("COOH"), "CO₂↑"]]);

q("18(b) OR", 5, "co-aldol",
  ["(i) Illustrate: (1) aldol condensation (2) Cannizzaro reaction (3) benzoin condensation. (ii) Identify A and B: (1) benzene —CH₃Cl, anhyd. AlCl₃→ A —[O], K₂Cr₂O₇/H₂SO₄→ B (2) CH₃COCH₃ —[O], conc. HNO₃→ A —PCl₅→ B.", "(i) Equation do: (1) aldol (2) Cannizzaro (3) benzoin condensation. (ii) A, B pehchano: (1) benzene —CH₃Cl, AlCl₃→ A —[O]→ B (2) CH₃COCH₃ —[O], conc. HNO₃→ A —PCl₅→ B."],
  [s("(1) 2CH₃CHO —dil. NaOH→ CH₃CH(OH)CH₂CHO —heat→ CH₃CH=CHCHO"), s("(2) 2HCHO + conc. KOH → CH₃OH + HCOOK"), s("(3) 2C₆H₅CHO —alc. KCN→ C₆H₅CH(OH)COC₆H₅"),
   s("(ii)(1) A = toluene, B = benzoic acid"), s("(ii)(2) A = ethanoic acid, B = ethanoyl chloride")],
  [["(1) Two ethanal molecules join.", "(1) Do ethanal judte hain.", row("CH₃ CHOH CH₂ CHO"), "aldol"],
   ["(2) One HCHO is reduced, one oxidised.", "(2) Ek HCHO reduce, ek oxidise.", apart("CH₃OH HCOOK"), "Cannizzaro"],
   ["(3) Two benzaldehyde molecules give benzoin.", "(3) Do benzaldehyde se benzoin.", row("C₆H₅ CHOH CO C₆H₅"), "benzoin"],
   ["(ii) Methylation then strong oxidation.", "(ii) Methylation, phir tez oxidation.", arom("COOH"), "B: benzoic acid"],
   ["Vigorous oxidation breaks acetone to ethanoic acid, then PCl₅ gives the acid chloride.", "Tez oxidation acetone ko ethanoic acid banata hai, phir PCl₅ se acid chloride.", row("CH₃ CO Cl"), "B: CH₃COCl"]],
  ["In (ii)(1), B is benzoic acid. A key that calls B “benzoin” is wrong.", "(ii)(1) mein B benzoic acid hai. B ko “benzoin” kehne wali key galat hai."]);

Object.assign(PYQ_OPTIONS, {
  "pyq-2019-1aii": ["Lucas reagent; tertiary", "Lucas reagent; primary", "Tollens' reagent; tertiary", "Grignard reagent; secondary"],
  "pyq-2019-1div": ["A ethanal, B ethanoic acid, C calcium ethanoate, D propanone", "A ethanol, B ethanoic acid, C calcium ethanoate, D ethane", "A ethanal, B ethanol, C calcium ethoxide, D propanone", "A ethene, B ethanoic acid, C calcium carbide, D ethyne"],
  "pyq-2019-4": ["(a) aniline  (b) ethene", "(a) aniline  (b) ethanol", "(a) benzonitrile  (b) ethene", "(a) phenol  (b) diethyl ether"],
  "pyq-2019-5": [["CF₂=CF₂, addition; hexamethylenediamine + adipic acid", "CF₂=CF₂, addition; hexamethylenediamine + adipic acid"], ["CF₂=CF₂, condensation; hexamethylenediamine + adipic acid", "CF₂=CF₂, condensation; hexamethylenediamine + adipic acid"], ["CH₂=CHCl, addition; hexamethylenediamine + adipic acid", "CH₂=CHCl, addition; hexamethylenediamine + adipic acid"], ["CF₂=CF₂, addition; ethylene glycol + terephthalic acid", "CF₂=CF₂, addition; ethylene glycol + terephthalic acid"]],
  "pyq-2019-6": ["B₁: beriberi; C: scurvy", "A: night blindness; D: rickets", "B₁: scurvy; C: beriberi", "C: rickets; K: beriberi"],
  "pyq-2019-7a": ["(i) heat with Zn dust  (ii) I₂ and NaOH", "(i) heat with conc. H₂SO₄  (ii) I₂ and NaOH", "(i) heat with Zn dust  (ii) HI and red P", "(i) bromine water  (ii) KI solution"],
  "pyq-2019-7bOR": ["(i) CHCl₃/NaOH then acid  (ii) CH₃CHO + CH₃MgBr", "(i) CO₂/NaOH then acid  (ii) CH₃CHO + CH₃MgBr", "(i) CHCl₃/NaOH then acid  (ii) HCHO + CH₃MgBr", "(i) Zn dust  (ii) CH₃COCH₃ + CH₃MgBr"],
  "pyq-2019-14": ["tribromoaniline; C₂H₅NC; p-aminoazobenzene", "m-bromoaniline; C₂H₅NC; p-aminoazobenzene", "tribromoaniline; C₂H₅CN; p-aminoazobenzene", "tribromoaniline; C₂H₅NC; phenol"],
  "pyq-2019-18a": [["cyanohydrin, phenylhydrazone, ester; Tollens', NaHCO₃", "cyanohydrin, phenylhydrazone, ester; Tollens, NaHCO₃"], ["nitrile, oxime, ether; Tollens', NaHCO₃", "nitrile, oxime, ether; Tollens, NaHCO₃"], ["cyanohydrin, phenylhydrazone, ester; Na₂CO₃ for both pairs", "cyanohydrin, phenylhydrazone, ester; dono ke liye Na₂CO₃"], ["cyanohydrin, phenylhydrazone, anhydride; litmus, Fehling", "cyanohydrin, phenylhydrazone, anhydride; litmus, Fehling"]],
  "pyq-2019-18bOR": ["(1) toluene, benzoic acid  (2) ethanoic acid, ethanoyl chloride", "(1) toluene, benzoin  (2) ethanoic acid, ethanoyl chloride", "(1) chlorobenzene, phenol  (2) ethanoic acid, ethanoyl chloride", "(1) toluene, benzoic acid  (2) propan-2-ol, 2-chloropropane"]
});
}

// ISC Class 12 Chemistry 2018: organic questions (parts the book marks as out of syllabus are left out).
{
const q = (no, marks, topic, text, ans, steps, note) => pyq(2018, no, marks, topic, text, ans, steps, note);
const s = t => [t, t];

q("1(a)(iii)", 1, "co",
  ["Propan-2-ol with iodine and sodium hydroxide gives a ______ precipitate, and the reaction is called the ______ test.", "Propan-2-ol iodine aur NaOH se ______ precipitate deta hai, aur ise ______ test kehte hain."],
  [["Yellow; iodoform test.", "Peela; iodoform test."], s("(CH₃)₂CHOH + 4I₂ + 6NaOH → CHI₃ + CH₃COONa + 5NaI + 5H₂O")],
  [["Iodine first oxidises propan-2-ol to propanone.", "Iodine pehle propan-2-ol ko propanone banata hai.", row("CH₃ CO CH₃"), "CH₃COCH₃"],
   ["Then yellow iodoform separates.", "Phir peela iodoform alag hota hai.", apart("CHI₃ CH₃COONa"), "yellow CHI₃↓"]]);

q("1(b)(i)", 1, "rx-sn",
  ["The intermediate species formed during an SN1 reaction is:<br>(a) a carbocation (b) a free radical (c) a carbanion (d) an intermediate complex", "SN1 reaction mein banne wala intermediate hai:<br>(a) carbocation (b) free radical (c) carbanion (d) intermediate complex"],
  [s("(a) A carbocation.")],
  [["In the slow step the C–X bond breaks by itself.", "Dheeme step mein C–X bond khud tootta hai.", row("(CH₃)₃C Br"), "slow step"],
   ["A carbocation is left, which the nucleophile then attacks.", "Carbocation bachta hai, jis par nucleophile hamla karta hai.", apart("(CH₃)₃C⁺ Br⁻"), "carbocation"]]);

q("1(b)(iv)", 1, "co",
  ["In the dehydration of alcohols to alkenes by heating with conc. H₂SO₄, the initiation step is:<br>(a) formation of carbocation (b) formation of an ester (c) protonation of the alcohol molecule (d) elimination of water",
   "Alcohol ka conc. H₂SO₄ se dehydration: pehla step kya hai?<br>(a) carbocation banna (b) ester banna (c) alcohol molecule par proton lagna (d) paani nikalna"],
  [s("(c) Protonation of the alcohol molecule."), ["The order is: protonation, loss of water to give the carbocation, then loss of H⁺.", "Kram: proton lagna, paani nikal kar carbocation banna, phir H⁺ nikalna."]],
  [["Step 1: an oxygen lone pair takes H⁺.", "Step 1: oxygen ka lone pair H⁺ leta hai.", row("CH₃ CH₂ OH₂⁺"), "protonation"],
   ["Step 2: water leaves and a carbocation forms.", "Step 2: paani nikalta hai aur carbocation banta hai.", row("CH₃ CH₂⁺"), "carbocation"],
   ["Step 3: H⁺ is lost and the double bond forms.", "Step 3: H⁺ nikalta hai aur double bond banta hai.", row("CH₂ CH₂", "="), "alkene"]],
  ["Formation of the carbocation is the second step. A key that gives (a) as the initiation step is wrong.", "Carbocation banna doosra step hai. Pehle step ke liye (a) batane wali key galat hai."]);

q("1(c)", 2, "bio-protein",
  ["Match the organic items: (i) Biodegradable polymer (ii) Zwitter ion, with: dialysis, glycine, Arrhenius equation, PHBV.", "Organic hisse milao: (i) Biodegradable polymer (ii) Zwitter ion, inke saath: dialysis, glycine, Arrhenius equation, PHBV."],
  [["Biodegradable polymer: PHBV", "Biodegradable polymer: PHBV"], ["Zwitter ion: glycine", "Zwitter ion: glycine"]],
  [["PHBV is a polyester that microbes can break down.", "PHBV aisa polyester hai jise keetanu tod sakte hain.", apart("PHBV microbes"), "biodegradable"],
   ["Glycine exists with both a positive and a negative end.", "Glycine mein ek positive aur ek negative sira hota hai.", row("NH₃⁺ CH₂ COO⁻"), "zwitter ion"]]);

q("1(d)(ii)", 2, "co-acidrxn",
  ["Identify A, B, C, D: CH₃CN —H₂O/H⁺→ A —NH₃→ B —heat→ C —Br₂/KOH→ D.", "A, B, C, D pehchano: CH₃CN —H₂O/H⁺→ A —NH₃→ B —heat→ C —Br₂/KOH→ D."],
  [s("A = CH₃COOH, B = CH₃COONH₄, C = CH₃CONH₂, D = CH₃NH₂")],
  [["Hydrolysis of the nitrile gives ethanoic acid.", "Nitrile ke hydrolysis se ethanoic acid.", row("CH₃ CO OH"), "A"],
   ["Ammonia first forms the ammonium salt.", "Ammonia pehle ammonium salt banata hai.", row("CH₃ CO O⁻NH₄⁺"), "B"],
   ["Heating removes water and gives the amide.", "Garam karne par paani nikal kar amide.", row("CH₃ CO NH₂"), "C"],
   ["Br₂/KOH removes one carbon.", "Br₂/KOH ek carbon nikalta hai.", row("CH₃ NH₂"), "D: methanamine"]]);

q("4", 2, "am-diazo",
  ["An aromatic compound [A] heated with NH₃ and Cu₂O at high pressure gives [B]. [B] with ice-cold NaNO₂ and HCl gives [C], which on heating with Cu/HCl gives [A] again. Identify [A], [B], [C] and name the reaction converting the product of this last step.",
   "Aromatic compound [A], NH₃ aur Cu₂O ke saath high pressure par [B] deta hai. [B] thande NaNO₂ aur HCl se [C], jo Cu/HCl ke saath garam karne par wapas [A]. [A], [B], [C] pehchano aur aakhri step ke reaction ka naam batao."],
  [s("A = chlorobenzene, B = aniline, C = benzene diazonium chloride"), ["C → A with Cu powder and HCl is the Gattermann reaction (with CuCl it is the Sandmeyer reaction).", "Cu powder aur HCl se C → A Gattermann reaction hai (CuCl ho to Sandmeyer)."]],
  [["Ammonia with Cu₂O replaces Cl of chlorobenzene.", "Ammonia Cu₂O ke saath chlorobenzene ka Cl badalta hai.", arom("NH₂"), "B: aniline"],
   ["Cold nitrous acid gives the diazonium salt.", "Thanda nitrous acid diazonium salt deta hai.", arom("N₂⁺Cl⁻"), "C"],
   ["Copper powder and HCl put Cl back on the ring.", "Copper powder aur HCl ring par wapas Cl lagate hain.", arom("Cl"), "A: chlorobenzene"]],
  ["A cannot be benzyl chloride: the diazonium salt from an aromatic amine puts the halogen directly on the ring.", "A benzyl chloride nahi ho sakta: aromatic amine ke diazonium salt se halogen seedha ring par aata hai."]);

q("6", 2, "bio-vitdna",
  ["Name the purine and pyrimidine bases present in RNA and in DNA.", "RNA aur DNA mein purine aur pyrimidine base batao."],
  [["RNA: purines adenine, guanine; pyrimidines cytosine, uracil.", "RNA: purine adenine, guanine; pyrimidine cytosine, uracil."], ["DNA: purines adenine, guanine; pyrimidines cytosine, thymine.", "DNA: purine adenine, guanine; pyrimidine cytosine, thymine."]],
  [["Both nucleic acids share the two purines.", "Dono nucleic acid mein do purine same hain.", apart("A G"), "purines"],
   ["RNA uses cytosine and uracil.", "RNA mein cytosine aur uracil.", apart("C U"), "RNA"],
   ["DNA uses cytosine and thymine.", "DNA mein cytosine aur thymine.", apart("C T"), "DNA"]]);

q("7(a)", 2, "phenol",
  ["How will you obtain (balanced equations): (i) picric acid from phenol (ii) ethyl chloride from diethyl ether?", "Balanced equation ke saath: (i) phenol se picric acid (ii) diethyl ether se ethyl chloride."],
  [s("(i) C₆H₅OH + 3HNO₃ —conc. H₂SO₄→ 2,4,6-(O₂N)₃C₆H₂OH + 3H₂O"), s("(ii) C₂H₅OC₂H₅ + PCl₅ → 2C₂H₅Cl + POCl₃")],
  [["(i) Three nitro groups enter at 2, 4 and 6.", "(i) 2, 4, 6 par teen nitro group.", arom("OH", "NO₂", "NO₂", "NO₂"), "picric acid"],
   ["(ii) PCl₅ splits the ether.", "(ii) PCl₅ ether ko tod deta hai.", apart("C₂H₅Cl C₂H₅Cl"), "+ POCl₃"]]);

q("7(b) OR", 2, "ether",
  ["How will you obtain (balanced equations): (i) anisole from phenol (ii) ethyl acetate from ethanol?", "Balanced equation ke saath: (i) phenol se anisole (ii) ethanol se ethyl acetate."],
  [s("(i) C₆H₅OH + NaOH → C₆H₅ONa; C₆H₅ONa + CH₃Br → C₆H₅OCH₃ + NaBr"), s("(ii) C₂H₅OH + CH₃COOH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄)")],
  [["(i) Phenol is turned into phenoxide.", "(i) Phenol ko phenoxide banao.", arom("ONa"), "C₆H₅ONa"],
   ["Methyl bromide gives the ether.", "Methyl bromide se ether.", arom("OCH₃"), "anisole"],
   ["(ii) Ethanol and ethanoic acid give the ester.", "(ii) Ethanol aur ethanoic acid se ester.", row("CH₃ CO O C₂H₅"), "ethyl acetate"]]);

q("14", 3, "am-basicity",
  ["(a) Arrange in increasing basic strength: C₂H₅NH₂, C₆H₅NH₂, (C₂H₅)₂NH. (b) Convert methyl cyanide to ethyl alcohol (equations). (c) What happens when benzene diazonium chloride reacts with phenol in weak alkaline medium?",
   "(a) Basic strength ke badhte kram mein: C₂H₅NH₂, C₆H₅NH₂, (C₂H₅)₂NH. (b) Methyl cyanide se ethyl alcohol (equation). (c) Benzene diazonium chloride phenol se halke alkaline medium mein kya karta hai?"],
  [s("(a) C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH"), s("(b) CH₃CN —H₃O⁺→ CH₃COOH —LiAlH₄→ CH₃CH₂OH"), ["(c) Coupling at the para position gives p-hydroxyazobenzene, an orange dye.", "(c) Para par coupling se p-hydroxyazobenzene, narangi dye."]],
  [["(a) Aniline's lone pair is shared with the ring: weakest.", "(a) Aniline ka lone pair ring ke saath bata hai: sabse kamzor.", arom("NH₂"), "weakest"],
   ["Two ethyl groups push more electrons than one.", "Do ethyl group ek se zyada electron dhakelte hain.", row("C₂H₅ NH C₂H₅"), "strongest"],
   ["(b) Hydrolyse, then reduce.", "(b) Pehle hydrolysis, phir reduction.", row("CH₃ CH₂ OH"), "C₂H₅OH"],
   ["(c) The two rings join through N=N.", "(c) Dono ring N=N se judti hain.", row("C₆H₅ N N C₆H₄OH", "-=-"), "orange dye"]]);

q("18(a)", 5, "co-addition",
  ["(i) Give balanced equations: (1) benzaldehyde with hydrazine (2) acetic acid with PCl₅ (3) acetone with sodium bisulphite. (ii) Give a test to distinguish: (1) ethanol and acetic acid (2) acetaldehyde and benzaldehyde.",
   "(i) Balanced equation: (1) benzaldehyde aur hydrazine (2) acetic acid aur PCl₅ (3) acetone aur sodium bisulphite. (ii) Test se pehchano: (1) ethanol aur acetic acid (2) acetaldehyde aur benzaldehyde."],
  [s("(1) C₆H₅CHO + NH₂NH₂ → C₆H₅CH=NNH₂ + H₂O"), s("(2) CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl"), s("(3) (CH₃)₂CO + NaHSO₃ → (CH₃)₂C(OH)SO₃Na"),
   ["(ii)(1) NaHCO₃: acetic acid gives CO₂, ethanol does not.", "(ii)(1) NaHCO₃: acetic acid CO₂ deta hai, ethanol nahi."], ["(ii)(2) Iodoform test: acetaldehyde gives yellow CHI₃, benzaldehyde does not.", "(ii)(2) Iodoform test: acetaldehyde peela CHI₃ deta hai, benzaldehyde nahi."]],
  [["(1) Water leaves and a hydrazone forms.", "(1) Paani nikalta hai aur hydrazone banta hai.", arom("CH=NNH₂"), "hydrazone"],
   ["(2) Cl replaces OH.", "(2) Cl OH ki jagah.", row("CH₃ CO Cl"), "CH₃COCl"],
   ["(3) Bisulphite adds across C=O: a white crystalline product.", "(3) Bisulphite C=O par judta hai: safed crystal.", mol("a:CH₃@0,1.4 c:C@1.5,1.4 b:CH₃@3,1.4 o:OH@1.5,0 s:SO₃Na@1.5,2.9", "a-c c-b c-o c-s"), "(CH₃)₂C(OH)SO₃Na"],
   ["(ii) Only the acid frees CO₂.", "(ii) Sirf acid CO₂ nikalta hai.", row("CH₃ CO OH"), "CO₂↑"],
   ["Only acetaldehyde has the CH₃CO group.", "Sirf acetaldehyde mein CH₃CO group.", row("CH₃ CH O", "-="), "CHI₃↓"]]);

q("18(b) OR", 5, "co-aldol",
  ["(i) Illustrate: (1) Clemmensen reduction (2) Rosenmund reduction (3) HVZ reaction. (ii) Explain: (1) Acetaldehyde undergoes aldol condensation but formaldehyde does not. (2) Acetic acid is a weaker acid than formic acid.",
   "(i) Equation do: (1) Clemmensen (2) Rosenmund (3) HVZ. (ii) Samjhao: (1) Acetaldehyde aldol deta hai par formaldehyde nahi. (2) Acetic acid formic acid se kamzor hai."],
  [s("(1) R₂C=O + 4[H] —Zn/Hg, HCl→ R₂CH₂ + H₂O"), s("(2) RCOCl + H₂ —Pd/BaSO₄→ RCHO + HCl"), s("(3) RCH₂COOH + Br₂ —red P, then H₂O→ RCHBrCOOH + HBr"),
   ["(ii)(1) Aldol needs an α hydrogen; HCHO has no α carbon.", "(ii)(1) Aldol ko α hydrogen chahiye; HCHO mein α carbon hi nahi."], ["(ii)(2) The CH₃ group pushes electrons and destabilises the carboxylate ion.", "(ii)(2) CH₃ group electron dhakel kar carboxylate ion ko asthir karta hai."]],
  [["(1) C=O becomes CH₂.", "(1) C=O CH₂ banta hai.", row("R CH₂ R"), "Clemmensen"],
   ["(2) The acid chloride stops at the aldehyde.", "(2) Acid chloride aldehyde par rukta hai.", row("R CH O", "-="), "Rosenmund"],
   ["(3) Br enters the α position.", "(3) Br α position par.", row("R CHBr CO OH"), "HVZ"],
   ["(ii) Ethanal has α hydrogens on its methyl; methanal has none.", "(ii) Ethanal ke methyl par α hydrogen hain; methanal mein nahi.", row("CH₃ CH O", "-="), "α-H"],
   ["Acetate carries an electron pushing methyl, formate does not.", "Acetate par electron dhakelne wala methyl hai, formate par nahi.", row("CH₃ CO O⁻"), "+I effect"]]);

Object.assign(PYQ_OPTIONS, {
  "pyq-2018-1aiii": ["yellow; iodoform", "white; Lucas", "red; Fehling", "yellow; Tollens'"],
  "pyq-2018-1c": ["biodegradable polymer: PHBV; zwitter ion: glycine", "biodegradable polymer: glycine; zwitter ion: PHBV", "biodegradable polymer: PHBV; zwitter ion: dialysis", "biodegradable polymer: dialysis; zwitter ion: glycine"],
  "pyq-2018-1dii": ["A CH₃COOH, B CH₃COONH₄, C CH₃CONH₂, D CH₃NH₂", "A CH₃COOH, B CH₃CONH₂, C CH₃CN, D C₂H₅NH₂", "A CH₃CHO, B CH₃CH₂NH₂, C C₂H₄, D CH₃NH₂", "A CH₃COOH, B CH₃COONH₄, C CH₃CONH₂, D C₂H₅NH₂"],
  "pyq-2018-4": ["A chlorobenzene, B aniline, C diazonium salt; Gattermann", "A benzyl chloride, B benzylamine, C diazonium salt; Gattermann", "A chlorobenzene, B aniline, C diazonium salt; Wurtz", "A nitrobenzene, B aniline, C phenol; Gattermann"],
  "pyq-2018-6": ["purines A, G in both; pyrimidines C + U (RNA), C + T (DNA)", "purines C, U in RNA; pyrimidines A, G in both", "purines A, G in both; pyrimidines C + T (RNA), C + U (DNA)", "purines A, T in DNA; pyrimidines G, C in both"],
  "pyq-2018-7a": ["(i) nitrate with conc. HNO₃/H₂SO₄  (ii) PCl₅", "(i) bromine water  (ii) PCl₅", "(i) nitrate with conc. HNO₃/H₂SO₄  (ii) NaCl solution", "(i) dilute HNO₃  (ii) Cl₂ water"],
  "pyq-2018-7bOR": ["(i) NaOH, then CH₃Br  (ii) esterify with CH₃COOH", "(i) CH₃OH and NaCl  (ii) esterify with CH₃COOH", "(i) NaOH, then CH₃Br  (ii) heat with conc. H₂SO₄ at 443 K", "(i) CHCl₃ and NaOH  (ii) reduce with LiAlH₄"],
  "pyq-2018-14": [["C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; hydrolyse, then reduce; orange azo dye", "C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; hydrolysis, phir reduction; narangi azo dye"], ["(C₂H₅)₂NH < C₂H₅NH₂ < C₆H₅NH₂; hydrolyse, then reduce; orange azo dye", "(C₂H₅)₂NH < C₂H₅NH₂ < C₆H₅NH₂; hydrolysis, phir reduction; narangi azo dye"], ["C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; heat with Zn dust; orange azo dye", "C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; Zn dust ke saath garam; narangi azo dye"], ["C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; hydrolyse, then reduce; chlorobenzene forms", "C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₂NH; hydrolysis, phir reduction; chlorobenzene banta hai"]],
  "pyq-2018-18a": ["hydrazone, CH₃COCl, bisulphite adduct; NaHCO₃, iodoform", "oxime, CH₃COCl, bisulphite adduct; NaHCO₃, iodoform", "hydrazone, ClCH₂COOH, sulphonic acid; Na metal, Tollens'", "hydrazone, CH₃COCl, bisulphite adduct; Fehling, Lucas"],
  "pyq-2018-18bOR": [["(ii) HCHO has no α hydrogen; CH₃ pushes electrons in acetate", "(ii) HCHO mein α hydrogen nahi; acetate mein CH₃ electron dhakelta hai"], ["(ii) HCHO has no carbonyl group; CH₃ pushes electrons in acetate", "(ii) HCHO mein carbonyl group nahi; acetate mein CH₃ electron dhakelta hai"], ["(ii) HCHO has no α hydrogen; CH₃ pulls electrons in acetate", "(ii) HCHO mein α hydrogen nahi; acetate mein CH₃ electron kheenchta hai"], ["(ii) HCHO is a ketone; formic acid has no O–H", "(ii) HCHO ketone hai; formic acid mein O–H nahi"]]
});
}

// JEE Main 2023, 25 January Shift 1: organic questions. Numbers are the paper's. All 4 marks.
{
const P = "j23-25jan1", s = t => [t, t];

mcqQ(P, "1", "phenol", ["In the preparation of phenol from cumene in presence of air, the intermediate is:", "Hawa ki maujoodgi mein cumene se phenol banane mein intermediate hai:"],
  ["Phenyl ethanoate", "Isopropyl phenyl ether", "Cumene hydroperoxide, C₆H₅C(CH₃)₂OOH", "Cumene itself"], 2,
  [s("C₆H₅CH(CH₃)₂ —O₂→ C₆H₅C(CH₃)₂OOH —H⁺, H₂O→ C₆H₅OH + (CH₃)₂CO")],
  [["Cumene is isopropylbenzene.", "Cumene isopropylbenzene hai.", arom("CH(CH₃)₂"), "cumene"],
   ["Oxygen enters at the tertiary C–H next to the ring.", "Oxygen ring ke bagal wale tertiary C–H mein ghusti hai.", arom("C(CH₃)₂OOH"), "hydroperoxide"],
   ["Acid rearranges it to phenol and acetone.", "Acid ise phenol aur acetone mein badalta hai.", arom("OH"), "phenol + acetone"]],
  undefined, ["Phenyl ethanoate", "Isopropyl phenyl ether", "Cumene hydroperoxide, C₆H₅C(CH₃)₂OOH", "Cumene khud"]);

mcqQ(P, "2", "rx-aryl", ["Which compound reacts slowest in nucleophilic aromatic substitution with OH⁻?", "OH⁻ ke saath nucleophilic aromatic substitution sabse dheema kisme?"],
  ["o-Nitrochlorobenzene", "p-Nitrochlorobenzene", "m-Nitrochlorobenzene", "2,4-Dinitrochlorobenzene"], 2,
  [["A nitro group at ortho or para takes the negative charge of the intermediate by resonance. From meta it cannot.", "Ortho ya para par nitro group resonance se intermediate ka negative charge le leta hai. Meta se nahi le sakta."]],
  [["OH⁻ adds to the carbon holding Cl and a negative charge appears in the ring.", "OH⁻ Cl wale carbon par judta hai aur ring mein negative charge aata hai.", arom("Cl"), "intermediate: carbanion"],
   ["With NO₂ at para or ortho, the charge moves onto the nitro group.", "NO₂ para ya ortho par ho to charge nitro group par chala jata hai.", arom("Cl", "", "NO₂"), "stabilised: fast"],
   ["With NO₂ at meta there is no such help: slowest.", "NO₂ meta par ho to aisi madad nahi: sabse dheema.", arom("Cl", "", "", "NO₂"), "slowest"]]);

mcqQ(P, "4", "b-isomer", ["Which conformation of butane (Newman projection along C2–C3) is the most stable?", "Butane ka kaunsa conformation (C2–C3 ke Newman projection) sabse stable hai?"],
  ["Staggered, methyl groups 60° apart (gauche)", "Staggered, methyl groups 180° apart (anti)", "Eclipsed, methyl over hydrogen", "Eclipsed, methyl over methyl"], 1,
  [["Anti: no torsional strain, and the two bulky methyl groups are as far apart as possible.", "Anti: torsional strain nahi, aur dono bade methyl sabse door."]],
  [["When the methyl groups eclipse each other, strain is greatest.", "Methyl ek doosre ke saamne hon to strain sabse zyada.", mol("a:CH₃@1.2,0.4 c:C@2,1.5 b:CH₃@2.8,0.4", "a-c c-b"), "eclipsed: unstable"],
   ["Turning one carbon by 180° puts them opposite.", "Ek carbon 180° ghumane par woh aamne-saamne ho jate hain.", mol("a:CH₃@0.6,0.4 c:C@2,1.5 b:CH₃@3.4,2.6", "a-c c-b"), "anti: most stable"]],
  undefined, ["Staggered, methyl 60° par (gauche)", "Staggered, methyl 180° par (anti)", "Eclipsed, methyl hydrogen ke saamne", "Eclipsed, methyl methyl ke saamne"]);

mcqQ(P, "6", "co-addition", ["Assertion: Acetal or ketal is stable in basic medium. Reason: The high leaving tendency of the alkoxide ion makes acetal/ketal stable in basic medium.", "Assertion: Acetal ya ketal basic medium mein stable hai. Reason: Alkoxide ion ki zyada leaving tendency ise stable banati hai."],
  ["A is true but R is false", "A is false but R is true", "Both true, R is not the explanation", "Both true, R is the explanation"], 0,
  [["Alkoxide is a poor leaving group, and an acetal has no acidic hydrogen for a base to take. It needs acid to be broken.", "Alkoxide kharab leaving group hai, aur acetal mein base ke lene layak acidic hydrogen nahi. Ise todne ke liye acid chahiye."]],
  [["An acetal has two OR groups on one carbon.", "Acetal mein ek carbon par do OR group.", mol("a:R@0,1.4 c:CH@1.5,1.4 o:OR@3,1.4 p:OR@1.5,0", "a-c c-o c-p"), "acetal"],
   ["A base cannot push RO⁻ out. Acid can, by first protonating the oxygen.", "Base RO⁻ ko bahar nahi kar sakta. Acid pehle oxygen par proton lagakar kar sakta hai.", mol("a:R@0,1.4 c:CH@1.5,1.4 o:O⁺HR@3,1.4 p:OR@1.5,0", "a-c c-o c-p"), "H⁺ needed"]],
  undefined, ["A sahi, R galat", "A galat, R sahi", "Dono sahi, R wajah nahi", "Dono sahi, R wajah hai"]);

mcqQ(P, "9", "x-everyday", ["Which statement about antibiotics is incorrect?", "Antibiotic ke baare mein kaunsa statement galat hai?"],
  ["An antibiotic must be a product of metabolism", "An antibiotic should promote the growth or survival of microorganisms", "An antibiotic can be a synthetic analogue of a natural antibiotic", "An antibiotic should be effective in low concentration"], 1,
  [["An antibiotic kills microorganisms or stops their growth.", "Antibiotic keetanu ko maarta hai ya unki badhat rokta hai."]],
  [["The medicine reaches the bacteria.", "Dawa bacteria tak pahunchti hai.", apart("antibiotic bacteria"), "low concentration", [["p0", "p1"]]],
   ["It stops them; it never helps them grow.", "Woh unhe rokti hai; badhne mein madad kabhi nahi.", apart("antibiotic"), "kill or inhibit"]],
  ["Option (a) reflects the old definition. Today synthetic antibiotics also count, but option (b) is the one that is plainly wrong.", "Option (a) purani definition hai. Aaj synthetic antibiotic bhi gine jate hain, par saaf galat option (b) hai."],
  ["Antibiotic metabolism ka product hona hi chahiye", "Antibiotic keetanu ki badhat ya jeevan ko badhaye", "Antibiotic natural antibiotic ka synthetic analogue ho sakta hai", "Antibiotic kam concentration mein asardaar ho"]);

mcqQ(P, "10", "am-basicity", ["The correct order of basic strength of methyl amines in aqueous medium is:", "Paani mein methyl amines ka sahi basic strength order:"],
  ["Me₃N > Me₂NH > MeNH₂ > NH₃", "Me₂NH > MeNH₂ > Me₃N > NH₃", "Me₂NH > Me₃N > MeNH₂ > NH₃", "NH₃ > Me₃N > MeNH₂ > Me₂NH"], 1,
  [["The +I effect favours more methyl groups, but hydration of the cation and steric hindrance favour fewer. Dimethylamine has the best balance.", "+I effect zyada methyl ko achha maanta hai, par cation ka hydration aur steric hindrance kam ko. Dimethylamine mein santulan sabse achha."]],
  [["Dimethylamine: two electron pushing groups and still two H for hydrogen bonding in the cation.", "Dimethylamine: do electron dhakelne wale group, aur cation mein hydrogen bond ke liye do H.", row("CH₃ NH CH₃"), "strongest"],
   ["Trimethylammonium ion is poorly hydrated.", "Trimethylammonium ion ka hydration kamzor.", mol("a:CH₃@0,1.4 n:N@1.5,1.4 b:CH₃@3,1.4 c:CH₃@1.5,0", "a-n n-b n-c"), "less than MeNH₂"],
   ["Ammonia has no methyl group at all.", "Ammonia mein ek bhi methyl nahi.", apart("NH₃"), "weakest"]]);

mcqQ(P, "15", "am-diazo", ["p-Nitrotoluene —Br₂→ A —Sn/HCl→ B —NaNO₂/HCl, 273–278 K→ C —H₃PO₂/H₂O→ D —(i) KMnO₄/KOH (ii) H₃O⁺→ E. Choose the correct pair.", "p-Nitrotoluene —Br₂→ A —Sn/HCl→ B —NaNO₂/HCl→ C —H₃PO₂→ D —KMnO₄, phir H₃O⁺→ E. Sahi jodi chuno."],
  ["A = 2,6-dibromo-4-nitrotoluene, E = 3,5-dibromobenzoic acid", "A = 2-bromo-4-nitrotoluene, E = 2-bromotoluene", "A = 2-bromo-4-nitrotoluene, E = 2-bromobenzoic acid", "A = 2-bromo-4-nitrotoluene, E = 2-bromo-4-hydroxybenzoic acid"], 2,
  [s("A = 2-bromo-4-nitrotoluene; B = 3-bromo-4-methylaniline; C = diazonium salt; D = 2-bromotoluene; E = 2-bromobenzoic acid")],
  [["Br enters ortho to the methyl group, which is also meta to NO₂.", "Br methyl ke ortho par aata hai, jo NO₂ ke meta par bhi hai.", arom("CH₃", "Br", "NO₂"), "A"],
   ["Sn/HCl reduces NO₂ to NH₂.", "Sn/HCl NO₂ ko NH₂ banata hai.", arom("CH₃", "Br", "NH₂"), "B"],
   ["Diazotisation.", "Diazotisation.", arom("CH₃", "Br", "N₂⁺"), "C"],
   ["H₃PO₂ replaces N₂⁺ by H.", "H₃PO₂ N₂⁺ ki jagah H lagata hai.", arom("CH₃", "Br"), "D: 2-bromotoluene"],
   ["KMnO₄ oxidises the methyl group to COOH.", "KMnO₄ methyl ko COOH banata hai.", arom("COOH", "Br"), "E: 2-bromobenzoic acid"]]);

mcqQ(P, "16", "bio-carbs", ["Haworth structures: A = glucose six-membered ring with the C1 OH down; B = glucose ring with C1 OH up; C = fructose five-membered ring with the C2 OH down; D = fructose ring with C2 OH up. Names: (i) α-D-fructofuranose (ii) β-D-fructofuranose (iii) α-D-glucopyranose (iv) β-D-glucopyranose. Match them.", "Haworth structure: A = glucose ki chhe wali ring, C1 OH neeche; B = C1 OH upar; C = fructose ki paanch wali ring, C2 OH neeche; D = C2 OH upar. Naam: (i) α-D-fructofuranose (ii) β-D-fructofuranose (iii) α-D-glucopyranose (iv) β-D-glucopyranose. Milao."],
  ["A-i, B-ii, C-iii, D-iv", "A-iv, B-iii, C-i, D-ii", "A-iii, B-iv, C-ii, D-i", "A-iii, B-iv, C-i, D-ii"], 3,
  [["In a D sugar Haworth drawing, the anomeric OH down means α, up means β. Six-membered ring = pyranose, five = furanose.", "D sugar ke Haworth mein anomeric OH neeche matlab α, upar matlab β. Chhe wali ring pyranose, paanch wali furanose."]],
  [["Glucose forms a six-membered ring: pyranose.", "Glucose chhe wali ring banata hai: pyranose.", apart("A:α B:β"), "A-iii, B-iv"],
   ["Fructose here forms a five-membered ring: furanose.", "Fructose yahan paanch wali ring: furanose.", apart("C:α D:β"), "C-i, D-ii"]],
  ["D-Glucose is dextrorotatory, (+). Writing it as (−), as the printed names do, is a mistake in the paper; it does not change the match.", "D-Glucose dextrorotatory, yaani (+) hai. Paper ke naam mein (−) likhna galti hai; match par asar nahi."]);

mcqQ(P, "19", "co-redox", ["n-Heptane (P) is converted into benzoic acid (Q) and benzyl alcohol (R). The correct sequence of reagents is:", "n-Heptane (P) se benzoic acid (Q) aur benzyl alcohol (R) banane ka sahi reagent kram:"],
  ["CrO₂Cl₂/H₃O⁺; Cr₂O₃, 770 K, 20 atm; NaOH; H₃O⁺", "KMnO₄/OH⁻; Mo₂O₃, heat; NaOH; H₃O⁺", "Cr₂O₃, 770 K, 20 atm; CrO₂Cl₂/H₃O⁺; NaOH; H₃O⁺", "Mo₂O₃, heat; CrO₂Cl₂/H₃O⁺; NaOH; H₃O⁺"], 2,
  [s("Heptane → toluene → benzaldehyde → (Cannizzaro) benzoic acid + benzyl alcohol")],
  [["Cr₂O₃ at high temperature turns heptane into an aromatic ring: toluene.", "Garam Cr₂O₃ heptane ko aromatic ring banata hai: toluene.", arom("CH₃"), "aromatisation"],
   ["Chromyl chloride (Étard reaction) oxidises only up to the aldehyde.", "Chromyl chloride (Étard reaction) sirf aldehyde tak oxidise karta hai.", arom("CHO"), "benzaldehyde"],
   ["NaOH: Cannizzaro gives alcohol and salt.", "NaOH: Cannizzaro se alcohol aur salt.", arom("CH₂OH"), "R: benzyl alcohol"],
   ["Acid frees benzoic acid.", "Acid benzoic acid deta hai.", arom("COOH"), "Q: benzoic acid"]],
  ["Option (d) says only “Mo₂O₃, heat”. Aromatisation needs an oxide catalyst (Cr₂O₃, V₂O₅ or Mo₂O₃ on alumina) at about 773 K and 10–20 atm, so (c), which states these conditions, is the intended answer.", "Option (d) mein sirf “Mo₂O₃, heat” hai. Aromatisation ko oxide catalyst (alumina par Cr₂O₃, V₂O₅ ya Mo₂O₃), lagbhag 773 K aur 10–20 atm chahiye, isliye conditions batane wala (c) expected jawab hai."]);

mcqQ(P, "23", "b-quant", ["In estimation of sulphur, 0.471 g of an organic compound gave 1.4439 g of barium sulphate. The percentage of sulphur (nearest integer) is: [Ba = 137, S = 32, O = 16]", "Sulphur estimation mein 0.471 g organic compound se 1.4439 g BaSO₄ mila. Sulphur ka percentage (nearest integer): [Ba = 137, S = 32, O = 16]"],
  ["14", "31", "42", "58"], 2,
  [s("% S = (32 / 233) × (1.4439 / 0.471) × 100 = 42.1 ≈ 42")],
  [["233 g of BaSO₄ contains 32 g of sulphur.", "233 g BaSO₄ mein 32 g sulphur.", apart("BaSO₄"), "32/233"],
   ["So 1.4439 g contains 0.198 g of sulphur.", "To 1.4439 g mein 0.198 g sulphur.", apart("S"), "0.198 g"],
   ["Divide by the mass of the compound and multiply by 100.", "Compound ke mass se bhaag dekar 100 se guna.", apart("42%"), "0.198/0.471 × 100"]]);
}

// JEE Main 2023, 25 January Shift 2: organic questions. Q30 is left out: one structure in it is drawn ambiguously.
{
const P = "j23-25jan2", s = t => [t, t];

mcqQ(P, "2", "co", ["1,2,3-Trimethylcyclohexan-1-ol is heated with conc. H₂SO₄. The major product is:", "1,2,3-Trimethylcyclohexan-1-ol ko conc. H₂SO₄ ke saath garam karte hain. Major product:"],
  ["1,5,5-Trimethylcyclohexene", "1,3-Dimethyl-2-methylidenecyclohexane", "1,3,3-Trimethylcyclohexene", "1,2,3-Trimethylcyclohexene"], 3,
  [["The tertiary carbocation loses H from C2, giving the most substituted (four groups) double bond: Saytzeff.", "Tertiary carbocation C2 se H chhodta hai, sabse zyada substituted (chaar group wala) double bond: Saytzeff."]],
  [["Acid protonates OH and water leaves: a 3° carbocation at C1.", "Acid OH par proton lagata hai, paani nikalta hai: C1 par 3° carbocation.", apart("C1⁺ H₂O"), "3° carbocation"],
   ["The H on C2 is removed.", "C2 ka H nikalta hai.", row("C1 C2"), "C1=C2"],
   ["The double bond carries four groups: most stable alkene.", "Double bond par chaar group: sabse stable alkene.", mol("a:C@1.3,1.4 b:C@2.7,1.4 m:CH₃@0.4,0.3 r:ring@0.4,2.5 n:CH₃@3.6,0.3 q:ring@3.6,2.5", "a=b a-m a-r b-n b-q"), "1,2,3-trimethylcyclohexene"]]);

mcqQ(P, "6", "x-polymers", ["Match polymers with uses: A Glyptal, B Neoprene, C Acrilan, D LDP; I flexible pipes, II synthetic wool, III paints and lacquers, IV gaskets.", "Polymer aur use milao: A Glyptal, B Neoprene, C Acrilan, D LDP; I flexible pipes, II synthetic wool, III paint aur lacquer, IV gaskets."],
  ["A-III, B-IV, C-I, D-II", "A-III, B-II, C-IV, D-I", "A-III, B-I, C-IV, D-II", "A-III, B-IV, C-II, D-I"], 3,
  [s("Glyptal: paints; neoprene: gaskets; acrilan (polyacrylonitrile): synthetic wool; low density polythene: flexible pipes")],
  [["Glyptal is a polyester used in coatings; neoprene is an oil resistant rubber.", "Glyptal coating wala polyester hai; neoprene tel-rodhi rubber.", apart("Glyptal Neoprene"), "III, IV"],
   ["Acrilan is made from acrylonitrile and feels like wool; LDP is soft and flexible.", "Acrilan acrylonitrile se banta hai aur oon jaisa; LDP naram aur lachila.", apart("Acrilan LDP"), "II, I"]]);

mcqQ(P, "9", "am-basicity", ["Match amines with pKb values: A aniline, B ethanamine, C N-ethylethanamine, D N,N-diethylethanamine; I 3.25, II 3.00, III 9.38, IV 3.29.", "Amine aur pKb milao: A aniline, B ethanamine, C N-ethylethanamine, D N,N-diethylethanamine; I 3.25, II 3.00, III 9.38, IV 3.29."],
  ["A-III, B-IV, C-II, D-I", "A-III, B-II, C-I, D-IV", "A-I, B-IV, C-II, D-III", "A-III, B-II, C-IV, D-I"], 0,
  [["Smaller pKb means stronger base. Aqueous order: 2° > 3° > 1° ≫ aniline.", "Chhota pKb matlab strong base. Paani mein order: 2° > 3° > 1° ≫ aniline."]],
  [["Aniline is by far the weakest, so it has the largest pKb.", "Aniline sabse kamzor, isliye sabse bada pKb.", arom("NH₂"), "9.38"],
   ["The secondary amine is strongest.", "Secondary amine sabse strong.", row("C₂H₅ NH C₂H₅"), "3.00"],
   ["Then tertiary (3.25), then primary (3.29).", "Phir tertiary (3.25), phir primary (3.29).", row("C₂H₅ NH₂"), "3.29"]]);

mcqQ(P, "10", "b-isomer", ["Match pairs with type of isomerism: A propanamine and N-methylethanamine, B hexan-2-one and hexan-3-one, C ethanamide and hydroxyethanimine, D o-nitrophenol and p-nitrophenol; I metamers, II positional, III functional, IV tautomers.", "Jodi aur isomerism milao: A propanamine aur N-methylethanamine, B hexan-2-one aur hexan-3-one, C ethanamide aur hydroxyethanimine, D o- aur p-nitrophenol; I metamer, II positional, III functional, IV tautomer."],
  ["A-II, B-III, C-I, D-IV", "A-III, B-I, C-IV, D-II", "A-III, B-IV, C-I, D-II", "A-IV, B-III, C-I, D-II"], 1,
  [s("Primary vs secondary amine: functional; alkyl groups on either side of C=O change: metamers; amide vs imidic acid: tautomers; ring position: positional")],
  [["A 1° and a 2° amine are functional isomers.", "1° aur 2° amine functional isomer hain.", row("CH₃ CH₂ CH₂ NH₂"), "A: III"],
   ["The two ketones split the carbon chain differently around C=O.", "Dono ketone C=O ke dono taraf carbon alag baantte hain.", row("CH₃ CO C₄H₉"), "B: I"],
   ["An H moves between O and N: tautomers.", "Ek H O aur N ke beech khisakta hai: tautomer.", row("CH₃ C NH", "-="), "C: IV"],
   ["Only the position of NO₂ differs.", "Sirf NO₂ ki jagah alag.", arom("OH", "NO₂"), "D: II"]]);

mcqQ(P, "13", "b-effects", ["Assertion: Butylated hydroxyanisole added to butter increases its shelf life. Reason: Butylated hydroxyanisole is more reactive towards oxygen than food.", "Assertion: Butter mein butylated hydroxyanisole daalne se shelf life badhti hai. Reason: BHA khaane se zyada tezi se oxygen se react karta hai."],
  ["A is correct, R is not", "A is not correct, R is", "Both correct, R explains A", "Both correct, R does not explain A"], 2,
  [["BHA is an antioxidant: it is used up by oxygen first, so the fat is protected.", "BHA antioxidant hai: oxygen pehle ise khatam karti hai, isliye fat bacha rehta hai."]],
  [["Oxygen turns fats rancid.", "Oxygen fat ko kharab karti hai.", apart("O₂ fat"), "rancidity", [["p0", "p1"]]],
   ["The antioxidant reacts with oxygen first.", "Antioxidant pehle oxygen se react karta hai.", apart("O₂ BHA"), "fat bach gaya / protected", [["p0", "p1"]]]],
  undefined, ["A sahi, R galat", "A galat, R sahi", "Dono sahi, R wajah hai", "Dono sahi, R wajah nahi"]);

mcqQ(P, "14", "b-isomer", ["The isomeric deuterated bromide of formula C₄H₈DBr with two chiral carbon atoms is:", "C₄H₈DBr formula ka kaunsa isomer do chiral carbon wala hai?"],
  ["2-Bromo-2-deuterobutane", "2-Bromo-1-deuterobutane", "2-Bromo-1-deutero-2-methylpropane", "2-Bromo-3-deuterobutane"], 3,
  [["In CH₃–CH(Br)–CH(D)–CH₃ both C2 and C3 carry four different groups.", "CH₃–CH(Br)–CH(D)–CH₃ mein C2 aur C3 dono par chaar alag group."]],
  [["C2 has Br, H, CH₃ and CHDCH₃.", "C2 par Br, H, CH₃ aur CHDCH₃.", row("CH₃ CHBr CHD CH₃"), "chiral C2"],
   ["C3 has D, H, CH₃ and CHBrCH₃: also chiral.", "C3 par D, H, CH₃ aur CHBrCH₃: yeh bhi chiral.", row("CH₃ CHBr CHD CH₃"), "chiral C3"]]);

mcqQ(P, "17", "co-addition", ["2,2-Dimethylpropanal reacts with 2-hydroxy-2-methylpropanoic acid in acid. The major product ‘A’ is:", "2,2-Dimethylpropanal acid mein 2-hydroxy-2-methylpropanoic acid se react karta hai. Major product ‘A’:"],
  ["2-tert-Butyl-5,5-dimethyl-1,3-dioxolan-4-ol", "A cyclic hemiacetal ether that keeps a free COOH group", "An open chain hydroxy ester", "2-tert-Butyl-5,5-dimethyl-1,3-dioxolan-4-one"], 3,
  [["The hydroxy acid uses both its OH and its COOH oxygen on the aldehyde carbon: a five membered cyclic acetal that is also a lactone.", "Hydroxy acid apne OH aur COOH dono ki oxygen se aldehyde carbon par judta hai: paanch wali cyclic acetal jo lactone bhi hai."]],
  [["The alcohol OH adds to the aldehyde first.", "Pehle alcohol OH aldehyde par judta hai.", apart("RCHO HO–C"), "aldehyde + hydroxy acid, H⁺", [["p1", "p0"]]],
   ["Then the acid oxygen closes the ring and water leaves.", "Phir acid ki oxygen ring band karti hai aur paani nikalta hai.", mol("c:CH@1,1.5 o:O@2,0.5 k:C=O@3.2,1 m:CMe₂@3.2,2.4 p:O@1.8,2.9 t:tBu@0,0.6", "c-o o-k k-m m-p p-c c-t"), "dioxolan-4-one"]]);

mcqQ(P, "23", "b-quant", ["A hydrocarbon A has 85.8% carbon and molar mass 84 g mol⁻¹. The number of hydrogen atoms per molecule is:", "Hydrocarbon A mein 85.8% carbon, molar mass 84 g mol⁻¹. Ek molecule mein hydrogen atom:"],
  ["6", "8", "10", "12"], 3,
  [s("Carbon = 0.858 × 84 = 72 g, so 6 C; hydrogen = 84 − 72 = 12, so C₆H₁₂")],
  [["Mass of carbon in one mole.", "Ek mole mein carbon ka mass.", apart("C₆"), "72 g"],
   ["The remaining 12 g is hydrogen.", "Baaki 12 g hydrogen.", apart("C₆H₁₂"), "12 H"]]);
}

// JEE Main 2023, 29 January Shift 1: organic questions.
{
const P = "j23-29jan1", s = t => [t, t];

mcqQ(P, "6", "phenol", ["Increasing order of pKa for: (A) 2,4-dinitrophenol (B) 4-nitrophenol (C) 2,4,5-trimethylphenol (D) phenol (E) 3-chlorophenol.", "pKa ka badhta order: (A) 2,4-dinitrophenol (B) 4-nitrophenol (C) 2,4,5-trimethylphenol (D) phenol (E) 3-chlorophenol."],
  ["A < B < E < D < C", "C < D < E < B < A", "A < E < B < D < C", "C < E < D < B < A"], 0,
  [["Higher acidity means smaller pKa. Electron withdrawing groups raise acidity; methyl groups lower it.", "Zyada acidity matlab chhota pKa. Electron kheenchne wale group acidity badhate hain; methyl ghatate hain."]],
  [["Two nitro groups stabilise phenoxide the most.", "Do nitro group phenoxide ko sabse zyada stable karte hain.", arom("OH", "NO₂", "NO₂"), "A: smallest pKa"],
   ["One para nitro group is next, then meta chlorine.", "Phir para nitro, phir meta chlorine.", arom("OH", "", "NO₂"), "B, then E"],
   ["Methyl groups push electrons: trimethylphenol is the weakest.", "Methyl electron dhakelte hain: trimethylphenol sabse kamzor.", arom("OH", "CH₃", "CH₃", "CH₃"), "C: largest pKa"]]);

mcqQ(P, "8", "x-everyday", ["Match: (A) narrow spectrum antibiotic (B) antiseptic (C) disinfectant (D) broad spectrum antibiotic with (I) furacin (II) sulphur dioxide (III) penicillin G (IV) chloramphenicol.", "Milao: (A) narrow spectrum antibiotic (B) antiseptic (C) disinfectant (D) broad spectrum antibiotic, (I) furacin (II) sulphur dioxide (III) penicillin G (IV) chloramphenicol."],
  ["A-II, B-I, C-IV, D-III", "A-I, B-II, C-IV, D-III", "A-II, B-I, C-III, D-IV", "A-III, B-I, C-II, D-IV"], 3,
  [s("Penicillin G: narrow spectrum; furacin: antiseptic; SO₂ (in very low concentration): disinfectant; chloramphenicol: broad spectrum")],
  [["Penicillin G acts on few kinds of bacteria; chloramphenicol on many.", "Penicillin G kam tarah ke bacteria par; chloramphenicol bahut par.", apart("PenG CAP"), "penicillin G / chloramphenicol"],
   ["Furacin is applied on wounds; SO₂ treats water and objects.", "Furacin ghaav par; SO₂ paani aur cheezon par.", apart("furacin SO₂"), "antiseptic / disinfectant"]]);

mcqQ(P, "11", "bio-protein", ["The number of cyclic tripeptides that can be formed from 2 amino acids A and B is:", "Do amino acid A aur B se kitne cyclic tripeptide ban sakte hain?"],
  ["5", "2", "4", "3"], 2,
  [["In a ring, rotations of a sequence are the same molecule. The possibilities are AAA, BBB, AAB and ABB.", "Ring mein sequence ghumane se wahi molecule. Possibilities: AAA, BBB, AAB, ABB."]],
  [["With one kind only: AAA or BBB.", "Sirf ek tarah se: AAA ya BBB.", apart("AAA BBB"), "2"],
   ["With both: AAB or ABB. ABA is only a rotation of AAB.", "Dono ke saath: AAB ya ABB. ABA bas AAB ka ghumaav hai.", apart("AAB ABB"), "total 4"]],
  ["If the question meant that both amino acids must be used in each peptide, the count would be 2. The paper takes it to mean 4.", "Agar har peptide mein dono amino acid zaroori maane jayein to 2 hota. Paper 4 maanta hai."]);

mcqQ(P, "14", "rx-basics", ["Which orders are correct? (A) b.p.: C₂H₅Cl < C₃H₇Cl < C₄H₉Cl (B) density: C₂H₅Br < C₂H₅Cl < C₂H₅I (C) b.p.: CH₃CH₂Br < CH₃CHBr₂ < CH₃CBr₃ (D) density: CH₃CH₂CHBrI < CH₃CH₂CH₂Br < CH₃CH₂CHBrCl (E) b.p.: n-butyl chloride > isobutyl chloride > tert-butyl chloride.", "Kaunse order sahi hain? (A) b.p.: C₂H₅Cl < C₃H₇Cl < C₄H₉Cl (B) density: C₂H₅Br < C₂H₅Cl < C₂H₅I (C) b.p.: CH₃CH₂Br < CH₃CHBr₂ < CH₃CBr₃ (D) density: CH₃CH₂CHBrI < CH₃CH₂CH₂Br < CH₃CH₂CHBrCl (E) b.p.: n-butyl > isobutyl > tert-butyl chloride."],
  ["B, C and D only", "A, C and D only", "A, B and E only", "A, C and E only"], 3,
  [["Boiling point rises with molar mass and falls with branching. Density rises with heavier halogen: Cl < Br < I.", "Boiling point molar mass se badhta hai, branching se ghatta hai. Density bhaari halogen se badhti hai: Cl < Br < I."]],
  [["A and C: more mass, higher boiling point. True.", "A aur C: zyada mass, zyada boiling point. Sahi.", row("CH₃ CBr₃"), "A, C ✓"],
   ["E: branching makes the molecule compact, so less surface contact. True.", "E: branching se molecule gathila, kam sampark. Sahi.", row("(CH₃)₃C Cl"), "E ✓"],
   ["B and D put a lighter compound above a heavier one. False.", "B aur D halke compound ko bhaari se upar rakhte hain. Galat.", apart("B D"), "✗"]]);

mcqQ(P, "18", "am-basics", ["Match reactions with reagents: (A) Hofmann degradation (B) Clemmensen reduction (C) Cannizzaro reaction (D) Reimer–Tiemann; (I) conc. KOH (II) CHCl₃, NaOH/H₃O⁺ (III) Br₂, NaOH (IV) Zn–Hg/HCl.", "Reaction aur reagent milao: (A) Hofmann degradation (B) Clemmensen (C) Cannizzaro (D) Reimer–Tiemann; (I) conc. KOH (II) CHCl₃, NaOH/H₃O⁺ (III) Br₂, NaOH (IV) Zn–Hg/HCl."],
  ["A-III, B-IV, C-I, D-II", "A-II, B-I, C-III, D-IV", "A-III, B-IV, C-II, D-I", "A-II, B-IV, C-I, D-III"], 0,
  [s("Hofmann: Br₂/NaOH; Clemmensen: Zn–Hg/HCl; Cannizzaro: conc. KOH; Reimer–Tiemann: CHCl₃/NaOH then acid")],
  [["Hofmann makes an amine with one carbon less.", "Hofmann ek carbon kam wala amine banata hai.", row("R NH₂"), "Br₂/NaOH"],
   ["Clemmensen turns C=O into CH₂.", "Clemmensen C=O ko CH₂ banata hai.", row("R CH₂ R"), "Zn–Hg/HCl"],
   ["Cannizzaro and Reimer–Tiemann both use alkali.", "Cannizzaro aur Reimer–Tiemann dono alkali lete hain.", arom("OH", "CHO"), "KOH / CHCl₃"]]);

mcqQ(P, "19", "am-basics", ["C₆H₅CO(CH₂)₃CONH₂ is treated with (1) Zn/Hg, HCl (2) LiAlH₄ (3) H₃O⁺. The major product P is:", "C₆H₅CO(CH₂)₃CONH₂ par (1) Zn/Hg, HCl (2) LiAlH₄ (3) H₃O⁺. Major product P:"],
  ["C₆H₅CH(OH)(CH₂)₃CH₂OH", "C₆H₅CH(OH)(CH₂)₃CH₂NH₂", "C₆H₅CH(OH)(CH₂)₃CH(OH)NH₂", "C₆H₅(CH₂)₅NH₂"], 3,
  [["Clemmensen reduction removes the ketone oxygen; LiAlH₄ then reduces the amide to an amine.", "Clemmensen ketone ki oxygen hatata hai; phir LiAlH₄ amide ko amine banata hai."]],
  [["Start: a ketone at one end, an amide at the other.", "Shuru: ek sire par ketone, doosre par amide.", row("C₆H₅ CO (CH₂)₃ CO NH₂"), "keto amide"],
   ["Zn/Hg turns the ketone into CH₂.", "Zn/Hg ketone ko CH₂ banata hai.", row("C₆H₅ CH₂ (CH₂)₃ CO NH₂"), "C=O → CH₂"],
   ["LiAlH₄ turns CONH₂ into CH₂NH₂.", "LiAlH₄ CONH₂ ko CH₂NH₂ banata hai.", row("C₆H₅ CH₂ (CH₂)₃ CH₂ NH₂"), "C₆H₅(CH₂)₅NH₂"]]);

mcqQ(P, "20", "b-qual", ["Which compound gives a positive Lassaigne test for both nitrogen and halogen?", "Kaunsa compound nitrogen aur halogen dono ke liye Lassaigne test deta hai?"],
  ["NH₂OH·HCl", "CH₃NH₂·HCl", "NH₄Cl", "N₂H₄·HCl"], 1,
  [["Nitrogen is detected as NaCN, so the compound must contain carbon along with nitrogen.", "Nitrogen NaCN ban kar pakdi jati hai, isliye compound mein nitrogen ke saath carbon zaroori."]],
  [["Fusion with sodium must make CN⁻.", "Sodium ke saath fusion se CN⁻ banna chahiye.", apart("Na C N"), "NaCN"],
   ["Only methylamine hydrochloride has carbon, nitrogen and chlorine.", "Sirf methylamine hydrochloride mein carbon, nitrogen aur chlorine.", row("CH₃ NH₃⁺Cl⁻"), "CH₃NH₂·HCl"]]);

mcqQ(P, "25", "hc-alkenes", ["17 mg of a hydrocarbon C₁₀H₁₆ takes up 8.40 mL of H₂ (0 °C, 760 mm). The number of double bonds in it is:", "17 mg hydrocarbon C₁₀H₁₆, 8.40 mL H₂ (0 °C, 760 mm) leta hai. Double bond kitne?"],
  ["1", "2", "3", "4"], 2,
  [s("n(C₁₀H₁₆) = 17/136 = 0.125 mmol; n(H₂) = 8.40/22.4 = 0.375 mmol; ratio 3 : 1"), ["The paper also gives ozonolysis products consistent with three C=C bonds.", "Paper ke ozonolysis products bhi teen C=C se milte hain."]],
  [["Find the moles of the hydrocarbon.", "Hydrocarbon ke mole nikaalo.", apart("C₁₀H₁₆"), "0.125 mmol"],
   ["Find the moles of hydrogen.", "Hydrogen ke mole.", apart("H₂"), "0.375 mmol"],
   ["Three molecules of H₂ per molecule: three double bonds.", "Har molecule par teen H₂: teen double bond.", row("C C", "="), "3"]]);

mcqQ(P, "28", "b-purify", ["On a 6 cm TLC plate the baseline is 0.5 cm above the bottom, the solvent front is 0.5 cm below the top, and compound A is 3.5 cm above the bottom. The retardation factor of A is ____ × 10⁻¹.", "6 cm TLC plate par baseline neeche se 0.5 cm upar, solvent front upar se 0.5 cm neeche, aur compound A neeche se 3.5 cm. A ka retardation factor ____ × 10⁻¹."],
  ["5", "6", "7", "8"], 1,
  [s("Rf = (3.5 − 0.5) / (6 − 0.5 − 0.5) = 3.0 / 5.0 = 0.6 = 6 × 10⁻¹")],
  [["Measure both distances from the baseline, not from the bottom of the plate.", "Dono doori baseline se naapo, plate ke neeche se nahi.", apart("baseline"), "start line"],
   ["Compound moved 3.0 cm, solvent 5.0 cm.", "Compound 3.0 cm chala, solvent 5.0 cm.", apart("3.0 5.0"), "Rf = 0.6"]]);
}

// JEE Main 2023, 29 January Shift 2: organic questions.
// Q15 is left out: none of the printed structures matches the reaction.
{
const P = "j23-29jan2", s = t => [t, t];

mcqQ(P, "2", "x-everyday", ["A doctor prescribed the drug Equanil to a patient. The patient was likely to have symptoms of:", "Doctor ne patient ko Equanil di. Patient ko sambhavtah kis cheez ke lakshan the?"],
  ["Hyperacidity", "Anxiety and stress", "Depression and hypertension", "Stomach ulcers"], 2,
  [["Equanil is a tranquiliser. NCERT lists it for controlling depression and hypertension.", "Equanil tranquiliser hai. NCERT ise depression aur hypertension ke liye batata hai."]],
  [["Antacids and antihistamines treat acidity and ulcers.", "Acidity aur ulcer ka ilaj antacid aur antihistamine se.", apart("antacid"), "not Equanil"],
   ["Tranquilisers act on the nervous system. Equanil is one of them.", "Tranquiliser nervous system par asar karte hain. Equanil unme se ek.", apart("Equanil brain", 2), "tranquiliser"]],
  ["Option (b) is close, since tranquilisers also relieve anxiety and stress. The expected answer is the NCERT line about Equanil: depression and hypertension.", "Option (b) bhi paas hai, kyunki tranquiliser anxiety aur stress bhi ghatate hain. Ummeed wala jawab NCERT ki Equanil wali line hai: depression aur hypertension."]);

mcqQ(P, "3", "am-basics", ["Propanamide reacts with Br₂/KOH(aq) to give:", "Propanamide, Br₂/KOH(aq) se kya deta hai?"],
  ["Propylamine", "Ethyl nitrile", "Propanenitrile", "Ethylamine"], 3,
  [["Hofmann bromamide reaction: the amine has one carbon less than the amide.", "Hofmann bromamide reaction: amine mein amide se ek carbon kam."]],
  [["Propanamide has three carbons.", "Propanamide mein teen carbon.", row("CH₃ CH₂ CO NH₂"), "3 C"],
   ["The C=O carbon leaves as carbonate and NH₂ joins the ethyl group.", "C=O wala carbon carbonate ban kar nikalta hai aur NH₂ ethyl se judta hai.", row("CH₃ CH₂ NH₂"), "ethylamine"]]);

mcqQ(P, "4", "rx-elim", ["Which gives the maximum number of isomeric alkenes on dehydrohalogenation (no rearrangement)?", "Dehydrohalogenation (bina rearrangement) par sabse zyada isomeric alkene kisse banenge?"],
  ["2-Bromopropane", "2-Bromo-3,3-dimethylpentane", "1-Bromo-2-methylbutane", "2-Bromopentane"], 3,
  [["2-Bromopentane gives pent-1-ene, cis-pent-2-ene and trans-pent-2-ene: three.", "2-Bromopentane se pent-1-ene, cis-pent-2-ene aur trans-pent-2-ene: teen."],
   ["The others give only one alkene each.", "Baaki har ek se sirf ek alkene."]],
  [["2-Bromopentane has β hydrogens on both sides.", "2-Bromopentane mein dono taraf β-H.", mol("a:CH₃@0,1.4 b:CHBr@1.4,1.4 c:CH₂@2.8,1.4 d:C₂H₅@4.2,1.4", "a-b b-c c-d"), "two sides"],
   ["Towards C1: pent-1-ene.", "C1 ki taraf: pent-1-ene.", row("CH₂ CH CH₂ C₂H₅", "="), "1"],
   ["Towards C3: pent-2-ene, in cis and trans forms.", "C3 ki taraf: pent-2-ene, cis aur trans.", row("CH₃ CH CH C₂H₅", "-="), "cis + trans: total 3"]]);

mcqQ(P, "9", "bio-protein", ["A tetrapeptide, written from the free NH₂ end, has these side chains: –CH₂C₆H₅, –CH₂CH(CH₃)₂, –CH₂COOH, –CH₂C₆H₄OH. In one letter codes it is:", "Ek tetrapeptide ke side chain, free NH₂ sire se: –CH₂C₆H₅, –CH₂CH(CH₃)₂, –CH₂COOH, –CH₂C₆H₄OH. One letter code mein:"],
  ["PLDY", "FIQY", "YQLF", "FLDY"], 3,
  [["Phenylalanine = F, leucine = L, aspartic acid = D, tyrosine = Y.", "Phenylalanine = F, leucine = L, aspartic acid = D, tyrosine = Y."]],
  [["A peptide is read from the free NH₂ end to the free COOH end.", "Peptide free NH₂ sire se free COOH sire tak padhte hain.", row("H₂N AA AA AA AA"), "N → C"],
   ["CH₂Ph is phenylalanine (F), the branched chain is leucine (L).", "CH₂Ph phenylalanine (F), branched chain leucine (L).", row("F L"), "F, L"],
   ["CH₂COOH is aspartic acid (D), the phenol chain is tyrosine (Y).", "CH₂COOH aspartic acid (D), phenol wali chain tyrosine (Y).", row("F L D Y"), "FLDY"]],
  ["The printed answer key marks PLDY. P is proline, a ring amino acid, which this structure does not have.", "Chhapi answer key PLDY batati hai. P proline hai, ring wala amino acid, jo is structure mein nahi."]);

mcqQ(P, "10", "co", ["1-(1-Methylcyclopentyl)ethanol is heated with H₃O⁺. The major product is:", "1-(1-Methylcyclopentyl)ethanol ko H₃O⁺ ke saath garam karte hain. Major product:"],
  ["1-Methyl-1-vinylcyclopentane", "2,3-Dimethylcyclohexene", "1-Methyl-2-methylidenecyclohexane", "1,2-Dimethylcyclohexene"], 3,
  [["The 2° cation next to the ring expands it to a six-membered ring with a 3° cation; the most substituted alkene forms.", "Ring ke bagal ka 2° cation ring ko chhe member tak phailata hai aur 3° cation banata hai; sabse substituted alkene banta hai."]],
  [["Acid removes OH as water: a 2° cation next to the five-membered ring.", "Acid OH ko paani bana kar nikalta hai: paanch wali ring ke bagal 2° cation.", mol("r:ring@0,1.4 q:CMe@1.5,1.4 c:C⁺H@2.9,1.4 m:CH₃@4.3,1.4", "r-q q-c c-m"), "2° cation"],
   ["A ring bond shifts: the ring grows to six carbons and the charge sits on a 3° carbon.", "Ring ka ek bond khisakta hai: ring chhe carbon ki aur charge 3° carbon par.", mol("a:C⁺Me@1,1 b:CHMe@2.6,1 r:ring-C₄@1.8,2.6", "a-b b-r r-a"), "ring expansion"],
   ["Losing H⁺ from the neighbour gives 1,2-dimethylcyclohexene.", "Padosi se H⁺ nikalne par 1,2-dimethylcyclohexene.", mol("a:CMe@1,1 b:CMe@2.6,1 r:ring-C₄@1.8,2.6", "a=b b-r r-a"), "tetrasubstituted alkene"]]);

mcqQ(P, "13", "x-polymers", ["Match: (A) elastomer (B) fibre (C) thermosetting polymer (D) thermoplastic with (I) urea-formaldehyde resin (II) polystyrene (III) polyester (IV) neoprene.", "Milao: (A) elastomer (B) fibre (C) thermosetting (D) thermoplastic, (I) urea-formaldehyde resin (II) polystyrene (III) polyester (IV) neoprene."],
  ["A-II, B-III, C-I, D-IV", "A-IV, B-III, C-I, D-II", "A-IV, B-I, C-III, D-II", "A-II, B-I, C-IV, D-III"], 1,
  [s("Neoprene: elastomer; polyester: fibre; urea-formaldehyde: thermosetting; polystyrene: thermoplastic")],
  [["Rubber-like neoprene stretches back; polyester pulls into strong threads.", "Rubber jaisa neoprene khinch kar wapas aata hai; polyester mazboot dhaage banata hai.", apart("neoprene polyester", 2.2), "A-IV, B-III"],
   ["Urea-formaldehyde sets hard for good; polystyrene softens on heating again.", "Urea-formaldehyde hamesha ke liye jam jata hai; polystyrene garmi se phir naram.", apart("UF-resin polystyrene", 2.2), "C-I, D-II"]]);

mcqQ(P, "16", "b-quant", ["Burning one mole of a hydrocarbon A needs 9.5 mol O₂ and gives 3 mol water. A is:", "Hydrocarbon A ke ek mole ko jalane mein 9.5 mol O₂ lagti hai aur 3 mol paani banta hai. A hai:"],
  ["C₉H₉", "C₈H₆", "C₉H₆", "C₆H₆"], 1,
  [s("y/2 = 3, so y = 6; x + y/4 = 9.5, so x = 8: C₈H₆")],
  [["All hydrogen ends up in water: 3 mol H₂O holds 6 mol H.", "Saara hydrogen paani mein: 3 mol H₂O mein 6 mol H.", apart("3H₂O"), "y = 6"],
   ["O₂ needed is x + y/4 = 9.5.", "O₂ = x + y/4 = 9.5.", apart("O₂"), "x = 9.5 − 1.5 = 8"],
   ["The formula is C₈H₆.", "Formula C₈H₆.", apart("C₈H₆"), "answer"]]);

mcqQ(P, "28", "b-quant", ["0.01 mol of an organic compound with 60% carbon burns to give 4.4 g CO₂. Its molar mass in g mol⁻¹ is:", "60% carbon wale compound ke 0.01 mol jalne par 4.4 g CO₂. Uska molar mass (g mol⁻¹):"],
  ["100", "120", "200", "440"], 2,
  [s("4.4 g CO₂ = 0.1 mol C, so 10 C per molecule = 120 g; 120 is 60% of M, so M = 200")],
  [["Find the moles of carbon in the CO₂.", "CO₂ se carbon ke mole.", apart("CO₂"), "4.4 / 44 = 0.1 mol"],
   ["Per mole of compound that is 10 mol C = 120 g.", "Compound ke ek mole par 10 mol C = 120 g.", apart("C₁₀"), "120 g"],
   ["120 g is 60% of the molar mass.", "120 g molar mass ka 60% hai.", apart("M"), "120 / 0.6 = 200"]]);
}

// JEE Main 2023, 30 January Shift 1: organic questions.
// Left out: Q5 (a proton label is misprinted) and Q14 (the reason statement can be argued either way).
{
const P = "j23-30jan1", s = t => [t, t];

mcqQ(P, "2", "x-everyday", ["Which one of these is an antacid?", "Inmein se antacid kaun hai?"],
  ["Terfenadine", "Meprobamate", "Brompheniramine", "Ranitidine"], 3,
  [s("Ranitidine: antacid; terfenadine and brompheniramine: antihistamines; meprobamate: tranquiliser")],
  [["Ranitidine stops histamine from reaching the acid making cells of the stomach.", "Ranitidine histamine ko pet ke acid banane wale cell tak pahunchne se rokta hai.", apart("Ranitidine H⁺", 2.2), "less acid"],
   ["The other antihistamines act on allergy, and meprobamate acts on the mind.", "Baaki antihistamine allergy par aur meprobamate man par asar karte hain.", apart("allergy stress", 2), "not antacids"]]);

mcqQ(P, "6", "co-redox", ["Which compound gives a positive Fehling test, and a sodium fusion extract that gives a blood red colour (not Prussian blue)?", "Kaunsa compound Fehling test deta hai, aur uska sodium extract blood red rang deta hai (Prussian blue nahi)?"],
  ["Oxazole-2-carbaldehyde", "Imidazole-2-carbaldehyde", "Thiazole-2-carbaldehyde", "3-(Thiazol-2-yl)propanal"], 3,
  [["Blood red means thiocyanate, so the compound has both N and S. Fehling needs an aliphatic aldehyde: the CHO on the side chain.", "Blood red matlab thiocyanate, yaani N aur S dono. Fehling ko aliphatic aldehyde chahiye: side chain wala CHO."]],
  [["N and S together give NaSCN on fusion with sodium.", "N aur S saath mein sodium fusion par NaSCN dete hain.", apart("Na C N S"), "NaSCN"],
   ["SCN⁻ with Fe³⁺ gives a blood red colour.", "SCN⁻, Fe³⁺ ke saath blood red.", apart("SCN⁻ Fe³⁺"), "blood red"],
   ["An aldehyde joined straight to an aromatic ring does not reduce Fehling; one on a CH₂CH₂ chain does.", "Aromatic ring se seedha juda aldehyde Fehling reduce nahi karta; CH₂CH₂ chain wala karta hai.", row("ring CH₂ CH₂ CHO"), "Fehling ✓"]],
  ["The paper names sodium nitroprusside for the blood red colour. The blood red colour of thiocyanate is the Fe³⁺ test; nitroprusside gives violet with sulphide.", "Paper blood red ke liye sodium nitroprusside likhta hai. Thiocyanate ka blood red Fe³⁺ test hai; nitroprusside sulphide ke saath violet deta hai."]);

mcqQ(P, "7", "hc-alkenes", ["2-Methylpropene gives A with cold H₂SO₄ and B with H₂SO₄ at 80 °C. A and B are:", "2-Methylpropene thande H₂SO₄ se A aur 80 °C par H₂SO₄ se B deta hai. A aur B:"],
  ["A = 2,4,4-trimethylpent-2-ene; B = tert-butyl hydrogen sulphate", "A = tert-butyl hydrogen sulphate; B = 2,4,4-trimethylpent-2-ene", "A = tert-butyl hydrogen sulphate; B = 2,5-dimethylhexane", "A = 5-methylhex-2-ene; B = tert-butyl hydrogen sulphate"], 1,
  [["Cold acid adds across the double bond. Hot acid makes the cation attack a second alkene molecule: dimerisation.", "Thanda acid double bond par judta hai. Garam acid mein cation doosre alkene par hamla karta hai: dimerisation."]],
  [["H⁺ adds to give the 3° cation.", "H⁺ judne se 3° cation.", mol("c:C⁺@1.3,1.4 a:CH₃@0,1.4 b:CH₃@1.3,0 d:CH₃@2.6,1.4", "c-a c-b c-d"), "(CH₃)₃C⁺"],
   ["Cold: HSO₄⁻ joins the cation. This is A.", "Thanda: HSO₄⁻ cation se judta hai. Yahi A.", apart("(CH₃)₃C OSO₃H", 2.2), "A"],
   ["At 80 °C the cation attacks another molecule of alkene, then loses H⁺. This is B.", "80 °C par cation doosre alkene par hamla karta hai, phir H⁺ chhodta hai. Yahi B.", row("Me₂C CH CMe₃", "=", 1.4, "a", 0, 1.7), "B: diisobutylene"]]);

mcqQ(P, "11", "x-polymers", ["Caprolactam heated at high temperature with water gives:", "Caprolactam ko paani ke saath high temperature par garam karne se banta hai:"],
  ["Nylon-6,6", "Nylon-6", "Teflon", "Dacron"], 1,
  [s("Caprolactam, a six carbon cyclic amide, opens and polymerises to nylon-6")],
  [["Water opens the ring of caprolactam to an amino acid.", "Paani caprolactam ki ring khol kar amino acid banata hai.", row("H₂N (CH₂)₅ COOH", "", 1.4, "a", 0, 1.7), "6 carbons"],
   ["These units join end to end: nylon-6.", "Yeh unit sire se sire judte hain: nylon-6.", row("NH (CH₂)₅ CO", "", 1.4, "a", 0, 1.7), "nylon-6"]]);

mcqQ(P, "12", "am-basics", ["Benzyl isocyanide can be made by: (A) C₆H₅CH₂Br + AgCN (B) C₆H₅CH₂NH₂ + CHCl₃/KOH (C) C₆H₅CH₂NHCH₃ + CHCl₃/KOH (D) C₆H₅CH₂OTs + KCN.", "Benzyl isocyanide kisse banega: (A) C₆H₅CH₂Br + AgCN (B) C₆H₅CH₂NH₂ + CHCl₃/KOH (C) C₆H₅CH₂NHCH₃ + CHCl₃/KOH (D) C₆H₅CH₂OTs + KCN."],
  ["A and D", "Only B", "B and C", "A and B"], 3,
  [["AgCN gives isocyanide; a 1° amine gives the carbylamine reaction. A 2° amine does not, and KCN gives the cyanide.", "AgCN isocyanide deta hai; 1° amine carbylamine reaction deta hai. 2° amine nahi deta, aur KCN cyanide banata hai."]],
  [["AgCN is covalent, so carbon is bonded to Ag and the nitrogen lone pair attacks.", "AgCN covalent hai, carbon Ag se bandha hai, isliye nitrogen ka lone pair hamla karta hai.", arom("CH₂NC"), "A ✓"],
   ["A primary amine with chloroform and KOH gives the isocyanide.", "1° amine, chloroform aur KOH se isocyanide.", arom("CH₂NC"), "B ✓"],
   ["C is a 2° amine, and D with KCN gives benzyl cyanide.", "C 2° amine hai, aur D se KCN ke saath benzyl cyanide.", arom("CH₂CN"), "C, D ✗"]]);

mcqQ(P, "19", "rx-aryl", ["Match: (A) C₆H₅Cl + CH₃Cl + Na (B) 2C₆H₅Cl + 2Na (C) C₆H₅N₂⁺Cl⁻ with Cu₂Cl₂ (D) C₂H₅Cl + NaI with (I) Fittig (II) Wurtz–Fittig (III) Finkelstein (IV) Sandmeyer.", "Milao: (A) C₆H₅Cl + CH₃Cl + Na (B) 2C₆H₅Cl + 2Na (C) C₆H₅N₂⁺Cl⁻, Cu₂Cl₂ (D) C₂H₅Cl + NaI, (I) Fittig (II) Wurtz–Fittig (III) Finkelstein (IV) Sandmeyer."],
  ["A-II, B-I, C-IV, D-III", "A-IV, B-II, C-III, D-I", "A-III, B-II, C-IV, D-I", "A-II, B-I, C-III, D-IV"], 0,
  [s("Aryl + alkyl halide: Wurtz–Fittig; two aryl halides: Fittig; diazonium + Cu₂Cl₂: Sandmeyer; halogen exchange with NaI: Finkelstein")],
  [["One aryl and one alkyl halide with sodium: Wurtz–Fittig.", "Ek aryl aur ek alkyl halide, sodium ke saath: Wurtz–Fittig.", arom("CH₃"), "A-II"],
   ["Two aryl halides join: Fittig.", "Do aryl halide judte hain: Fittig.", apart("Ph Ph"), "B-I"],
   ["Diazonium with copper(I) chloride: Sandmeyer. Cl swapped for I: Finkelstein.", "Diazonium aur copper(I) chloride: Sandmeyer. Cl ki jagah I: Finkelstein.", apart("PhCl C₂H₅I", 2), "C-IV, D-III"]]);

mcqQ(P, "26", "phenol", ["A trisubstituted compound A, C₁₀H₁₂O₂, gives a violet colour with neutral FeCl₃. With NaOH and CH₃Br it gives C₁₁H₁₄O₂; with HI it gives CH₃I; with hot conc. NaOH it gives an isomer B. A also decolorises alkaline KMnO₄. The number of π bonds in A is:", "Trisubstituted compound A, C₁₀H₁₂O₂, neutral FeCl₃ se violet rang deta hai. NaOH aur CH₃Br se C₁₁H₁₄O₂; HI se CH₃I; garam conc. NaOH se isomer B. A alkaline KMnO₄ ko berang karta hai. A mein π bond:"],
  ["2", "3", "4", "5"], 2,
  [["A is eugenol: a phenol (OH), a methoxy group and an allyl side chain. Three π bonds in the ring and one in the side chain.", "A eugenol hai: phenol OH, ek methoxy group aur allyl side chain. Ring mein teen π bond aur side chain mein ek."]],
  [["FeCl₃ shows a phenol; HI giving CH₃I shows an OCH₃ group.", "FeCl₃ se phenol; HI se CH₃I matlab OCH₃ group.", arom("OH", "OCH₃", "R"), "OH + OCH₃"],
   ["KMnO₄ shows a C=C in the third group, an allyl chain. Hot alkali moves it into conjugation (isoeugenol).", "KMnO₄ se teesre group mein C=C, allyl chain. Garam alkali use conjugation mein khiska deta hai (isoeugenol).", arom("OH", "OCH₃", "C₃H₅"), "eugenol"],
   ["Count: three in the ring and one outside.", "Ginti: ring mein teen, bahar ek.", arom("OH", "OCH₃", "C₃H₅"), "4 π bonds"]]);
}

// JEE Main 2022, 29 June Shift 1: organic questions.
{
const P = "j22-29jun1", s = t => [t, t];

mcqQ(P, "13", "hc-alkenes", ["An isomer A of C₄H₈, oxidised with KMnO₄/H⁺, gives off a gas and forms a ketone. A is:", "C₄H₈ ka isomer A, KMnO₄/H⁺ se oxidise karne par gas deta hai aur ketone banata hai. A hai:"],
  ["But-1-ene", "cis-But-2-ene", "trans-But-2-ene", "2-Methylpropene"], 3,
  [["A =CH₂ end is oxidised to CO₂. A carbon with two alkyl groups becomes a ketone.", "=CH₂ sira CO₂ ban jata hai. Do alkyl wala carbon ketone banta hai."]],
  [["2-Methylpropene has =CH₂ on one side and two methyl groups on the other.", "2-Methylpropene mein ek taraf =CH₂ aur doosri taraf do methyl.", mol("c:C@1.5,1.4 a:CH₃@0,0.5 b:CH₃@0,2.3 d:CH₂@3,1.4", "c-a c-b c=d"), "A"],
   ["The double bond breaks: propanone and CO₂.", "Double bond toot-ta hai: propanone aur CO₂.", apart("CH₃COCH₃ CO₂↑", 2.4), "ketone + gas"]]);

mcqQ(P, "14", "rx-elim", ["o-Bromophenol is treated with (CH₃)₃CLi to give A, which with CO₂ and then water gives salicylic acid. A is:", "o-Bromophenol (CH₃)₃CLi se A deta hai, jo CO₂ aur phir paani se salicylic acid banata hai. A hai:"],
  ["2-Lithiophenol (ring Li, free OH)", "Dilithium compound: ring C–Li and O–Li", "2-Bromophenyl tert-butyl ether", "2-tert-Butylphenol"], 1,
  [["The organolithium first takes the acidic O–H proton, then exchanges Br for Li.", "Organolithium pehle O–H ka acidic proton leta hai, phir Br ki jagah Li lagata hai."]],
  [["The O–H is acidic, so one equivalent is used to make the lithium phenoxide.", "O–H acidic hai, isliye ek equivalent lithium phenoxide banane mein lagta hai.", arom("OLi", "Br"), "O–Li"],
   ["More reagent exchanges bromine for lithium.", "Aur reagent bromine ko lithium se badalta hai.", arom("OLi", "Li"), "A"],
   ["The carbon bonded to Li attacks CO₂; water gives salicylic acid.", "Li wala carbon CO₂ par hamla karta hai; paani se salicylic acid.", arom("OH", "COOH"), "product"]]);

mcqQ(P, "15", "co-acidrxn", ["Statement I: Esterification of a carboxylic acid with an alcohol is a nucleophilic acyl substitution. Statement II: Electron withdrawing groups in the acid increase the rate of esterification.", "Statement I: Carboxylic acid ka alcohol se esterification nucleophilic acyl substitution hai. Statement II: Acid mein electron kheenchne wale group esterification ki speed badhate hain."],
  ["Both statements are correct", "Both statements are incorrect", "Only Statement I is correct", "Only Statement II is correct"], 0,
  [["The alcohol attacks the acyl carbon and OH is replaced by OR. A more electron poor carbonyl carbon is attacked faster.", "Alcohol acyl carbon par hamla karta hai aur OH ki jagah OR aata hai. Jitna electron-gareeb carbonyl carbon, utna tez hamla."]],
  [["The alcohol is the nucleophile; the carbonyl carbon is its target.", "Alcohol nucleophile hai; carbonyl carbon nishana.", apart("R'OH RCOOH", 2.2), "addition, then elimination", [["p0", "p1"]]],
   ["Water leaves and the ester remains.", "Paani nikalta hai aur ester bachta hai.", row("R CO OR'"), "substitution"],
   ["An electron withdrawing group makes the carbon more positive.", "Electron kheenchne wala group carbon ko aur positive karta hai.", row("Cl CH₂ COOH"), "faster"]],
  null, ["Dono statement sahi", "Dono statement galat", "Sirf Statement I sahi", "Sirf Statement II sahi"]);

mcqQ(P, "16", "am-tests", ["A: aniline with excess bromine water. B: aniline with (i) (CH₃CO)₂O (ii) Br₂/CH₃COOH (iii) HCl. A and B are:", "A: aniline excess bromine water ke saath. B: aniline (i) (CH₃CO)₂O (ii) Br₂/CH₃COOH (iii) HCl. A aur B:"],
  ["p-Bromoaniline and p-bromoaniline", "2,4,6-Tribromoaniline and 2,4,6-tribromoaniline", "2,4,6-Tribromoaniline and p-bromoaniline", "p-Bromoaniline and 2,4,6-tribromoaniline"], 2,
  [["A free NH₂ makes the ring so active that three Br enter. Acetylation tames it, giving one para bromine.", "Khula NH₂ ring ko itna active karta hai ki teen Br ghus jate hain. Acetylation use shaant karta hai: ek para Br."]],
  [["Bromine water on aniline: all of 2, 4 and 6.", "Aniline par bromine water: 2, 4, 6 teeno.", arom("NH₂", "Br", "Br", "Br"), "A"],
   ["Acetylation first: the N lone pair is partly held by C=O.", "Pehle acetylation: N ka lone pair kuch had tak C=O sambhalta hai.", arom("NHCOCH₃"), "protect"],
   ["One bromine goes para, then acid frees NH₂.", "Ek bromine para par, phir acid NH₂ azad karta hai.", arom("NH₂", "", "Br"), "B"]]);

mcqQ(P, "17", "x-polymers", ["Which polymer can be stretched and returns to its shape when the force is removed?", "Kaunsa polymer kheencha ja sakta hai aur force hatane par wapas apne roop mein aata hai?"],
  ["Bakelite", "Nylon-6,6", "Buna-N", "Terylene"], 2,
  [s("Buna-N is a synthetic rubber, an elastomer")],
  [["Elastomers have coiled chains with weak forces and a few cross links.", "Elastomer ki chain kundli jaisi, kamzor force aur kuch cross link.", row("chain S chain"), "springs back"],
   ["Buna-N is such a rubber; nylon and terylene are fibres, bakelite is hard.", "Buna-N aisa rubber hai; nylon aur terylene fibre, bakelite sakht.", apart("Buna-N"), "elastomer"]]);

mcqQ(P, "18", "bio-vitdna", ["The sugars in DNA and RNA respectively are:", "DNA aur RNA mein sugar kramashah:"],
  ["β-D-2-deoxyribose and β-D-deoxyribose", "β-D-2-deoxyribose and β-D-ribose", "β-D-ribose and β-D-2-deoxyribose", "β-D-deoxyribose and β-D-2-deoxyribose"], 1,
  [s("DNA: β-D-2-deoxyribose; RNA: β-D-ribose")],
  [["RNA has ribose, with an OH on carbon 2.", "RNA mein ribose, carbon 2 par OH.", row("C2 OH"), "ribose"],
   ["DNA's sugar lacks that oxygen: 2-deoxyribose.", "DNA ki sugar mein woh oxygen nahi: 2-deoxyribose.", row("C2 H"), "2-deoxyribose"]]);

mcqQ(P, "19", "x-everyday", ["Which compound does NOT contain a sulphur atom?", "Kis compound mein sulphur atom NAHI hai?"],
  ["Cimetidine", "Ranitidine", "Histamine", "Saccharin"], 2,
  [s("Histamine contains only C, H and N")],
  [["Cimetidine and ranitidine each carry sulphur in a side chain.", "Cimetidine aur ranitidine ki side chain mein sulphur.", apart("C N S"), "S present"],
   ["Saccharin has an SO₂ group in its ring.", "Saccharin ki ring mein SO₂ group.", apart("SO₂"), "S present"],
   ["Histamine is an imidazole ring with CH₂CH₂NH₂: no sulphur.", "Histamine imidazole ring aur CH₂CH₂NH₂ hai: sulphur nahi.", row("ring CH₂ CH₂ NH₂"), "no S"]]);

mcqQ(P, "20", "acidity", ["Statement I: Phenols are weakly acidic. Statement II: Therefore they dissolve freely in NaOH and are weaker acids than alcohols and water.", "Statement I: Phenol halka acidic hai. Statement II: Isliye woh NaOH mein aasani se ghulta hai aur alcohol aur paani se kamzor acid hai."],
  ["Both statements are correct", "Both statements are incorrect", "Only Statement I is correct", "Only Statement II is correct"], 2,
  [["Phenols do dissolve in NaOH, but they are stronger acids than alcohols and water.", "Phenol NaOH mein ghulta hai, par woh alcohol aur paani se strong acid hai."]],
  [["Phenol gives phenoxide with NaOH.", "Phenol NaOH se phenoxide deta hai.", arom("O⁻"), "dissolves"],
   ["The ring spreads the charge, which water and alkoxide cannot do.", "Ring charge ko phaila deti hai, jo paani aur alkoxide nahi kar sakte.", arom("O⁻"), "phenol > water > alcohol"]],
  null, ["Dono statement sahi", "Dono statement galat", "Sirf Statement I sahi", "Sirf Statement II sahi"]);

mcqQ(P, "28", "b-quant", ["In Kjeldahl's method, NH₃ from 0.55 g of a compound neutralised 12.5 mL of 1 M H₂SO₄. The percentage of nitrogen (nearest integer) is:", "Kjeldahl method mein 0.55 g compound ke NH₃ ne 12.5 mL 1 M H₂SO₄ neutralise kiya. Nitrogen % (nearest integer):"],
  ["32", "45", "64", "72"], 2,
  [s("H⁺ = 2 × 12.5 = 25 mmol = mmol NH₃; N = 25 × 14 = 350 mg; 350/550 × 100 = 63.6, so 64")],
  [["H₂SO₄ gives two H⁺ per molecule.", "H₂SO₄ har molecule se do H⁺ deta hai.", apart("H₂SO₄ 2NH₃", 2), "25 mmol NH₃"],
   ["Each NH₃ carries one N.", "Har NH₃ mein ek N.", apart("N"), "0.35 g"],
   ["Divide by the sample mass.", "Sample ke mass se bhaag do.", apart("64%"), "63.6 ≈ 64"]]);

mcqQ(P, "29", "b-isomer", ["How many of these have an asymmetric carbon: 2-chlorobutane, H₂NCH₂COBr, alanine, styrene, menthol?", "Inmein se kitno mein asymmetric carbon hai: 2-chlorobutane, H₂NCH₂COBr, alanine, styrene, menthol?"],
  ["2", "3", "4", "5"], 1,
  [s("2-Chlorobutane, alanine and menthol: 3")],
  [["2-Chlorobutane: C2 has H, Cl, CH₃, C₂H₅.", "2-Chlorobutane: C2 par H, Cl, CH₃, C₂H₅.", mol("c:C*@1.3,1.4 a:CH₃@0,1.4 x:Cl@1.3,0 d:C₂H₅@2.8,1.4", "c-a c-x c-d"), "yes"],
   ["Alanine has H, NH₂, CH₃, COOH on one carbon. Menthol has such carbons in its ring.", "Alanine ke ek carbon par H, NH₂, CH₃, COOH. Menthol ki ring mein aise carbon hain.", mol("c:C*@1.3,1.4 a:CH₃@0,1.4 x:NH₂@1.3,0 d:COOH@2.8,1.4", "c-a c-x c-d"), "yes, yes"],
   ["Styrene and the glycine bromide have no carbon with four different groups.", "Styrene aur glycine bromide mein chaar alag group wala carbon nahi.", apart("styrene"), "total 3"]]);

mcqQ(P, "30", "co-redox", ["Glucose with zymase gives A. A, heated with NaOH (and I₂), gives B and CHI₃. The number of carbon atoms in B is:", "Glucose zymase se A deta hai. A ko NaOH (aur I₂) ke saath garam karne par B aur CHI₃. B mein carbon atom:"],
  ["0", "1", "2", "3"], 1,
  [["A is ethanol. The iodoform reaction takes one carbon away as CHI₃, leaving sodium methanoate, HCOONa.", "A ethanol hai. Iodoform reaction ek carbon CHI₃ mein le jati hai, bachta hai sodium methanoate HCOONa."]],
  [["Zymase ferments glucose to ethanol.", "Zymase glucose ko ethanol mein ferment karta hai.", row("CH₃ CH₂ OH"), "A: C₂H₅OH"],
   ["I₂/NaOH splits it into CHI₃ and a salt.", "I₂/NaOH use CHI₃ aur salt mein todta hai.", apart("CHI₃ HCOONa", 2.2), "B has 1 C"]],
  ["The printed scheme shows only NaOH and heat; iodine must also be present to form CHI₃.", "Chhape scheme mein sirf NaOH aur garmi hai; CHI₃ banne ke liye iodine bhi chahiye."]);
}

// JEE Main 2022, 29 June Shift 2: organic questions.
{
const P = "j22-29jun2", s = t => [t, t];

mcqQ(P, "13", "b-effects", ["Which carbocation is the most stable?", "Sabse stable carbocation kaunsa hai?"],
  ["CH₂=C(OCH₃)–CH₂⁺", "CH₂=C(OCH₃)–CH=CH–CH₂⁺", "CH₃O–CH=CH–CH₂⁺", "CH₃O–CH=CH–CH=CH–CH₂⁺"], 3,
  [["The charge can travel through both double bonds to oxygen, which shares its lone pair.", "Charge dono double bond se hokar oxygen tak pahunchta hai, jo apna lone pair deti hai."],
   ["In (a) and (b) the OCH₃ sits where the charge never arrives.", "(a) aur (b) mein OCH₃ aisi jagah hai jahan charge pahunchta hi nahi."]],
  [["The positive charge is next to a double bond.", "Positive charge double bond ke bagal mein.", row("CH₃O CH CH CH CH CH₂⁺", "-=-="), "conjugated"],
   ["The π bonds shift one after the other towards the charge.", "π bond ek ke baad ek charge ki taraf khisakte hain.", row("CH₃O CH⁺ CH CH CH CH₂", "--=-="), "charge next to O"],
   ["Oxygen's lone pair finishes the job: every atom has an octet.", "Oxygen ka lone pair kaam poora karta hai: har atom ka octet.", row("CH₃O⁺ CH CH CH CH CH₂", "=-=-="), "most forms, most stable"]]);

mcqQ(P, "14", "hc-benzene", ["Benzene reacts with CH₃CH₂CH₂Cl and anhydrous AlCl₃. The stable carbocation formed is:", "Benzene, CH₃CH₂CH₂Cl aur anhydrous AlCl₃. Banne wala stable carbocation:"],
  ["CH₃CH₂CH₂⁺", "CH₃CH₂⁺", "CH₃CH⁺CH₃", "C₆H₅CH⁺CH₂CH₃"], 2,
  [s("The 1° propyl cation shifts a hydride to give the 2° isopropyl cation")],
  [["AlCl₃ pulls Cl away, giving a 1° propyl cation.", "AlCl₃ Cl kheench leta hai: 1° propyl cation.", row("CH₃ CH₂ CH₂⁺"), "1°"],
   ["A hydrogen shifts with its electron pair.", "Ek H apne electron pair ke saath khisakta hai.", row("CH₃ CH⁺ CH₃"), "2°: stable"],
   ["The ring attacks it, giving isopropylbenzene.", "Ring us par hamla karti hai: isopropylbenzene.", arom("CHMe₂"), "cumene"]]);

mcqQ(P, "15", "rx-basics", ["Isomers A and B, C₈H₉Br (M = 184), give benzoic acid and p-bromobenzoic acid respectively with KMnO₄. A is optically active and gives a pale yellow precipitate with warm alcoholic AgNO₃. A and B are:", "Isomer A aur B, C₈H₉Br (M = 184), KMnO₄ se kramashah benzoic acid aur p-bromobenzoic acid dete hain. A optically active hai aur garam alcoholic AgNO₃ se halka peela precipitate deta hai. A aur B:"],
  ["C₆H₅CHBrCH₃ and 2-methylbenzyl bromide", "2-Methylbenzyl bromide and 4-bromobenzyl bromide", "C₆H₅CHBrCH₃ and 1-bromo-4-ethylbenzene", "1-Bromo-4-ethylbenzene and C₆H₅CHBrCH₃"], 2,
  [["A has Br on the chiral side chain carbon. B has Br fixed on the ring, para to the ethyl group.", "A mein Br side chain ke chiral carbon par hai. B mein Br ring par, ethyl ke para."]],
  [["A gives benzoic acid, so its Br is in the side chain. It is chiral and gives AgBr.", "A benzoic acid deta hai, to Br side chain mein. Chiral hai aur AgBr deta hai.", arom("CHBrCH₃"), "A"],
   ["B keeps Br after oxidation, so Br is on the ring at para.", "B oxidation ke baad bhi Br rakhta hai, to Br ring par para.", arom("C₂H₅", "", "Br"), "B"],
   ["Oxidation turns any side chain with a benzylic H into COOH.", "Benzylic H wali har side chain oxidise hokar COOH banti hai.", arom("COOH", "", "Br"), "p-bromobenzoic acid"]]);

mcqQ(P, "16", "am-basicity", ["In the Friedel–Crafts alkylation of aniline one gets:", "Aniline ki Friedel–Crafts alkylation mein milta hai:"],
  ["Ortho and para alkylated products", "A secondary amine after acid treatment", "An amide", "A positively charged nitrogen on the benzene ring"], 3,
  [["Aniline is a Lewis base: its lone pair binds AlCl₃, and nitrogen becomes positive. The ring is then deactivated.", "Aniline Lewis base hai: lone pair AlCl₃ se judta hai aur nitrogen positive ho jata hai. Ring deactivate ho jati hai."]],
  [["AlCl₃ is meant to make the electrophile.", "AlCl₃ electrophile banane ke liye hota hai.", apart("AlCl₃ RCl"), "Lewis acid"],
   ["But the nitrogen of aniline grabs it first.", "Par aniline ka nitrogen use pehle pakad leta hai.", arom("N⁺H₂AlCl₃⁻"), "salt forms"],
   ["No alkylation follows.", "Alkylation nahi hoti.", arom("N⁺H₂AlCl₃⁻"), "ring deactivated"]]);

mcqQ(P, "17", "x-polymers", ["Assertion: Dacron is a polyester. Reason: Dacron is made from ethylene glycol and terephthalic acid.", "Assertion: Dacron polyester hai. Reason: Dacron ethylene glycol aur terephthalic acid se banta hai."],
  ["Both true, Reason explains Assertion", "Both true, Reason does not explain", "Assertion true, Reason false", "Assertion false, Reason true"], 0,
  [s("A diol and a dicarboxylic acid join by ester links, which is why Dacron is a polyester")],
  [["Ethylene glycol has two OH groups; terephthalic acid has two COOH groups.", "Ethylene glycol mein do OH; terephthalic acid mein do COOH.", apart("HOCH₂CH₂OH HOOC–Ar–COOH", 3), "two monomers"],
   ["Each OH and COOH make an ester link and water leaves.", "Har OH aur COOH ester link banate hain, paani nikalta hai.", row("O CH₂CH₂ O CO Ar CO", "", 1.4, "a", 0, 1.4), "polyester"]],
  null, ["Dono sahi, Reason sahi wajah", "Dono sahi, Reason wajah nahi", "Assertion sahi, Reason galat", "Assertion galat, Reason sahi"]);

mcqQ(P, "18", "bio-protein", ["Which structure of a protein is not affected by heating?", "Protein ka kaunsa structure garam karne se nahi badalta?"],
  ["Secondary", "Tertiary", "Primary", "Quaternary"], 2,
  [s("Heating breaks H-bonds and other weak forces, not the peptide bonds of the primary structure")],
  [["The folded shape is held by weak forces.", "Muda hua aakar kamzor force se tika hai.", apart("fold H-bonds", 2), "2°, 3°, 4°"],
   ["Heat breaks them: denaturation.", "Garmi unhe todti hai: denaturation.", apart("unfolded"), "shape lost"],
   ["The amino acid sequence, held by peptide bonds, stays.", "Peptide bond se juda amino acid kram bana rehta hai.", row("AA AA AA AA"), "primary stays"]]);

mcqQ(P, "19", "x-everyday", ["A mixture of chloroxylenol and terpineol is an example of:", "Chloroxylenol aur terpineol ka mixture kiska udaharan hai?"],
  ["Antiseptic", "Pesticide", "Disinfectant", "Narcotic analgesic"], 0,
  [s("This mixture is Dettol, an antiseptic")],
  [["Chloroxylenol is a substituted phenol.", "Chloroxylenol substituted phenol hai.", arom("OH", "CH₃", "Cl", "CH₃"), "chloroxylenol"],
   ["With terpineol it makes Dettol, used on skin and wounds.", "Terpineol ke saath Dettol banta hai, jo skin aur ghaav par lagta hai.", apart("Dettol"), "antiseptic"]]);

mcqQ(P, "28", "pehchaan", ["The number of chiral alcohols with molecular formula C₄H₁₀O (counting by constitution) is:", "C₄H₁₀O formula wale chiral alcohol (structure ke hisaab se) kitne hain?"],
  ["0", "1", "2", "3"], 1,
  [["Only butan-2-ol has a carbon with four different groups. It exists as a pair of mirror images.", "Sirf butan-2-ol mein chaar alag group wala carbon hai. Uske do mirror image roop hote hain."]],
  [["Four alcohols: butan-1-ol, butan-2-ol, 2-methylpropan-1-ol and 2-methylpropan-2-ol.", "Chaar alcohol: butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol.", apart("1° 2° 1° 3°"), "4 isomers"],
   ["In butan-2-ol, C2 has H, OH, CH₃ and C₂H₅.", "Butan-2-ol mein C2 par H, OH, CH₃, C₂H₅.", mol("c:C*@1.3,1.4 a:CH₃@0,1.4 x:OH@1.3,0 d:C₂H₅@2.8,1.4", "c-a c-x c-d"), "chiral: 1"]]);

mcqQ(P, "29", "banana", ["Cyclohexanol is treated with (i) K₂Cr₂O₇ (ii) C₆H₅MgBr (iii) H₂O (iv) H⁺, heat. The number of sp² carbons in the major product is:", "Cyclohexanol par (i) K₂Cr₂O₇ (ii) C₆H₅MgBr (iii) H₂O (iv) H⁺, heat. Major product mein sp² carbon:"],
  ["6", "7", "8", "12"], 2,
  [s("The product is 1-phenylcyclohexene: 6 ring carbons of benzene + 2 of the alkene = 8")],
  [["Oxidation gives cyclohexanone.", "Oxidation se cyclohexanone.", mol("r:ring@0,1.4 o:O@1.6,1.4", "r=o"), "ketone"],
   ["The Grignard reagent adds a phenyl group: a 3° alcohol.", "Grignard reagent phenyl jodta hai: 3° alcohol.", apart("1-phenylcyclohexanol", 3), "3° alcohol"],
   ["Acid and heat remove water; the double bond is next to the benzene ring.", "Acid aur garmi paani nikalte hain; double bond benzene ring ke bagal mein.", apart("Ph–C=CH", 2.4), "6 + 2 = 8 sp²"]]);

mcqQ(P, "30", "co-aldol", ["Cyclohexanone is treated with OH⁻ and heated. The number of π electrons in the major product is:", "Cyclohexanone ko OH⁻ ke saath garam karte hain. Major product mein π electron:"],
  ["2", "4", "6", "8"], 1,
  [s("Aldol condensation gives 2-cyclohexylidenecyclohexanone: one C=C and one C=O, 4 π electrons")],
  [["One molecule loses an α-H and becomes the enolate.", "Ek molecule α-H khokar enolate banta hai.", apart("enolate ketone", 2.2), "attack", [["p0", "p1"]]],
   ["The aldol then loses water.", "Phir aldol paani chhodta hai.", apart("–H₂O"), "condensation"],
   ["The product has C=C joined to C=O.", "Product mein C=C, C=O se juda.", row("C C C O", "=-="), "2 π bonds = 4 π e⁻"]]);
}

// JEE Main 2023, 24 January Shift 1: organic questions.
// Q3 (stability of drawn resonance structures) is left out.
{
const P = "j23-24jan1", s = t => [t, t];

mcqQ(P, "1", "ether", ["A is formed from 3-(hydroxymethyl)phenol with HBr and heat; B from 3-methoxyphenol with HBr and heat. A and B are:", "A, 3-(hydroxymethyl)phenol se HBr aur garmi par banta hai; B, 3-methoxyphenol se. A aur B:"],
  ["A = 3-(bromomethyl)phenol; B = 3-bromoanisole", "A = 3-(bromomethyl)phenol; B = benzene-1,3-diol", "A = (3-bromophenyl)methanol; B = 1,3-dibromobenzene", "A = 3-(bromomethyl)phenol; B = 3-bromophenol"], 1,
  [["The benzylic OH is replaced by Br. The OH on the ring is not. An aryl methyl ether is cut between O and CH₃.", "Benzylic OH ki jagah Br aata hai. Ring wala OH nahi badalta. Aryl methyl ether O aur CH₃ ke beech se kat-ta hai."]],
  [["The CH₂OH carbon gives a stable benzylic cation, so Br⁻ replaces it.", "CH₂OH carbon stable benzylic cation deta hai, isliye Br⁻ uski jagah aata hai.", arom("OH", "", "", "CH₂Br"), "A"],
   ["The ring C–O bond is too strong to break, so in the ether Br⁻ attacks CH₃.", "Ring ka C–O bond bahut mazboot, isliye ether mein Br⁻ CH₃ par hamla karta hai.", arom("OH", "", "", "OCH₃"), "CH₃Br leaves"],
   ["What remains is a second OH.", "Bachta hai doosra OH.", arom("OH", "", "", "OH"), "B: resorcinol"]]);

mcqQ(P, "4", "banana", ["4-Chloroacetophenone with (i) NaCN/HOAc gives P; EtOH/H⁺ gives Q; excess MeMgBr then H₃O⁺ gives R. R is:", "4-Chloroacetophenone (i) NaCN/HOAc se P; EtOH/H⁺ se Q; excess MeMgBr phir H₃O⁺ se R. R hai:"],
  ["2-(4-Cyanophenyl)-3,3-dimethylbutan-2-ol", "2-(4-Chlorophenyl)-3-methylbutane-2,3-diol", "2-(4-Chlorophenyl)propan-2-ol", "2-(4-Cyanophenyl)-3-methylbutan-2-ol"], 1,
  [["P is the cyanohydrin, Q the hydroxy ester. Two methyl groups add to the ester carbon, giving a diol.", "P cyanohydrin, Q hydroxy ester. Ester carbon par do methyl judte hain: diol."]],
  [["HCN adds to the ketone.", "HCN ketone par judta hai.", mol("c:C@1.5,1.4 a:ArCl@0,1.4 o:OH@1.5,0 n:CN@3,1.4 m:CH₃@1.5,2.8", "c-a c-o c-n c-m"), "P"],
   ["Acid and ethanol turn CN into an ester.", "Acid aur ethanol CN ko ester banate hain.", mol("c:C@1.5,1.4 a:ArCl@0,1.4 o:OH@1.5,0 n:COOEt@3.2,1.4 m:CH₃@1.5,2.8", "c-a c-o c-n c-m"), "Q"],
   ["Two MeMgBr add to the ester carbon. The ring C–Cl is untouched.", "Do MeMgBr ester carbon par judte hain. Ring ka C–Cl waisa hi.", mol("c:C@1.5,1.4 a:ArCl@0,1.4 o:OH@1.5,0 n:CMe₂OH@3.4,1.4 m:CH₃@1.5,2.8", "c-a c-o c-n c-m"), "R: diol"]],
  ["The paper writes 2MeMgBr. One more equivalent is used up by the free OH group, so in practice an excess is needed.", "Paper 2MeMgBr likhta hai. Khula OH ek aur equivalent kha jata hai, isliye asal mein excess chahiye."]);

mcqQ(P, "10", "co", ["2-Cyclobutylpropene reacts with HBr. The major product A is:", "2-Cyclobutylpropene HBr se react karta hai. Major product A:"],
  ["2-Bromo-1,1-dimethylcyclopentane", "1-Bromo-1-methylcyclohexane", "1-Bromo-1,2-dimethylcyclopentane", "1-Bromo-2-methylcyclohexane"], 2,
  [["H⁺ gives a 3° cation beside the four-membered ring. The ring expands to relieve strain, then a hydride shifts to make a 3° cation again.", "H⁺ se chaar wali ring ke bagal 3° cation. Strain kam karne ko ring phailti hai, phir hydride shift se dobara 3° cation."]],
  [["H⁺ adds to the CH₂ end.", "H⁺ CH₂ sire par judta hai.", mol("r:ring-C₄@0,1.4 c:C⁺@1.7,1.4 a:CH₃@1.7,0 b:CH₃@3,1.4", "r-c c-a c-b"), "3° cation"],
   ["A ring bond moves to the cation: five-membered ring, 2° cation.", "Ring ka bond cation par jata hai: paanch wali ring, 2° cation.", mol("a:CMe₂@1,1.4 b:C⁺H@2.8,1.4", "a-b"), "ring expansion"],
   ["A hydride shift places the charge on the carbon with a methyl; Br⁻ joins there.", "Hydride shift charge ko methyl wale carbon par le jata hai; Br⁻ wahin judta hai.", mol("a:CMeBr@1,1.4 b:CHMe@2.8,1.4", "a-b"), "1-bromo-1,2-dimethylcyclopentane"]]);

mcqQ(P, "12", "x-everyday", ["Statement I: Noradrenaline is a neurotransmitter. Statement II: A low level of noradrenaline is not the cause of depression.", "Statement I: Noradrenaline ek neurotransmitter hai. Statement II: Noradrenaline ka kam level depression ki wajah nahi hai."],
  ["Only Statement I is correct", "Both statements are correct", "Both statements are incorrect", "Only Statement II is correct"], 0,
  [s("NCERT: when the level of noradrenaline is low, the person suffers from depression")],
  [["Noradrenaline carries signals that affect mood.", "Noradrenaline mood par asar wale signal le jata hai.", apart("nerve nerve", 2), "neurotransmitter"],
   ["Too little of it means weak signals and a low mood.", "Kam ho to signal kamzor aur mood gira hua.", apart("low NA", 2), "depression"]],
  null, ["Sirf Statement I sahi", "Dono statement sahi", "Dono statement galat", "Sirf Statement II sahi"]);

mcqQ(P, "14", "co-aldol", ["X with (i) HCHO, KOH (ii) alc. KCN (iii) H₃O⁺ gives a lactone with an OH on the carbon next to C=O and two methyl groups on the next carbon. X is:", "X, (i) HCHO, KOH (ii) alc. KCN (iii) H₃O⁺ se aisa lactone deta hai jisme C=O ke bagal wale carbon par OH aur uske agle carbon par do methyl. X hai:"],
  ["HOCH₂C(CH₃)₂CHO", "HOCH₂CH₂CH₂CH₂CHO", "CH₃CH₂CH₂CHO", "(CH₃)₂CHCHO"], 3,
  [["Crossed aldol with formaldehyde, then cyanohydrin, then hydrolysis and ring closing.", "Formaldehyde se crossed aldol, phir cyanohydrin, phir hydrolysis aur ring band."]],
  [["The α-H of 2-methylpropanal lets it add to formaldehyde.", "2-Methylpropanal ka α-H use formaldehyde par judne deta hai.", row("HOCH₂ CMe₂ CHO", "", 1.4, "a", 0, 1.6), "aldol"],
   ["KCN adds to the CHO group.", "KCN CHO par judta hai.", row("HOCH₂ CMe₂ CH(OH) CN", "", 1.4, "a", 0, 1.7), "cyanohydrin"],
   ["CN becomes COOH, which closes a five-membered ring with the CH₂OH.", "CN COOH banta hai, jo CH₂OH ke saath paanch wali ring band karta hai.", apart("lactone"), "pantolactone"]]);

mcqQ(P, "16", "rx-poly", ["Which statement about freons is true?", "Freon ke baare mein kaunsa kathan sahi hai?"],
  ["They are radicals of chlorine and chlorine monoxide", "They are chemicals that cause skin cancer", "They are chlorofluorocarbon compounds", "All radicals are called freons"], 2,
  [s("Freons are chlorofluorocarbons of methane and ethane")],
  [["CCl₂F₂ is Freon-12.", "CCl₂F₂ Freon-12 hai.", mol("c:C@1.3,1.4 a:Cl@0,1.4 b:Cl@1.3,0 d:F@2.6,1.4 e:F@1.3,2.8", "c-a c-b c-d c-e"), "CFC"],
   ["In the stratosphere UV breaks them and the Cl atoms harm ozone. The radicals are products, not the freon.", "Stratosphere mein UV unhe todta hai aur Cl atom ozone ko nuksaan karte hain. Radical product hain, freon nahi.", apart("Cl• O₃"), "ozone loss"]]);

mcqQ(P, "19", "rx-sn", ["Assertion: Hydrolysis of an alkyl chloride is slow, but NaI makes it faster. Reason: I⁻ is a good nucleophile as well as a good leaving group.", "Assertion: Alkyl chloride ka hydrolysis dheema hai, par NaI use tez karta hai. Reason: I⁻ achha nucleophile bhi hai aur achha leaving group bhi."],
  ["Assertion false, Reason true", "Assertion true, Reason false", "Both true, Reason does not explain", "Both true, Reason explains Assertion"], 3,
  [["I⁻ replaces Cl quickly, and then OH⁻ replaces I quickly. Both qualities in the Reason are what make it a catalyst.", "I⁻ jaldi Cl ki jagah leta hai, phir OH⁻ jaldi I ki jagah. Reason ke dono gun hi use catalyst banate hain."]],
  [["As a good nucleophile, I⁻ attacks the alkyl chloride.", "Achha nucleophile hone se I⁻ alkyl chloride par hamla karta hai.", apart("I⁻ R Cl", 1.5), "R–I forms", [["p0", "p1"]]],
   ["As a good leaving group, it is easily pushed out by OH⁻.", "Achha leaving group hone se OH⁻ use aasani se nikal deta hai.", apart("OH⁻ R I", 1.5), "R–OH", [["p0", "p1"]]],
   ["I⁻ comes out unchanged and goes round again.", "I⁻ waisa hi wapas aata hai aur phir chakkar lagata hai.", apart("I⁻"), "catalyst"]],
  ["The printed key marks (c), although its own explanation uses exactly the points in the Reason.", "Chhapi key (c) batati hai, jabki uska apna explanation Reason ki hi baatein istemal karta hai."],
  ["Assertion galat, Reason sahi", "Assertion sahi, Reason galat", "Dono sahi, Reason wajah nahi", "Dono sahi, Reason sahi wajah"]);

mcqQ(P, "26", "b-quant", ["The percentage of nitrogen in uracil, C₄H₄N₂O₂, is:", "Uracil, C₄H₄N₂O₂, mein nitrogen ka pratishat:"],
  ["12.5", "20", "25", "28"], 2,
  [s("M = 48 + 4 + 28 + 32 = 112; N = 28/112 × 100 = 25%")],
  [["Count the atoms in the ring and its groups.", "Ring aur group ke atom gino.", apart("C₄H₄N₂O₂", 2), "M = 112"],
   ["Two nitrogen atoms weigh 28.", "Do nitrogen atom ka bhaar 28.", apart("N N"), "28 / 112 = 25%"]]);

mcqQ(P, "28", "rx-aryl", ["A benzene ring carries –CH=CHCl, –Cl and –CHCl–C(CH₃)₂Cl. With AgNO₃, how many moles of AgCl form per mole?", "Benzene ring par –CH=CHCl, –Cl aur –CHCl–C(CH₃)₂Cl hain. AgNO₃ se prati mole kitne mole AgCl banenge?"],
  ["1", "2", "3", "4"], 1,
  [["Only the benzylic Cl and the tertiary Cl ionise. The vinylic and aryl C–Cl bonds do not break.", "Sirf benzylic aur 3° Cl ion banate hain. Vinylic aur aryl C–Cl bond nahi toot-te."]],
  [["Cl on a double bond carbon or on the ring has partial double bond character.", "Double bond carbon ya ring wale Cl mein kuch double bond gun hai.", arom("Cl"), "no AgCl"],
   ["Cl on the benzylic carbon leaves as Cl⁻.", "Benzylic carbon ka Cl, Cl⁻ ban kar nikalta hai.", arom("CH⁺R"), "AgCl 1"],
   ["Cl on the tertiary carbon also leaves.", "3° carbon ka Cl bhi nikalta hai.", apart("C⁺Me₂"), "AgCl 2"]]);
}

// JEE Main 2023, 24 January Shift 2: organic questions.
// Q7 (reductions shown only as small drawings) is left out.
{
const P = "j23-24jan2", s = t => [t, t];

mcqQ(P, "5", "co-aldol", ["Which loses a proton most readily in base: (a) pentane-2,4-dione (b) dimethyl malonate (c) methyl acetoacetate?", "Base mein sabse aasani se proton kaun dega: (a) pentane-2,4-dione (b) dimethyl malonate (c) methyl acetoacetate?"],
  ["c only", "a only", "Both a and c", "b only"], 1,
  [["The CH₂ between two ketone groups is the most acidic. An ester C=O pulls less, because its OCH₃ also feeds electrons into it.", "Do ketone ke beech ka CH₂ sabse acidic hai. Ester ka C=O kam kheenchta hai, kyunki OCH₃ bhi use electron deta hai."]],
  [["After H⁺ leaves, both C=O groups share the negative charge.", "H⁺ jane ke baad dono C=O negative charge baant-te hain.", row("CH₃ CO CH⁻ CO CH₃"), "enolate"],
   ["In an ester, oxygen of OCH₃ competes for the same C=O.", "Ester mein OCH₃ ki oxygen usi C=O ke liye muqabla karti hai.", row("CH₃O CO CH⁻ CO OCH₃"), "less stabilised"],
   ["pKa about 9, 11 and 13: the diketone wins.", "pKa lagbhag 9, 11, 13: diketone aage.", apart("a>c>b"), "a"]],
  null, ["sirf c", "sirf a", "a aur c dono", "sirf b"]);

mcqQ(P, "12", "x-everyday", ["Match: (A) antifertility drug (B) tranquiliser (C) antihistamine (D) antibiotic with (I) norethindrone (II) meprobamate (III) seldane (IV) ampicillin.", "Milao: (A) antifertility drug (B) tranquiliser (C) antihistamine (D) antibiotic, (I) norethindrone (II) meprobamate (III) seldane (IV) ampicillin."],
  ["A-I, B-III, C-II, D-IV", "A-IV, B-III, C-II, D-I", "A-I, B-II, C-III, D-IV", "A-II, B-I, C-III, D-IV"], 2,
  [s("Norethindrone: antifertility; meprobamate: tranquiliser; seldane: antihistamine; ampicillin: antibiotic")],
  [["Norethindrone is used in birth control pills; meprobamate calms.", "Norethindrone garbh-nirodhak goli mein; meprobamate shaant karta hai.", apart("norethindrone meprobamate", 3), "A-I, B-II"],
   ["Seldane works against allergy; ampicillin against bacteria.", "Seldane allergy ke khilaaf; ampicillin bacteria ke.", apart("seldane ampicillin", 2.6), "C-III, D-IV"]]);

mcqQ(P, "13", "banana", ["2-Methylbut-1-ene gives A with (BH₃/THF, then H₂O₂/OH⁻) and B with (Hg(OAc)₂/H₂O, then NaBH₄). A and B are:", "2-Methylbut-1-ene (BH₃/THF, phir H₂O₂/OH⁻) se A aur (Hg(OAc)₂/H₂O, phir NaBH₄) se B deta hai. A aur B:"],
  ["A = 2-methylbutan-1-ol, B = 2-methylbutan-1-ol", "A = 2-methylbutan-1-ol, B = 2-methylbutan-2-ol", "A = 2-methylbutan-2-ol, B = 2-methylbutan-2-ol", "A = 2-methylbutan-2-ol, B = 2-methylbutan-1-ol"], 1,
  [s("Hydroboration–oxidation: anti-Markovnikov; oxymercuration–demercuration: Markovnikov, no rearrangement")],
  [["Start with the alkene.", "Alkene se shuru.", mol("c:C@1.5,1.4 m:CH₃@1.5,0 e:C₂H₅@0,1.4 d:CH₂@3,1.4", "c-m c-e c=d"), "2-methylbut-1-ene"],
   ["Boron goes to the free end, so OH ends up there.", "Boron khule sire par jata hai, isliye OH wahin.", mol("c:CH@1.5,1.4 m:CH₃@1.5,0 e:C₂H₅@0,1.4 d:CH₂OH@3.2,1.4", "c-m c-e c-d"), "A: 1° alcohol"],
   ["Mercury route puts OH on the more substituted carbon.", "Mercury wale raaste mein OH zyada substituted carbon par.", mol("c:C@1.5,1.4 m:CH₃@1.5,0 e:C₂H₅@0,1.4 d:CH₃@3,1.4 o:OH@1.5,2.8", "c-m c-e c-d c-o"), "B: 3° alcohol"]]);

mcqQ(P, "14", "hc-benzene", ["Assertion: Benzene is more stable than the hypothetical cyclohexatriene. Reason: The delocalised π cloud is attracted more strongly by the carbon nuclei.", "Assertion: Benzene kalpit cyclohexatriene se zyada stable hai. Reason: Delocalised π cloud ko carbon nuclei zyada zor se kheenchte hain."],
  ["Both true, Reason explains Assertion", "Both true, Reason does not explain", "Assertion false, Reason true", "Assertion true, Reason false"], 0,
  [["NCERT gives this reason: the delocalised electrons are attracted by more nuclei than electrons of an isolated double bond.", "NCERT yahi wajah deta hai: delocalised electron ko alag double bond ke electron se zyada nuclei kheenchte hain."]],
  [["In cyclohexatriene each π pair would stay between two carbons.", "Cyclohexatriene mein har π pair do carbon ke beech rehta.", apart("C=C C=C C=C"), "localised"],
   ["In benzene the six electrons spread over all six carbons.", "Benzene mein chhe electron chheon carbon par phaile hain.", apart("ring"), "delocalised"],
   ["More attraction means lower energy.", "Zyada akarshan matlab kam energy.", apart("ring"), "about 150 kJ/mol more stable"]],
  null, ["Dono sahi, Reason sahi wajah", "Dono sahi, Reason wajah nahi", "Assertion galat, Reason sahi", "Assertion sahi, Reason galat"]);

mcqQ(P, "16", "am-basics", ["Statement I: Pure aniline and other arylamines are usually colourless. Statement II: Arylamines get coloured on storage due to atmospheric reduction.", "Statement I: Shuddh aniline aur doosre arylamine aam taur par berang hote hain. Statement II: Rakhe rehne par atmospheric reduction se rang aata hai."],
  ["Both statements are incorrect", "Only Statement II is correct", "Only Statement I is correct", "Both statements are correct"], 2,
  [s("The colour comes from atmospheric oxidation, not reduction")],
  [["Freshly distilled aniline is a colourless liquid.", "Taaza distil kiya aniline berang liquid hai.", arom("NH₂"), "colourless"],
   ["Oxygen of the air oxidises it slowly to dark products.", "Hawa ki oxygen use dheere-dheere gehre rang ke product mein oxidise karti hai.", apart("O₂ aniline", 2), "oxidation"]],
  null, ["Dono statement galat", "Sirf Statement II sahi", "Sirf Statement I sahi", "Dono statement sahi"]);

mcqQ(P, "20", "am-diazo", ["Benzenediazonium acetate carrying a para –SO₃H group is added to 1-naphthylamine. The colour of the product is:", "Para –SO₃H wale benzenediazonium acetate ko 1-naphthylamine mein milate hain. Product ka rang:"],
  ["White", "Red", "Blue", "Yellow"], 1,
  [s("Coupling gives a red azo dye, the basis of the Griess test for nitrite")],
  [["The diazonium ion is a weak electrophile.", "Diazonium ion kamzor electrophile hai.", arom("N₂⁺", "", "SO₃H"), "from sulphanilic acid"],
   ["It couples with the active ring of naphthylamine.", "Yeh naphthylamine ki active ring se jud-ta hai.", apart("ArN₂⁺ naphthyl", 2.4), "coupling", [["p0", "p1"]]],
   ["The long conjugated system absorbs light: red.", "Lamba conjugated system light sokhta hai: laal.", apart("Ar–N=N–Ar'", 3), "red azo dye"]]);

mcqQ(P, "28", "b-isomer", ["The maximum number of isomeric monochloro derivatives (including stereoisomers) of 2,2,5,5-tetramethylhexane is:", "2,2,5,5-Tetramethylhexane ke monochloro derivative (stereoisomer samet) zyada se zyada kitne?"],
  ["2", "3", "4", "6"], 1,
  [["There are two kinds of H. Chlorine on a methyl gives one compound; on a CH₂ it makes a chiral carbon, so two mirror images.", "Do tarah ke H hain. Methyl par chlorine se ek compound; CH₂ par chiral carbon banta hai, yaani do mirror image."]],
  [["The molecule is symmetrical: six equal methyls and two equal CH₂.", "Molecule symmetrical hai: chhe ek jaise methyl aur do ek jaise CH₂.", row("Me₃C CH₂ CH₂ CMe₃", "", 1.4, "a", 0, 1.6), "2 kinds of H"],
   ["Cl on a methyl group: one isomer.", "Methyl par Cl: ek isomer.", row("CH₂ClCMe₂ CH₂ CH₂ CMe₃", "", 1.4, "a", 0, 2), "1"],
   ["Cl on a CH₂: R and S forms.", "CH₂ par Cl: R aur S.", row("Me₃C CHCl CH₂ CMe₃", "", 1.4, "a", 0, 1.6), "+2 = 3"]],
  ["Counted by structure alone the answer would be 2. The paper includes stereoisomers.", "Sirf structure gine to jawab 2 hota. Paper stereoisomer bhi ginta hai."]);

mcqQ(P, "29", "bio-protein", ["The number of tripeptides possible from a mixture of valine and proline is:", "Valine aur proline ke mixture se kitne tripeptide ban sakte hain?"],
  ["4", "6", "8", "9"], 2,
  [s("Each of the three places can be Val or Pro: 2³ = 8")],
  [["A tripeptide has three places in a fixed direction.", "Tripeptide mein teen jagah, ek tay disha mein.", row("AA AA AA"), "N → C"],
   ["Each place has two choices.", "Har jagah do option.", apart("2 × 2 × 2"), "8"],
   ["For example Val–Val–Pro and Pro–Val–Val are different.", "Jaise Val–Val–Pro aur Pro–Val–Val alag hain.", row("Val Val Pro"), "total 8"]]);
}

// JEE Main 2023, 8 April Shift 1: organic questions.
{
const P = "j23-08apr1", s = t => [t, t];

mcqQ(P, "2", "bio-protein", ["Which amino acids contain sulphur: (a) isoleucine (b) cysteine (c) lysine (d) methionine (e) glutamic acid?", "Sulphur wale amino acid kaunse hain: (a) isoleucine (b) cysteine (c) lysine (d) methionine (e) glutamic acid?"],
  ["b, c, e", "a, d", "a, b, c", "b, d"], 3,
  [s("Cysteine has –CH₂SH and methionine has –CH₂CH₂SCH₃")],
  [["Cysteine: the side chain ends in SH.", "Cysteine: side chain ke ant mein SH.", row("CH₂ SH"), "cysteine"],
   ["Methionine: sulphur sits between two carbon groups.", "Methionine: sulphur do carbon group ke beech.", row("CH₂CH₂ S CH₃", "", 1.4, "a", 0, 1.6), "methionine"]]);

mcqQ(P, "9", "banana", ["A benzene ring carries, ortho to each other, –CH₂CH₂COOH and –CH₂COOC₂H₅. It is treated with LiBH₄/EtOH, then H₃O⁺. The major product has:", "Benzene ring par ortho mein –CH₂CH₂COOH aur –CH₂COOC₂H₅ hain. LiBH₄/EtOH, phir H₃O⁺. Major product mein:"],
  ["–CH₂CH₂CH₂OH and –CH₂COOC₂H₅", "–CH₂CH₂COOH and –CH₂COOH", "–CH₂CH₂CH₂OH and –CH₂CH₂OH", "–CH₂CH₂COOH and –CH₂CH₂OH"], 3,
  [["LiBH₄ reduces an ester but not a carboxylic acid.", "LiBH₄ ester ko reduce karta hai, carboxylic acid ko nahi."]],
  [["Two groups: an acid and an ester.", "Do group: ek acid, ek ester.", arom("C₂H₄COOH", "CH₂COOEt"), "start"],
   ["The base-like hydride only turns the acid into its salt.", "Hydride acid ko bas uske salt mein badalta hai.", arom("C₂H₄COO⁻", "CH₂COOEt"), "salt: protected"],
   ["The ester is reduced to CH₂OH; acid work-up gives back COOH.", "Ester CH₂OH ban jata hai; acid se COOH wapas.", arom("C₂H₄COOH", "C₂H₄OH"), "product"]]);

mcqQ(P, "12", "pehchaan", ["Assertion: Butan-1-ol boils higher than ethoxyethane. Reason: Extensive hydrogen bonding leads to stronger association of molecules.", "Assertion: Butan-1-ol ka boiling point ethoxyethane se zyada hai. Reason: Zyada hydrogen bonding se molecule mazbooti se jud-te hain."],
  ["Both true, Reason does not explain", "Both true, Reason explains Assertion", "Assertion false, Reason true", "Assertion true, Reason false"], 1,
  [s("Both are C₄H₁₀O, but only the alcohol has O–H and can hydrogen bond to its own molecules")],
  [["The alcohol has H on oxygen.", "Alcohol mein oxygen par H hai.", row("C₄H₉ O H"), "H-bond donor"],
   ["Many molecules link together.", "Kai molecule aapas mein jud-te hain.", apart("O–H···O–H···O", 3), "association"],
   ["The ether has no O–H, so it boils much lower.", "Ether mein O–H nahi, isliye jaldi ubalta hai.", row("C₂H₅ O C₂H₅"), "391 K vs 308 K"]],
  null, ["Dono sahi, Reason wajah nahi", "Dono sahi, Reason sahi wajah", "Assertion galat, Reason sahi", "Assertion sahi, Reason galat"]);

mcqQ(P, "13", "am-tests", ["Match reagent with compound detected: (A) alkaline CuSO₄ with sodium citrate (B) neutral FeCl₃ (C) alkaline chloroform (D) KI and NaOCl; (I) 1-phenylethanol (II) isopropylamine (III) phenylacetaldehyde (IV) 3-ethylphenol.", "Reagent aur pehchana jane wala compound milao: (A) alkaline CuSO₄ + sodium citrate (B) neutral FeCl₃ (C) alkaline chloroform (D) KI aur NaOCl; (I) 1-phenylethanol (II) isopropylamine (III) phenylacetaldehyde (IV) 3-ethylphenol."],
  ["A-III, B-IV, C-II, D-I", "A-II, B-IV, C-III, D-I", "A-IV, B-I, C-II, D-III", "A-III, B-IV, C-I, D-II"], 0,
  [s("Benedict: aliphatic aldehyde; neutral FeCl₃: phenol; carbylamine: 1° amine; iodoform: CH₃CH(OH)–")],
  [["Copper citrate is Benedict's solution: it shows the aldehyde.", "Copper citrate Benedict solution hai: aldehyde pakadta hai.", arom("CH₂CHO"), "A-III"],
   ["FeCl₃ shows the phenol; chloroform and alkali the primary amine.", "FeCl₃ phenol; chloroform aur alkali 1° amine.", apart("phenol 1°-amine", 2.4), "B-IV, C-II"],
   ["KI with NaOCl does the iodoform test.", "KI aur NaOCl se iodoform test.", arom("CH(OH)CH₃"), "D-I"]]);

mcqQ(P, "14", "am-diazo", ["Benzenediazonium chloride is treated with (A) aniline (B) HBF₄, heat (C) Cu, HCl (D) CuCN/KCN. Match with (I) fluorobenzene (II) benzonitrile (III) p-aminoazobenzene (IV) chlorobenzene.", "Benzenediazonium chloride par (A) aniline (B) HBF₄, heat (C) Cu, HCl (D) CuCN/KCN. Milao (I) fluorobenzene (II) benzonitrile (III) p-aminoazobenzene (IV) chlorobenzene."],
  ["A-I, B-III, C-IV, D-II", "A-III, B-I, C-II, D-IV", "A-III, B-I, C-IV, D-II", "A-IV, B-III, C-II, D-I"], 2,
  [s("Coupling; Balz–Schiemann; Gattermann; Sandmeyer")],
  [["With aniline the diazonium ion couples and keeps both nitrogens.", "Aniline ke saath coupling, dono nitrogen rehte hain.", arom("N=NPh", "", "NH₂"), "A-III"],
   ["HBF₄ and heat put F on the ring; Cu/HCl puts Cl.", "HBF₄ aur garmi F lagate hain; Cu/HCl Cl.", apart("PhF PhCl", 1.8), "B-I, C-IV"],
   ["CuCN puts the cyanide group.", "CuCN cyanide group lagata hai.", arom("CN"), "D-II"]]);

mcqQ(P, "15", "x-everyday", ["Match: (A) saccharin (B) aspartame (C) alitame (D) sucralose with (I) high potency sweetener (II) first artificial sweetener (III) stable at cooking temperature (IV) unstable at cooking temperature.", "Milao: (A) saccharin (B) aspartame (C) alitame (D) sucralose, (I) bahut tez mithas wala (II) pehla artificial sweetener (III) pakane ke temperature par stable (IV) unstable."],
  ["A-II, B-III, C-IV, D-I", "A-II, B-IV, C-I, D-III", "A-IV, B-III, C-I, D-II", "A-II, B-IV, C-III, D-I"], 1,
  [s("Saccharin: first; aspartame: breaks down on cooking; alitame: high potency; sucralose: stable on cooking")],
  [["Saccharin was the first artificial sweetener.", "Saccharin pehla artificial sweetener tha.", apart("saccharin"), "A-II"],
   ["Aspartame breaks on heating; alitame is far sweeter.", "Aspartame garmi se toot-ta hai; alitame bahut zyada meetha.", apart("aspartame alitame", 2.4), "B-IV, C-I"],
   ["Sucralose survives cooking.", "Sucralose pakane par tika rehta hai.", apart("sucralose"), "D-III"]]);

mcqQ(P, "20", "rx-sn", ["Pick the more reactive halogen in SN1 in each: (A) C₆H₅CHBr-a–CHBr-bCH₃ (B) I-aCH₂CH=CHCH₂CH₂I-b (C) a bicyclic compound with Br-a at the bridgehead and Br-b on a tertiary carbon carrying CH₃ (D) (CH₃)₂CBr-aCH₂CH₂Br-b.", "SN1 mein har ek ka zyada reactive halogen chuno: (A) C₆H₅CHBr-a–CHBr-bCH₃ (B) I-aCH₂CH=CHCH₂CH₂I-b (C) bicyclic compound jisme Br-a bridgehead par aur Br-b CH₃ wale 3° carbon par (D) (CH₃)₂CBr-aCH₂CH₂Br-b."],
  ["A: Br-a; B: I-a; C: Br-b; D: Br-a", "A: Br-b; B: I-a; C: Br-a; D: Br-a", "A: Br-b; B: I-b; C: Br-b; D: Br-b", "A: Br-a; B: I-a; C: Br-a; D: Br-a"], 0,
  [s("SN1 follows carbocation stability: benzylic, allylic, ordinary tertiary; a bridgehead cation cannot become flat")],
  [["A: losing Br-a gives a benzylic cation.", "A: Br-a jane par benzylic cation.", arom("CH⁺R"), "Br-a"],
   ["B: losing I-a gives an allylic cation.", "B: I-a jane par allylic cation.", row("CH₂⁺ CH CH R", "-="), "I-a"],
   ["C: a bridgehead cannot be planar. D: the tertiary Br leaves.", "C: bridgehead flat nahi ho sakta. D: 3° Br nikalta hai.", mol("c:C⁺@1.3,1.4 a:CH₃@0,1.4 b:CH₃@1.3,0 d:R@2.6,1.4", "c-a c-b c-d"), "Br-b, Br-a"]],
  null, ["A: Br-a; B: I-a; C: Br-b; D: Br-a", "A: Br-b; B: I-a; C: Br-a; D: Br-a", "A: Br-b; B: I-b; C: Br-b; D: Br-b", "A: Br-a; B: I-a; C: Br-a; D: Br-a"]);

mcqQ(P, "21", "hc-alkenes", ["A hydrocarbon X uses one mole of O₃ per mole and gives one mole each of ethanal and propanone. The molar mass of X in g mol⁻¹ is:", "Hydrocarbon X prati mole ek mole O₃ leta hai aur ek-ek mole ethanal aur propanone deta hai. X ka molar mass (g mol⁻¹):"],
  ["56", "68", "70", "72"], 2,
  [s("X is 2-methylbut-2-ene, C₅H₁₀, molar mass 70")],
  [["Take the two carbonyl compounds.", "Dono carbonyl compound lo.", apart("CH₃CHO CH₃COCH₃", 2.6), "ozonolysis products"],
   ["Remove the oxygens and join the carbons.", "Oxygen hatao aur carbon jodo.", row("CH₃CH CMe₂", "=", 1.4, "a", 0, 1.8), "2-methylbut-2-ene"],
   ["C₅H₁₀ weighs 60 + 10.", "C₅H₁₀ = 60 + 10.", apart("C₅H₁₀"), "70"]]);

mcqQ(P, "27", "b-quant", ["0.5 g of an organic compound with 60% carbon burns completely. The mass of CO₂ formed is ____ × 10⁻¹ g.", "60% carbon wala 0.5 g compound poora jalta hai. Banne wala CO₂ ____ × 10⁻¹ g."],
  ["6", "9", "11", "18"], 2,
  [s("Carbon = 0.30 g = 0.025 mol; CO₂ = 0.025 × 44 = 1.1 g = 11 × 10⁻¹ g")],
  [["Mass of carbon in the sample.", "Sample mein carbon ka mass.", apart("C"), "0.30 g"],
   ["Each mole of C gives one mole of CO₂.", "Har mole C se ek mole CO₂.", apart("C CO₂"), "0.025 mol"],
   ["Multiply by 44.", "44 se guna karo.", apart("CO₂"), "1.1 g"]]);
}

// JEE Main 2023, 8 April Shift 2: organic questions.
{
const P = "j23-08apr2", s = t => [t, t];

mcqQ(P, "1", "x-everyday", ["Which are true about antagonists? (A) They bind to the receptor site (B) They are taken inside the cell to act (C) They inhibit the natural communication of the body (D) They mimic the natural messenger.", "Antagonist ke baare mein kya sahi hai? (A) receptor site se jud-te hain (B) kaam karne ke liye cell ke andar jate hain (C) body ka natural sandesh rokte hain (D) natural messenger ki nakal karte hain."],
  ["A and B", "A and C", "A, C and D", "B only"], 1,
  [s("An antagonist binds to the receptor and blocks the message; a drug that mimics the messenger is an agonist")],
  [["A receptor sits in the cell membrane and waits for a messenger.", "Receptor cell membrane mein messenger ka intezaar karta hai.", apart("messenger receptor", 2.6), "signal"],
   ["An antagonist takes the seat but sends no signal.", "Antagonist seat le leta hai par signal nahi bhejta.", apart("antagonist receptor", 2.6), "A, C: blocked"]],
  null, ["A aur B", "A aur C", "A, C aur D", "sirf B"]);

mcqQ(P, "4", "rx-poly", ["Which reaction is NOT part of the breakdown of ozone in the stratosphere?", "Stratosphere mein ozone tootne ka hissa kaunsi reaction NAHI hai?"],
  ["CF₂Cl₂ → Cl• + •CF₂Cl (UV light)", "Cl• + O₃ → ClO• + O₂", "2ClO• → ClO₂ + Cl•", "ClO• + O → Cl• + O₂"], 2,
  [s("The chain is: photolysis of the CFC, then Cl• + O₃, then ClO• + O")],
  [["UV light frees a chlorine atom.", "UV light chlorine atom azad karti hai.", apart("CF₂Cl₂ Cl•", 2), "start"],
   ["Cl• destroys ozone and ClO• forms.", "Cl• ozone todta hai, ClO• banta hai.", apart("Cl• O₃"), "step 1"],
   ["ClO• reacts with an O atom and Cl• returns. Two ClO• making ClO₂ is not a step of this chain.", "ClO• O atom se milkar Cl• lautata hai. Do ClO• se ClO₂ is chain ka step nahi.", apart("ClO• O"), "step 2"]]);

mcqQ(P, "5", "b-naming", ["The IUPAC name of CH₃COCH₂CH₂CH(CH₃)COOH is:", "CH₃COCH₂CH₂CH(CH₃)COOH ka IUPAC naam:"],
  ["2-Methyl-5-oxohexanoic acid", "2-Formyl-5-methylhexan-6-oic acid", "5-Formyl-2-methylhexanoic acid", "5-Methyl-2-oxohexan-6-oic acid"], 0,
  [s("COOH is the main group: carbon 1; the methyl is on C2 and the ketone C=O on C5")],
  [["COOH outranks the ketone, so its carbon is C-1.", "COOH ketone se upar hai, isliye uska carbon C-1.", row("C6 C5 C4 C3 C2 COOH"), "6 carbons: hexanoic"],
   ["A methyl branch sits on C-2.", "C-2 par methyl branch.", row("C3 C2(Me) COOH"), "2-methyl"],
   ["The ketone oxygen is on C-5, written as oxo.", "C-5 par ketone oxygen, 'oxo' likhte hain.", row("CH₃ CO CH₂"), "5-oxo"]]);

mcqQ(P, "8", "co-acidrxn", ["Pent-4-enoic acid is treated with Br₂ in NaHCO₃. The major product is:", "Pent-4-enoic acid par NaHCO₃ mein Br₂. Major product:"],
  ["6-Bromohexanoic acid", "4-Bromopentanoic acid", "The five-membered lactone with a –CH₂Br group", "4,5-Dibromopentanoic acid"], 2,
  [["Bromolactonisation: the carboxylate oxygen opens the bromonium ion from inside the molecule.", "Bromolactonisation: carboxylate oxygen usi molecule ke andar se bromonium ion kholti hai."]],
  [["NaHCO₃ turns the acid into carboxylate.", "NaHCO₃ acid ko carboxylate banata hai.", row("CH₂ CH CH₂ CH₂ COO⁻", "="), "carboxylate"],
   ["Br₂ gives a bromonium ion on the double bond.", "Br₂ double bond par bromonium ion banata hai.", apart("Br⁺ COO⁻"), "bromonium"],
   ["Oxygen attacks C4, closing a five-membered ring; Br stays on the CH₂.", "Oxygen C4 par hamla karke paanch wali ring banati hai; Br CH₂ par rehta hai.", apart("lactone CH₂Br", 2.4), "γ-lactone"]]);

mcqQ(P, "10", "bio-protein", ["Match: (A) glutamic acid (B) glutamine (C) tyrosine (D) tryptophan with one letter codes (I) Q (II) W (III) E (IV) Y.", "Milao: (A) glutamic acid (B) glutamine (C) tyrosine (D) tryptophan, one letter code (I) Q (II) W (III) E (IV) Y."],
  ["A-III, B-I, C-IV, D-II", "A-IV, B-III, C-I, D-II", "A-II, B-I, C-IV, D-III", "A-III, B-IV, C-I, D-II"], 0,
  [s("Glu = E, Gln = Q, Tyr = Y, Trp = W")],
  [["Glutamic acid is E, its amide glutamine is Q.", "Glutamic acid E, uska amide glutamine Q.", apart("E Q"), "A-III, B-I"],
   ["Tyrosine is Y and tryptophan is W.", "Tyrosine Y aur tryptophan W.", apart("Y W"), "C-IV, D-II"]]);

mcqQ(P, "13", "co-acids", ["Arrange in decreasing acidity: (A) CH₃COOH (B) F₃CCOOH (C) ClCH₂COOH (D) FCH₂COOH (E) BrCH₂COOH.", "Ghatti acidity ka order: (A) CH₃COOH (B) F₃CCOOH (C) ClCH₂COOH (D) FCH₂COOH (E) BrCH₂COOH."],
  ["D > B > A > E > C", "B > D > C > E > A", "E > D > B > A > C", "B > C > D > E > A"], 1,
  [s("More and stronger electron withdrawing atoms give a stronger acid: CF₃ > F > Cl > Br > H")],
  [["Three fluorines pull the most.", "Teen fluorine sabse zyada kheenchte hain.", row("F₃C COOH"), "B first"],
   ["Then one halogen: F, Cl, Br.", "Phir ek halogen: F, Cl, Br.", row("F CH₂ COOH"), "D > C > E"],
   ["Plain ethanoic acid is the weakest.", "Saada ethanoic acid sabse kamzor.", row("CH₃ COOH"), "A last"]]);

mcqQ(P, "18", "rx-aryl", ["Order of reactivity towards aqueous NaOH: (A) chlorobenzene (B) 1-chloro-2-nitrobenzene (C) 1-chloro-2-methoxybenzene (D) 2,4,6-trinitrochlorobenzene.", "Aqueous NaOH se reactivity: (A) chlorobenzene (B) 1-chloro-2-nitrobenzene (C) 1-chloro-2-methoxybenzene (D) 2,4,6-trinitrochlorobenzene."],
  ["D > B > A > C", "A > B > D > C", "C > A > D > B", "D > C > B > A"], 0,
  [s("Nitro groups stabilise the intermediate anion; the electron donating OCH₃ destabilises it")],
  [["Three nitro groups take the negative charge best.", "Teen nitro group negative charge sabse achha sambhalte hain.", arom("Cl", "NO₂", "NO₂", "NO₂"), "D"],
   ["One nitro group comes next, then plain chlorobenzene.", "Phir ek nitro wala, phir saada chlorobenzene.", arom("Cl", "NO₂"), "B > A"],
   ["OCH₃ gives electrons to an already rich ring: slowest.", "OCH₃ pehle se ameer ring ko aur electron deta hai: sabse dheema.", arom("Cl", "OCH₃"), "C"]]);

mcqQ(P, "19", "phenol", ["Compound X with phthalic anhydride and conc. H₂SO₄ gives Y, an acid–base indicator. X and Y are:", "Compound X, phthalic anhydride aur conc. H₂SO₄ se Y deta hai jo acid-base indicator hai. X aur Y:"],
  ["Anisole, methyl orange", "Toluidine, phenolphthalein", "Carbolic acid, phenolphthalein", "Salicylaldehyde, phenolphthalein"], 2,
  [s("Carbolic acid is phenol; two phenols condense with phthalic anhydride to phenolphthalein")],
  [["Phthalic anhydride is activated by acid.", "Acid phthalic anhydride ko activate karta hai.", apart("anhydride H⁺", 2.2), "electrophile"],
   ["Two phenol molecules attack, each through its para carbon.", "Do phenol molecule apne para carbon se hamla karte hain.", arom("OH", "", "C"), "2 × phenol"],
   ["Phenolphthalein is colourless in acid and pink in base.", "Phenolphthalein acid mein berang, base mein gulabi.", apart("pink"), "indicator"]]);

mcqQ(P, "20", "am-diazo", ["4-Nitrotoluene is treated with (i) Br₂ (ii) H₂/Pd (iii) NaNO₂, HCl, 0 °C (iv) H₃PO₂. The product is:", "4-Nitrotoluene par (i) Br₂ (ii) H₂/Pd (iii) NaNO₂, HCl, 0 °C (iv) H₃PO₂. Product:"],
  ["3-Bromo-4-methylphenol", "3-Bromotoluene", "2-Bromo-4-methylphenol", "2-Bromotoluene"], 3,
  [["Br goes ortho to CH₃ (meta to NO₂). The nitro group is then reduced, diazotised and replaced by H.", "Br, CH₃ ke ortho (NO₂ ke meta) jata hai. Phir nitro reduce, diazotise aur H se badal diya jata hai."]],
  [["Both groups send Br to the same carbon.", "Dono group Br ko usi carbon par bhejte hain.", arom("CH₃", "Br", "NO₂"), "2-bromo-4-nitrotoluene"],
   ["Reduce, then make the diazonium salt.", "Reduce karo, phir diazonium salt.", arom("CH₃", "Br", "N₂⁺"), "diazonium"],
   ["H₃PO₂ replaces N₂⁺ by H.", "H₃PO₂ N₂⁺ ki jagah H lagata hai.", arom("CH₃", "Br"), "2-bromotoluene"]]);
}

function runLab(CHAPTER) {
// Draws one chapter's mixing lab from the global CHAPTER object.
(() => {
const C = CHAPTER, $ = id => document.getElementById(id);
document.querySelector("main").innerHTML = `
<nav><a href="index.html">${tr("All topics", "Saare chapters")}</a> <a href="read-${C.id}.html">${tr("Read this chapter (NCERT)", "Is chapter ko padho (NCERT)")}</a></nav>
<h1>${labText(C.title)}</h1>
<p><small>NCERT ${C.ncert}</small></p>
<p>${labText(C.intro)}</p>
<h2>${tr("Choose a compound", "Compound chuno")}</h2>
<div class="row" id="compounds"></div>
<section id="bench" aria-label="Lab bench">
  <div class="row"><button id="heat" aria-pressed="false"></button><button id="replay">${tr("Replay animation", "Animation dobara")}</button></div>
  <div class="views">
    <svg id="mol" viewBox="0 0 520 300" role="img" aria-label="Molecule animation"></svg>
    <svg id="tube" viewBox="0 0 140 290" role="img" aria-label="Test tube"></svg>
  </div>
  <div aria-live="polite"><p id="verdict">${tr("Add something from the shelf below.", "Neeche shelf se koi cheez milao.")}</p><p id="eq"></p><p id="see"></p></div>
  <div id="made"></div>
  <div id="qa"></div>
</section>
<h2>Shelf <span id="count"></span></h2>
<div id="shelf"></div>
<h2>${tr("Challenges: find these yourself", "Challenge: khud dhoondo")}</h2>
<ul id="missions"></ul>`;

const store = "chemlab:" + C.id;
let saved = {};
try { saved = JSON.parse(localStorage.getItem(store)) || {}; } catch {}
const tried = new Set(saved.tried), done = new Set(saved.done), open = new Set();
let cur = Object.keys(C.compounds)[0], rid = null, hot = false, timer, tint;

function press(box, key) { box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === key)); }
function btn(box, id, html, fn) {
  const b = document.createElement("button"); b.dataset.id = id; b.innerHTML = html;
  b.setAttribute("aria-pressed", "false"); b.onclick = fn; box.append(b); return b;
}
for (const [id, c] of Object.entries(C.compounds))
  btn($("compounds"), id, `${labText(c.name)}<small>${labText(c.sub)}</small>`, () => { cur = id; show(); });
const groups = {};
for (const r of C.reagents) {
  if (!groups[r.g]) {
    const d = document.createElement("div"); d.className = "shelf-group"; d.innerHTML = `<b>${labText(r.g)}</b><div class="row"></div>`;
    $("shelf").append(d); groups[r.g] = d.lastChild;
  }
  btn(groups[r.g], r.id, labText(r.n), () => { rid = r.id; show(); $("bench").scrollIntoView({ behavior: "smooth" }); });
}
$("heat").onclick = () => { hot = !hot; show(); };
$("replay").onclick = () => show();

const view = stage($("mol"));

function drawTube(r) {
  const base = r.start || r.from || "#cfe9f7";
  let s = `<path d="M40 20V210a30 30 0 0 0 60 0V20" fill="#fff" stroke="#14233b" stroke-width="3"/>
  <path id="liquid" d="M43 110V210a27 27 0 0 0 54 0V110Z" style="fill:${base}"/><path d="M32 20H108" stroke="#14233b" stroke-width="4"/>`;
  if (r.gas) for (let i = 0; i < 12; i++) s += `<circle class="bubble" cx="${52 + (i * 17) % 38}" cy="${222 - (i % 3) * 8}" r="${3 + i % 3}" style="animation-delay:${i * .13}s"/>`;
  if (r.ppt) for (let i = 0; i < 30; i++) s += `<circle class="flake" cx="${50 + (i * 13) % 42}" cy="${232 - (i * 7) % 26}" r="3.5" fill="${r.ppt}" stroke="#53627a" stroke-width=".6" style="animation-delay:${i * .05}s"/>`;
  if (r.cloud) for (let i = 0; i < 40; i++) s += `<circle class="flake" cx="${48 + (i * 19) % 46}" cy="${120 + (i * 23) % 100}" r="4" fill="#9aa9b4" style="animation-delay:${i * .04}s"/>`;
  if (r.mirror) s += `<path class="flake" d="M43 120V210a27 27 0 0 0 54 0V120" fill="none" stroke="#9aa3ab" stroke-width="7"/>`;
  if (hot) s += `<path class="flame" d="M70 245c22 20 14 40 0 40s-22-20 0-40Z" fill="#ff8a00"/>`;
  $("tube").innerHTML = s;
  if (r.to) tint = setTimeout(() => { $("liquid").style.fill = r.to; }, 400);
}

// questions stay open while the student switches experiments
function question(key, q, lines) {
  const d = document.createElement("details"); d.open = open.has(key);
  d.innerHTML = `<summary>${q}</summary><ul>${lines.map(l => `<li>${l}</li>`).join("")}</ul>`;
  d.ontoggle = () => d.open ? open.add(key) : open.delete(key);
  $("qa").append(d);
}
function explain(c, g, r) {
  const made = r.made || products(r.eq);
  $("made").innerHTML = made.length
    ? `<table><caption>${tr("What formed", "Kya-kya bana")}</caption>${made.map(([f, n]) => `<tr><td>${labText(f)}</td><td>${labText(n)}</td></tr>`).join("")}</table>`
    : r.s === "no" ? `<p><b>${tr("Nothing new formed.", "Kuch naya nahi bana.")}</b> ${tr(`${labText(c.name)} and the other substance stay as they are.`, `${c.name} aur doosri cheez waise hi rehte hain.`)}</p>` : "";
  $("qa").innerHTML = "";
  const take = [labText(g.need)];
  if (made.length) take.push(tr("Mole ratio (from the equation): ", "Mole ratio (equation se): ") + r.eq.split(" → ")[0].replaceAll("[O]", tr("[O] (oxygen from the oxidising agent)", "[O] (oxidising agent se mila oxygen)")).replaceAll("[H]", tr("[H] (hydrogen from the reducing agent)", "[H] (reducing agent se mila hydrogen)")));
  question("take", tr("What do you need for this experiment?", "Is experiment mein kya-kya lena padta hai?"), take);
  question("cond", tr("Which conditions are needed?", "Kaunsi condition chahiye?"), [labText(r.cond || g.cond)]);
  const why = { yes: tr("Why does this reaction happen?", "Yeh reaction kyun hoti hai?"), no: tr("Why is there no reaction?", "Reaction kyun nahi hoti?"),
    cond: tr("Why has nothing happened yet?", "Abhi reaction kyun nahi hui?"), mix: tr("What happens here?", "Yahan kya hota hai?") }[r.s];
  question("why", why, r.why.map(labText));
  if (r.s !== "cond") question("bond", tr("Which bond broke, which formed?", "Kaunsa bond toota, kaunsa bana?"), [r.s === "no" ? tr("No bond breaks and none forms.", "Koi bond na tootta hai, na banta hai.") : labText(r.bond)]);
  if (r.alt) question("alt", tr("Then how, or with what, would it react?", "Phir reaction kaise ya kisse hogi?"), [labText(r.alt)]);
  if (r.exam) question("exam", tr("What to remember for the exam", "Exam mein kya dhyan rakhein?"), [labText(r.exam)]);
}

function show() {
  clearTimeout(timer); clearTimeout(tint);
  press($("compounds"), cur); press($("shelf"), rid);
  $("heat").setAttribute("aria-pressed", hot);
  $("heat").textContent = hot ? tr("Heat is on", "Heat chalu hai") : tr("Heat", "Heat do");
  const c = C.compounds[cur], g = C.reagents.find(x => x.id === rid);
  const r = g ? g.run(cur, hot) : {};
  view.fit(r.after ? [c.mol, r.after] : [c.mol]);
  view.draw(c.mol); drawTube(r);
  if (g) {
    $("verdict").className = r.s;
    const verdict = { yes: tr("reaction happens", "reaction hui"), no: tr("no reaction", "reaction nahi hoti"), cond: tr("a condition is needed", "condition chahiye"), mix: tr("reacts, but gives a mixture", "reaction hoti hai, par mixture") }[r.s];
    $("verdict").textContent = `${labText(c.name)} + ${labText(g.n)}: ${verdict}`;
    $("eq").textContent = labText(r.eq); $("see").textContent = tr("You will see: ", "Dikhega: ") + labText(r.see);
    explain(c, g, r);
    timer = setTimeout(() => r.after ? view.morph(r.after) : r.s === "mix" || r.s === "cond" ? null : view.bounce(), 600);
    if (r.s !== "cond") {
      tried.add(cur + ":" + rid);
      C.missions.forEach((m, i) => { if (m[1](r, cur, rid)) done.add(i); });
    }
  }
  progress();
}
function progress() {
  try { localStorage.setItem(store, JSON.stringify({ tried: [...tried], done: [...done] })); } catch {}
  document.querySelectorAll("#shelf button").forEach(b => b.classList.toggle("tried", tried.has(cur + ":" + b.dataset.id)));
  $("count").textContent = `(${tried.size} / ${Object.keys(C.compounds).length * C.reagents.length} ${tr("experiments done", "experiment ho gaye")})`;
  $("missions").innerHTML = C.missions.map((m, i) => `<li class="${done.has(i) ? "done" : ""}">${labText(m[0])}${done.has(i) ? tr(": done", ": ho gaya") : ""}</li>`).join("");
}
show();
})();

}
// What runs inside a chapter of the single-file site. make_site.js puts this at the end of the
// chemistry bundle, so it sees every lesson, topic and widget for one language.
function mountTopic(id) {
  const T = TOPICS[id], D = DEEP[id];
  document.querySelectorAll("#app figure[data-lesson]").forEach(teacher);
  document.querySelectorAll("#app figure[data-widget]").forEach(box => {
    const [kind, arg] = D.widgets[+box.dataset.widget];
    WIDGETS[kind](box, arg);
  });
  document.querySelectorAll("#app .nextstep").forEach(b => b.onclick = () => {
    const box = b.closest(".example"), hidden = box.querySelectorAll(`ol.l-${LANG} li[hidden]`);
    hidden[0].hidden = false;
    if (hidden.length === 1) b.remove();
  });
  document.querySelectorAll("#app button.watch").forEach(b => b.onclick = () => {
    const box = b.closest("li").querySelector("figure");
    box.hidden = !box.hidden;
    if (!box.hidden && !box.children.length) { box.dataset.lesson = b.dataset.key; teacher(box); }
  });
  if (T.lab) miniLab(T, CH[T.lab.chapter]);
}

// previous year paper: the answer opens only after the student answers; the animation is built then, so it can measure the screen
// what the student got right or wrong, kept in this browser only: { questionKey: 1 | 0 }
const ANSWERS = "chem-answers";
const answers = () => { try { return JSON.parse(localStorage.getItem(ANSWERS)) || {}; } catch (e) { return {}; } };

function mountPyq() {
  document.querySelectorAll("#app .attempt").forEach(a => {
    const options = a.querySelectorAll(".opt"), right = +a.dataset.right, solve = a.nextElementSibling;
    options.forEach(b => b.onclick = () => {
      const ok = +b.dataset.n === right;
      try { localStorage.setItem(ANSWERS, JSON.stringify({ ...answers(), [solve.querySelector("figure").dataset.lesson]: ok ? 1 : 0 })); } catch (e) {}
      options.forEach(o => { o.disabled = true; });
      b.classList.add(ok ? "right" : "wrong");
      options[right].classList.add("right");
      a.querySelector(".verdict").textContent = ok ? tr("Correct.", "Sahi.") : tr("Not quite. The correct option is marked.", "Sahi nahi. Sahi option mark kiya hai.");
      solve.hidden = false;
      const box = solve.querySelector("figure[data-lesson]");
      if (!box.children.length) teacher(box);
    });
  });
}

// practice: the questions are copied from the paper chapters already in the page, so nothing is stored twice
function mountPractice() {
  const $ = id => document.getElementById(id);
  const all = [...document.querySelectorAll("template[id^='t-b5-ch']")].flatMap(t =>
    [...t.content.querySelectorAll(".attempt")].map(a => {
      const solve = a.nextElementSibling, link = solve.querySelector("a.revise");
      return { nodes: [a.previousElementSibling, a, solve], key: solve.querySelector("figure").dataset.lesson,
        paper: t.dataset.title.split(" · ")[1].split(":")[0], topic: link.getAttribute("href"),
        name: link.querySelector(`.l-${LANG}`).textContent.split(": ").slice(1).join(": ") };
    }));
  const topics = [...new Map(all.map(q => [q.topic, q.name]))].sort((a, b) => a[1].localeCompare(b[1]));
  $("ptopic").innerHTML = `<option value="">${tr("All topics", "Saare topic")}</option>` +
    topics.map(([id, name]) => `<option value="${id}">${name} (${all.filter(q => q.topic === id).length})</option>`).join("");
  $("pshow").innerHTML = `<option value="all">${tr("All questions", "Saare sawaal")}</option>
<option value="new">${tr("Not tried yet", "Abhi tak nahi kiye")}</option>
<option value="wrong">${tr("Ones I got wrong", "Jo galat hue")}</option>`;
  let list = [], at = 0;
  function show() {
    const q = list[at], done = answers(), tried = all.filter(x => x.key in done);
    activeLesson?.(); activeLesson = null; window.speechSynthesis?.cancel();
    $("pq").replaceChildren();
    $("pnext").hidden = list.length < 2;
    $("pcount").textContent = (q ? tr(`Question ${at + 1} of ${list.length}, from ${q.paper}.`, `Sawaal ${at + 1} / ${list.length}, ${q.paper} se.`)
      : tr("No questions here.", "Yahan koi sawaal nahi.")) + " " +
      tr(`Tried ${tried.length}, right ${tried.filter(x => done[x.key]).length}.`, `Kiye ${tried.length}, sahi ${tried.filter(x => done[x.key]).length}.`);
    if (!q) return;
    $("pq").append(...q.nodes.map(n => n.cloneNode(true)));
    mountPyq();
  }
  function filter() {
    const done = answers(), topic = $("ptopic").value, how = $("pshow").value;
    list = all.filter(q => (!topic || q.topic === topic) && (how === "all" || (how === "new" ? !(q.key in done) : done[q.key] === 0)));
    at = 0;
    show();
  }
  $("ptopic").onchange = $("pshow").onchange = filter;
  $("pnext").onclick = () => { at = (at + 1) % list.length; show(); $("pcount").scrollIntoView({ block: "nearest" }); };
  filter();
}

// full mixing lab of one unit; `links` maps old page names to site chapters
function mountLab(name) {
  runLab(CH[name]);
  const main = document.querySelector("#app main");
  // the chapter opener already shows the title, unit and intro
  main.querySelector("nav").remove();
  main.querySelector("h1").remove();
  main.querySelector("p").remove();
  main.querySelector("p").remove();
}

// notes: only the chosen language is animated (both are in the page for search and switching)
function mountNotes() {
  document.querySelectorAll(`#app .notes.l-${LANG} figure[data-scene]`).forEach(player);
  document.querySelectorAll(`#app .notes.l-${LANG} figure[data-lesson]`).forEach(teacher);
}

function mountMechanisms(notesPage) {
  const $ = id => document.getElementById(id);
  function pick(scene) {
    const [text, points, sec] = ABOUT[scene.t];
    const n = sec.split("-")[1];
    const read = scene.t === "DNA base pairing" ? "" : `<p><a href="#${notesPage}~${n}">${tr(`Read NCERT section ${sec.replace("-", ".")}`, `NCERT section ${sec.replace("-", ".")} poora padho`)}</a></p>`;
    $("about").innerHTML = `<h3>${scene.label || scene.t}</h3><p>${text}</p><ul>${points.map(p => `<li>${p}</li>`).join("")}</ul>${read}`;
    $("stagebox").dataset.scene = scene.t;
    player($("stagebox"));
    document.querySelectorAll("#list button").forEach(b => b.setAttribute("aria-pressed", b.textContent === (scene.label || scene.t)));
  }
  const groups = {};
  for (const s of SCENES) {
    if (!groups[s.g]) {
      const d = document.createElement("div"); d.className = "shelf-group"; d.innerHTML = `<b>${s.g}</b><div class="row"></div>`;
      $("list").append(d); groups[s.g] = d.lastChild;
    }
    const b = document.createElement("button"); b.type = "button"; b.textContent = s.label || s.t;
    b.onclick = () => { pick(s); $("bench").scrollIntoView({ behavior: "smooth" }); };
    groups[s.g].append(b);
  }
  pick(SCENES[0]);
}

function mountMap() {
  const $ = id => document.getElementById(id);
  const names = [...new Set(ROUTES.flatMap(r => [r[0], r[1]]))].sort();
  for (const id of ["from", "to"]) $(id).innerHTML = names.map(n => `<option>${n}</option>`).join("");
  $("from").value = "Alkene"; $("to").value = "Acid";
  const step = ([a, b, how], i, gap) => `<li style="animation-delay:${i * gap}s"><b>${a}</b><span>${how}</span><b>${b}</b></li>`;
  function show() {
    const path = findRoute($("from").value, $("to").value);
    $("path").innerHTML = !path ? `<li>${tr("No route in this map.", "Is map mein raasta nahi hai.")}</li>`
      : !path.length ? `<li>${tr("Same compound.", "Same compound.")}</li>`
      : path.map((r, i) => step(r, i, .45)).join("");
  }
  $("from").onchange = $("to").onchange = show;
  for (const n of names) {
    const b = document.createElement("button"); b.type = "button"; b.textContent = n;
    b.onclick = () => {
      $("nodes").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      const list = ROUTES.filter(r => r[0] === n);
      $("out").innerHTML = list.length ? list.map((r, i) => step(r, i, .1)).join("") : `<li>${tr("Nothing further in this map.", "Is map mein aage kuch nahi.")}</li>`;
    };
    $("nodes").append(b);
  }
  show();
}

// leaving a chapter stops the voice
addEventListener("hashchange", () => { activeLesson?.(); activeLesson = null; window.speechSynthesis?.cancel(); });

return { TOPICS, LESSONS, DEEP, CH, PYQ, PAPERS, PYQ_OPTIONS, labText, mountPyq, mountPractice, mountTopic, mountLab, mountNotes, mountMechanisms, mountMap };
}
const get = () => { const l = window.Book ? window.Book.lang() : "en"; return made[l] || (made[l] = make(l)); };
// a language switch redraws the open chemistry chapter in the new language, at the same place
document.addEventListener("click", e => {
  if (!e.target.closest || !e.target.closest("[data-setlang]") || !/^#b5-(ch|practice)/.test(location.hash)) return;
  const y = scrollY;
  setTimeout(() => { dispatchEvent(new HashChangeEvent("hashchange")); scrollTo(0, y); });
});
return { get, make };
})();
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
