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
    const [, p, o, q] = t.match(/^([^-=#^~]+)([-=#^~])([^-=#^~]+)$/);
    return [p, q, "-=#^~".indexOf(o) + 1];      // 4 = wedge (towards you), 5 = dashed (away)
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
