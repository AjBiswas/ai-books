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
