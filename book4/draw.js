// Draws a molecule into an SVG (520x300) and morphs it into another one.
const fillFor = l => /^(O|HO)/.test(l) ? "#ff9d94" : /^N/.test(l) && !/^Na/.test(l) ? "#b7b5ff" : /^(Cl|Br|I)/.test(l) ? "#b8e6a3"
  : l === "H" ? "#fff" : /^C/.test(l) ? "#cfd8dc" : "#9fd3ff";

const radius = label => label === "·" ? 4 : label === "ring" ? 34 : Math.max(22, label.length * 5.5 + 7);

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
  const skeletal = m => Object.values(m.A).some(a => a[0] === "·");
  const place = (a, skel) => { const [x, y] = at(a); return `translate(${x}px,${y}px) scale(${skel ? Math.max(view.r, 0.8) : view.r})`; };
  function node(label, skel) {
    if (label === "ring") return `<polygon points="0,-34 29,-17 29,17 0,34 -29,17 -29,-17" fill="#fff" stroke="#14233b" stroke-width="4"/><circle r="19" fill="none" stroke="#14233b" stroke-width="3"/>`;
    const r = radius(label);
    if (label === "·") return `<circle r="3.5" fill="#14233b"/>`;     // a carbon of a skeletal formula
    return `<circle r="${skel ? Math.min(r, label.length * 3.5 + 6) : r}" fill="${fillFor(label)}"/><text>${label}</text>`;
  }
  const atomSVG = (id, a, skel) => `<g class="atom" data-a="${id}" style="transform:${place(a, skel)}">${node(a[0], skel)}</g>`;
  function bondSVG(m, [p, q, order]) {
    const a = at(m.A[p]), b = at(m.A[q]), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ox = -(b[1] - a[1]) / l, oy = (b[0] - a[0]) / l;
    if (order === 4) return `<polygon class="bond wedge" points="${a[0]},${a[1]} ${b[0] + ox * 7},${b[1] + oy * 7} ${b[0] - ox * 7},${b[1] - oy * 7}" fill="#14233b" stroke="none"/>`;
    if (order === 5) return `<line class="bond" stroke-dasharray="3 5" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
    const offs = order === 1 ? [0] : order === 2 ? [-5, 5] : [-8, 0, 8];
    return offs.map(o => `<line class="bond" x1="${a[0] + ox * o}" y1="${a[1] + oy * o}" x2="${b[0] + ox * o}" y2="${b[1] + oy * o}"/>`).join("");
  }
  const bonds = () => svg.querySelector(".bonds"), atoms = () => svg.querySelector(".atoms");
  return {
    fit,
    draw(m) {
      svg.innerHTML = `<g class="bonds">${m.B.map(b => bondSVG(m, b)).join("")}</g><g class="atoms">${Object.entries(m.A).map(([i, a]) => atomSVG(i, a, skeletal(m))).join("")}</g>`;
    },
    // atoms with the same id move; missing ones leave; new ones appear
    morph(to) {
      for (const g of [...atoms().children]) {
        const b = to.A[g.dataset.a];
        if (!b) { g.style.transform += " translate(0px,-110px)"; g.style.opacity = 0; g.removeAttribute("data-a"); continue; }
        g.style.opacity = 1; g.style.transform = place(b, skeletal(to)); g.innerHTML = node(b[0], skeletal(to));
      }
      for (const [id, b] of Object.entries(to.A)) if (!atoms().querySelector(`[data-a="${id}"]`)) {
        atoms().insertAdjacentHTML("beforeend", atomSVG(id, b, skeletal(to)));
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
