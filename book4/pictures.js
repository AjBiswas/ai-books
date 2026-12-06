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
