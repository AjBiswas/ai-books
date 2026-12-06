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
