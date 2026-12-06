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
