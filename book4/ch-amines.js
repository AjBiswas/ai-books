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
