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
