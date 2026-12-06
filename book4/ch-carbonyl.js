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
