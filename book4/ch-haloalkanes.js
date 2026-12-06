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
